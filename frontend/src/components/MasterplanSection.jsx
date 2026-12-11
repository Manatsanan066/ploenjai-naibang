import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { SPOT_GALLERIES } from '../data/spotGalleries.js';
import { LoopPhoto, useGalleryTicker } from '../components/LoopPhotoSlot.jsx';
import bg from '../assets/bg2.jpg';
import nipaPalm from '../assets/nipa-palm.png';
import boatImg from '../assets/boat.png';
import canalBg from '../assets/canal-bg.jpg';
import TourPackageCarousel from '../components/TourPackageCarousel.jsx';
import MasterplanSection from '../components/MasterplanSection.jsx';
import OnlineChannelsSection from '../components/OnlineChannelsSection.jsx';

// ── หิ่งห้อยลอยในส่วน Hero ──
const FIREFLIES = [
  { x: 8, y: 22, s: 6, d: 9, b: 3.2, t: 0 },
  { x: 18, y: 70, s: 5, d: 11, b: 2.6, t: 1.4 },
  { x: 30, y: 12, s: 4, d: 8, b: 3.8, t: 0.6 },
  { x: 44, y: 82, s: 6, d: 12, b: 2.9, t: 2.2 },
  { x: 52, y: 30, s: 4, d: 10, b: 3.4, t: 1 },
  { x: 60, y: 8, s: 5, d: 9.5, b: 2.8, t: 3 },
  { x: 68, y: 64, s: 4, d: 13, b: 3.6, t: 0.3 },
  { x: 78, y: 90, s: 6, d: 10.5, b: 3, t: 1.8 },
  { x: 86, y: 18, s: 5, d: 8.5, b: 2.7, t: 2.6 },
  { x: 92, y: 52, s: 4, d: 12.5, b: 3.3, t: 0.9 },
  { x: 36, y: 46, s: 4, d: 11.5, b: 3.1, t: 3.4 },
  { x: 74, y: 38, s: 5, d: 9, b: 2.5, t: 1.2 },
];

function Fireflies() {
  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none z-[5]">
      {FIREFLIES.map((f, i) => (
        <span
          key={i}
          className="ff absolute rounded-full"
          style={{
            left: `${f.x}%`,
            top: `${f.y}%`,
            width: f.s,
            height: f.s,
            background: '#F0C24B',
            boxShadow: `0 0 ${f.s * 2.4}px ${f.s * 0.7}px rgba(240,194,75,0.65)`,
            animation: `ff-drift ${f.d}s ease-in-out ${f.t}s infinite, ff-blink ${f.b}s ease-in-out ${f.t}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

// ── เส้นทางเรือประ: ค่อยๆ ขีดตามการเลื่อนหน้าจอ (เฉพาะจอ md ขึ้นไป) ──
const TRAIL_D =
  'M 40 0 C 300 80, 700 40, 960 140 S 700 330, 300 380 S 40 520, 250 600 S 800 640, 960 760 S 700 940, 500 1000';

function BoatTrail() {
  const wrapRef = useRef(null);
  const pathRef = useRef(null);
  const maskRef = useRef(null);
  const boatRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const path = pathRef.current;
    const mask = maskRef.current;
    const boat = boatRef.current;
    if (!wrap || !path || !mask || !boat) return undefined;

    const total = path.getTotalLength();
    mask.style.strokeDasharray = String(total);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let raf = 0;
    const update = () => {
      raf = 0;
      const r = wrap.getBoundingClientRect();
      let p = reduce ? 1 : (window.innerHeight * 0.75 - r.top) / r.height;
      p = Math.min(1, Math.max(0, p));
      mask.style.strokeDashoffset = String(total * (1 - p));
      const pt = path.getPointAtLength(total * p);
      boat.style.left = `${pt.x / 10}%`;
      boat.style.top = `${pt.y / 10}%`;
      boat.style.opacity = !reduce && p > 0.01 && p < 0.995 ? '1' : '0';
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={wrapRef} aria-hidden="true" className="hidden md:block absolute inset-0 z-0 pointer-events-none overflow-hidden">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1000 1000" preserveAspectRatio="none">
        <defs>
          <mask id="boat-trail-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="1000">
            <path ref={maskRef} d={TRAIL_D} fill="none" stroke="#fff" strokeWidth="40" strokeLinecap="round" />
          </mask>
        </defs>
        <path
          ref={pathRef}
          d={TRAIL_D}
          fill="none"
          stroke="#6E8E77"
          strokeWidth="2"
          strokeDasharray="2 10"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          opacity="0.7"
          mask="url(#boat-trail-mask)"
        />
      </svg>
      <div
        ref={boatRef}
        className="absolute -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300"
        style={{ left: '4%', top: '0%', opacity: 0 }}
      >
        <svg viewBox="0 0 28 24" className="w-8 h-7 text-[#3A5F44] drop-shadow-md" fill="currentColor">
          <path d="M2 16 L26 16 L21 22 L7 22 Z" />
          <path d="M14 2 L14 15 L23 13 Z" />
          <path d="M12.5 5 L12.5 15 L6 14 Z" opacity="0.7" />
        </svg>
      </div>
    </div>
  );
}

// ── แถบตัวเลขสีเขียวเข้ม ──
const STATS = [
  { n: 6, u: 'ตำบล', l: 'ริมคลองร้อยสาย' },
  { n: 36, u: 'จุดเช็กอิน', l: 'แหล่งเรียนรู้ชุมชน' },
  { n: 36, u: 'ตอน', l: 'สารคดีวิถีชีวิต' },
  { n: 10, u: 'ผลิตภัณฑ์', l: 'ต้นแบบ "ของฝากในบาง"' },
];

function CountUp({ to, duration = 1400 }) {
  const ref = useRef(null);
  const [val, setVal] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      setVal(to);
      return undefined;
    }
    let raf = 0;
    let started = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;
        started = true;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t) => {
          const k = Math.min(1, (t - t0) / duration);
          setVal(Math.round(to * (1 - Math.pow(1 - k, 3))));
          if (k < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [to, duration]);

  return <span ref={ref}>{val}</span>;
}

function StatsBand() {
  return (
    <section className="relative w-full overflow-hidden" data-purpose="impact-stats" id="impact">
      <img src={canalBg} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover" />
      <div aria-hidden="true" className="absolute inset-0 bg-[#2D4732]/90" />
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-14 sm:py-16 grid grid-cols-2 lg:grid-cols-4 gap-y-10">
        {STATS.map((st, i) => (
          <div key={st.u} className={`text-center px-4 ${i > 0 ? 'lg:border-l lg:border-white/15' : ''}`}>
            <div className="font-serif font-bold text-white text-5xl sm:text-6xl leading-none">
              <CountUp to={st.n} />
              <span className="ml-1.5 text-lg sm:text-xl font-semibold text-[#D9A58B]">{st.u}</span>
            </div>
            <p className="mt-3 text-xs sm:text-sm text-[#A9C7B6]">{st.l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Home() {

  const getTambonGallery = (key, fallback) => {
    const groups = SPOT_GALLERIES[key];
    if (!groups) return [fallback];
    const all = Object.values(groups).flat();
    return all.length > 0 ? all : [fallback];
  };

  const bangsaiPhotos = getTambonGallery('bangsai', '/images/spots/bangsai-namsom_jak-1.jpg');
  const bangbaimaiPhotos = getTambonGallery('bangbaimai', '/images/spots/bangbaimai-umong_jak-1.jpg');
  const bangphoPhotos = getTambonGallery('bangpho', '/images/spots/bangpho-bai_jak-1.jpg');
  const bangchanaPhotos = getTambonGallery('bangchana', '/images/spots/bangchana-wicha_pajak-1.jpg');
  const khlongnoiPhotos = getTambonGallery('khlongnoi', '/images/spots/khlongnoi-homestay-1.jpg');

  const cardTicker = useGalleryTicker(30, 3200);

  // รูปสำหรับคอลลาจในส่วน Hero (รวมจากหลายตำบล)
  const heroPhotos = useMemo(
    () => [
      ...bangbaimaiPhotos.slice(0, 3),
      ...bangsaiPhotos.slice(0, 3),
      ...bangphoPhotos.slice(0, 3),
      ...bangchanaPhotos.slice(0, 2),
      ...khlongnoiPhotos.slice(0, 2),
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  const heroTicker = useGalleryTicker(heroPhotos.length, 4200);

  const destinations = [
    { id: 'bangsai', name: 'ตำบลบางไทร', short: 'บางไทร', tag: '🌾 สายเกษตร', desc: 'แหล่งเรียนรู้การทำน้ำส้มจากน้ำหวานจาก', foot: 'ชมภูมิปัญญาท้องถิ่น', photos: bangsaiPhotos },
    { id: 'bangbaimai', name: 'ตำบลบางใบไม้', short: 'บางใบไม้', tag: '🛶 ล่องเรือ & ธรรมชาติ', desc: 'ล่องเรือคลองร้อยสาย - อุโมงค์จาก', foot: 'ดินแดนแห่งคลองร้อยสาย', photos: bangbaimaiPhotos },
    { id: 'bangpho', name: 'ตำบลบางโพธิ์', short: 'บางโพธิ์', tag: '🌴 วิถีชุมชนริมน้ำ', desc: 'กลุ่มแปรรูปใบจากครบวงจร', foot: 'วิถีชนบทริมสายน้ำใจกลางเมือง', photos: bangphoPhotos },
    { id: 'bangchana', name: 'ตำบลบางชนะ', short: 'บางชนะ', tag: '🎨 งานฝีมือ & ภูมิปัญญา', desc: 'แหล่งเรียนรู้วิชาผ้าพิมพ์ลายจากธรรมชาติ', foot: 'ดินแดนแห่งชัยชนะและสายน้ำ', photos: bangchanaPhotos },
    { id: 'khlongnoi', name: 'ตำบลคลองน้อย', short: 'คลองน้อย', tag: '🏡 โฮมสเตย์ & ประมง', desc: 'โฮมสเตย์คลองน้อย & สวนกระท้อนลุงชัย', foot: 'พักผ่อนสัมผัสวิถีชีวิตริมคลอง', photos: khlongnoiPhotos },
  ];
  return (
    <div className="font-sans antialiased selection:bg-[#3A5F44] selection:text-white bg-white overflow-x-hidden">
      <style>{`
        @keyframes ff-drift {
          0%, 100% { transform: translate(0, 0); }
          25% { transform: translate(14px, -18px); }
          50% { transform: translate(-10px, -34px); }
          75% { transform: translate(12px, -16px); }
        }
        @keyframes ff-blink {
          0%, 100% { opacity: 0.15; }
          50% { opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .ff { animation: none !important; opacity: 0.6; }
        }
      `}</style>
      {/* ── Hero: ข้อความซ้าย / คอลลาจรูป 3 ช่องขวา (ตามไวร์เฟรม) ── */}
      <section className="relative w-full bg-[#F4F6F1] overflow-hidden" data-purpose="hero-banner">
        {/* ภาพพื้นหลังจางๆ แทนแผนที่โลกในไวร์เฟรม */}
        <img
          src={bg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-[0.12] grayscale pointer-events-none select-none"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-white/60 via-transparent to-white pointer-events-none" />
        <Fireflies />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10">
          {/* Left: headline */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2 mb-4 text-[11px] font-bold tracking-[0.22em] text-[#6E8E77] uppercase">
              <span>Explore</span>
              <span className="w-1 h-1 rounded-full bg-[#6E8E77]"></span>
              <span>Preserve</span>
              <span className="w-1 h-1 rounded-full bg-[#6E8E77]"></span>
              <span>Travel Better</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[58px] leading-[1.12] font-semibold text-[#3A5F44] font-serif-title">
              Meaningful <span className="font-bold">Journeys</span>
              <br />
              <em className="font-serif italic font-normal text-[#6E8E77]">for a Brighter Tomorrow</em>
            </h1>
            <p className="mt-6 text-sm sm:text-base text-[#8B7C6A] font-normal leading-relaxed max-w-md">
              Discover incredible places, support local communities, and help protect our planet through sustainable travel.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                className="inline-flex items-center justify-center px-7 py-3 rounded-full text-xs font-semibold bg-[#3A5F44] hover:bg-[#D9A58B] text-white shadow-md hover:shadow-lg transition-all group"
                href="#destinations"
              >
                <span>Explore Destinations</span>
                <i className="fa-solid fa-arrow-right ml-2.5 text-xs transition-transform group-hover:translate-x-1"></i>
              </a>
            </div>
          </div>

          {/* Right: 3-photo collage (1 tall + 2 stacked) */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-3 sm:gap-4 max-w-xl mx-auto lg:max-w-none">
              <div className="col-span-7 aspect-[3/4] rounded-3xl overflow-hidden border-4 border-white shadow-lg bg-[#EAECE8]">
                <LoopPhoto images={heroPhotos} slotIndex={0} tick={heroTicker.tick} alt="บรรยากาศคลองร้อยสาย ภาพที่ 1" />
              </div>
              <div className="col-span-5 flex flex-col gap-3 sm:gap-4">
                <div className="aspect-square rounded-3xl overflow-hidden border-4 border-white shadow-lg bg-[#EAECE8]">
                  <LoopPhoto images={heroPhotos} slotIndex={1} tick={heroTicker.tick} alt="บรรยากาศคลองร้อยสาย ภาพที่ 2" />
                </div>
                <div className="aspect-[4/3.6] rounded-3xl overflow-hidden border-4 border-white shadow-lg bg-[#EAECE8] mt-3 sm:mt-6">
                  <LoopPhoto images={heroPhotos} slotIndex={2} tick={heroTicker.tick} alt="บรรยากาศคลองร้อยสาย ภาพที่ 3" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Top Destinations: หัวข้อ + ปุ่มดูทั้งหมด + การ์ด 5 ตำบล (มือถือเลื่อนแนวนอน) ── */}
      <div className="relative bg-white">
        <BoatTrail />
      <section id="destinations" className="relative z-20 pt-4 pb-16 px-6" data-purpose="destinations-cards-wrapper">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#3A5F44]">Top Destinations</h2>
              <p className="text-xs sm:text-sm text-[#8B7C6A] mt-1">5 ตำบลริมคลองร้อยสาย เลือกเส้นทางที่ใช่สำหรับคุณ</p>
            </div>
            <Link
              to="/map"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#DCE3DA] bg-white hover:bg-[#3A5F44] text-[#3A5F44] hover:text-white text-xs font-semibold transition-colors"
            >
              <span>ดูสถานที่ทั้งหมด</span>
              <i className="fa-solid fa-arrow-right text-[11px]" />
            </Link>
          </div>

          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-6 px-6 lg:mx-0 lg:px-0 lg:pb-0 lg:overflow-visible lg:grid lg:grid-cols-5 lg:gap-[18px] group/cards">
            {destinations.map((d, i) => (
              <Link
                key={d.id}
                to={`/tambon/${d.id}`}
                data-purpose="destination-card"
                className="relative z-10 w-[250px] sm:w-[280px] lg:w-auto shrink-0 snap-start bg-white rounded-3xl p-3.5 shadow-sm transition-all duration-300 flex flex-col justify-between group border border-[#DCE3DA] lg:group-hover/cards:opacity-75 lg:group-hover/cards:scale-[0.98] lg:hover:!opacity-100 lg:hover:!scale-[1.12] hover:z-50 hover:shadow-2xl"
              >
                <div>
                  <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-3.5 bg-[#EAECE8]">
                    <LoopPhoto images={d.photos} slotIndex={i} tick={cardTicker.tick} alt={d.name} className="group-hover:scale-105" />
                    <span className="absolute top-2.5 left-2.5 bg-[#F2F5F0]/94 backdrop-blur-sm text-[#3A5A40] text-[11px] font-medium px-2.5 py-1 rounded-full border border-[#DCE3DA] shadow-sm z-10">
                      {d.tag}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-2 px-1">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1 text-[#3A5A40] font-bold text-base leading-snug">
                        <i className="fa-solid fa-location-dot text-[#588157] text-xs shrink-0"></i>
                        <span className="truncate">{d.name}</span>
                      </div>
                      <p className="text-[12px] text-[#7F6E5D] mt-1 leading-relaxed line-clamp-2 min-h-[36px]">{d.desc}</p>
                    </div>
                    <span
                      aria-label={`Explore ${d.short}`}
                      className="w-8 h-8 rounded-full bg-[#3A5A40] group-hover:bg-[#2D4732] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm transition-all group-hover:translate-x-0.5"
                    >
                      <i className="fa-solid fa-arrow-right text-xs"></i>
                    </span>
                  </div>
                </div>
                <p className="text-[12px] text-[#7F6E5D] px-1 pt-2.5 border-t border-[#ECEAE4] mt-3.5 truncate">{d.foot}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── MASTERPLAN 5-Strand Eco Corridor Section (36 จุดเช็กอิน) ── */}
      <div className="relative z-10">
        <MasterplanSection />
      </div>
      </div>

      <TourPackageCarousel />

      {/* ── แถบตัวเลขโครงการ ── */}
      <StatsBand />

      {/* ── FEATURED PACKAGES Section — same layout as destinations-wrapper ── */}
      <div
        className="relative w-full"
        data-purpose="featured-wrapper"
        style={{ backgroundImage: `url(${canalBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        {/* White overlay ~25% to soften/lighten the image */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none z-0" style={{ background: 'rgba(255,255,255,0.25)' }} />
        {/* Feathered edges — top and bottom */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-36 pointer-events-none z-0" style={{ background: 'linear-gradient(to bottom, rgba(255,255,255,1) 0%, rgba(255,255,255,0.85) 35%, rgba(255,255,255,0.3) 70%, transparent 100%)' }} />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-40 pointer-events-none z-0" style={{ background: 'linear-gradient(to top, rgba(255,255,255,1) 0%, rgba(255,255,255,0.88) 35%, rgba(255,255,255,0.35) 70%, transparent 100%)' }} />
        {/* Nipa Palm Accent (Left) — z-20 เพื่อให้อยู่เหนือ overlay ทั้งหมด */}
        <div className="absolute -top-4 -left-6 sm:-top-8 sm:-left-8 md:-left-10 w-44 sm:w-56 md:w-72 lg:w-[340px] pointer-events-none select-none z-20 opacity-90">
          <img src={nipaPalm} alt="Nipa Palm Left" className="w-full h-auto object-contain pointer-events-none -scale-x-100" />
        </div>

        {/* Nipa Palm Accent (Right) — z-20 เพื่อให้อยู่เหนือ overlay ทั้งหมด */}
        <div className="absolute -top-4 -right-6 sm:-top-8 sm:-right-8 md:-right-10 w-44 sm:w-56 md:w-72 lg:w-[340px] pointer-events-none select-none z-20 opacity-90">
          <img src={nipaPalm} alt="Nipa Palm Right" className="w-full h-auto object-contain pointer-events-none" />
        </div>

        {/* Wooden Boat Accent (Right side, beside Nipa Palm) */}
        <div className="hidden md:block absolute bottom-4 right-[14%] lg:right-[17%] w-48 lg:w-64 pointer-events-none select-none z-20 opacity-95">
          <img src={boatImg} alt="เรือวิถีคลองร้อยสาย" className="w-full h-auto object-contain pointer-events-none" />
        </div>

        <section className="py-20 px-6 max-w-7xl mx-auto relative" data-purpose="featured-destinations" id="featured">
          {/* Centered Heading */}
          <div className="text-center max-w-2xl mx-auto mb-14 relative z-10">
            <div className="flex items-center justify-center gap-3 mb-3">
              <span className="w-8 h-[1px] bg-[#6E8E77]"></span>
              <span className="text-[11px] font-bold tracking-[0.25em] text-[#6E8E77] uppercase">FEATURED PACKAGES</span>
              <span className="w-8 h-[1px] bg-[#6E8E77]"></span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-serif font-bold text-[#3A5F44] tracking-normal leading-tight">
              Sustainable Tours
            </h2>
            <div className="font-handwriting text-3xl sm:text-4xl lg:text-[46px] text-[#6E8E77] italic font-semibold mt-1">
              For Meaningful Memories
            </div>

            <p className="text-xs sm:text-sm text-[#8B7C6A] mt-4 font-normal leading-relaxed max-w-xl mx-auto">
              Incredible experiences with a positive impact on nature and local communities.
            </p>
          </div>
        </section>
      </div>

      {/* ── ONLINE CHANNELS QR CODE Section ── */}
      <OnlineChannelsSection />
    </div>
  );
}

export default Home;

