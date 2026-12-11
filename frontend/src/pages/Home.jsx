import React, { useEffect, useRef, useState } from 'react';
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

      {/* Hero Section */}
      <section
        className="relative min-h-[600px] lg:h-[680px] w-full flex items-center bg-[#3A5F44] overflow-hidden pb-20 sm:pb-24"
        data-purpose="hero-banner"
        style={{ backgroundImage: `url(${bg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
          {/* Organic multi-layered ribbon S-wave transition at bottom of Hero Banner */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 200"
            preserveAspectRatio="none"
            className="absolute inset-x-0 bottom-0 w-full h-28 sm:h-36 lg:h-44 pointer-events-none"
          >
            <path
              d="M0,15 C220,145 470,160 720,98 C920,48 1050,20 1170,42 C1285,62 1375,110 1440,125 L1440,152 C1370,132 1280,82 1160,62 C1040,42 920,72 720,122 C480,182 220,170 0,38 Z"
              fill="#84A98C"
              fillOpacity="0.62"
            />
            <path
              d="M0,45 C240,175 490,145 735,105 C950,70 1130,115 1440,28 L1440,52 C1130,132 945,88 725,122 C480,160 235,188 0,58 Z"
              fill="#3A5F44"
              fillOpacity="0.38"
            />
            <path
              d="M0,30 C220,165 480,175 720,115 C920,65 1040,35 1160,55 C1280,75 1370,125 1440,145 L1440,200 L0,200 Z"
              fill="#FFFFFF"
            />
            <path
              d="M0,30 C220,158 480,172 720,112 C920,62 1040,32 1160,52 C1280,72 1370,122 1440,142 L1440,158 C1370,138 1280,88 1160,68 C1040,48 920,78 720,128 C480,187 220,175 0,42 Z"
              fill="#6E8E77"
              fillOpacity="0.52"
            />
          </svg>
        </div>

        <Fireflies />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 w-full flex flex-col justify-between h-full">
          <div className="absolute top-8 right-8 hidden lg:flex flex-col items-center rotate-6 pointer-events-none select-none text-white drop-shadow-lg">
            <span className="font-handwriting text-3xl font-bold leading-none tracking-wide text-white/95">Good</span>
            <span className="font-handwriting text-2xl font-bold italic text-amber-200">Places</span>
            <span className="font-handwriting text-3xl font-bold leading-none text-white/95 mt-1">Brighter</span>
            <span className="font-handwriting text-2xl font-bold italic text-amber-200">People</span>
            <i className="fa-solid fa-leaf text-[#A9C7B6] text-lg mt-1 rotate-45"></i>
          </div>

          <div className="max-w-2xl text-white my-auto pt-6">
            <div className="flex items-center gap-2 mb-4 text-[11px] font-bold tracking-[0.22em] text-[#A9C7B6] uppercase">
              <span>Explore</span>
              <span className="w-1 h-1 rounded-full bg-[#A9C7B6]"></span>
              <span>Preserve</span>
              <span className="w-1 h-1 rounded-full bg-[#A9C7B6]"></span>
              <span>Travel Better</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[62px] leading-[1.12] font-semibold text-white drop-shadow-sm font-serif-title">
              Meaningful <span className="font-bold">Journeys</span><br />
              <em className="font-serif italic font-normal text-emerald-100">for a Brighter Tomorrow</em>
            </h1>
            <p className="mt-6 text-sm sm:text-base text-gray-100/90 font-normal leading-relaxed max-w-lg">
              Discover incredible places, support local communities, and help protect our planet through sustainable travel.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                className="inline-flex items-center justify-center px-7 py-3 rounded-full text-xs font-semibold bg-[#3A5F44] hover:bg-[#D9A58B] text-white ring-1 ring-white/20 shadow-lg hover:shadow-xl transition-all group"
                href="#destinations"
              >
                <span>Explore Destinations</span>
                <i className="fa-solid fa-arrow-right ml-2.5 text-xs transition-transform group-hover:translate-x-1"></i>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── การ์ด 5 ตำบล + เส้นทางเรือประเชื่อมไปยังแผนที่ 36 จุดเช็กอิน ── */}
      <div className="relative bg-white">
        <BoatTrail />

        <div id="destinations" className="relative z-20 pt-8 pb-16 px-6" data-purpose="destinations-cards-wrapper">
          <div className="relative z-10 max-w-[1400px] mx-auto">
            {/* Header Row matching "FEATURED DOCUMENTARY & STORIES" */}
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-[11px] font-bold tracking-[0.2em] text-[#6E8E77] uppercase block mb-1">
                  TOP DESTINATIONS • NAI BANG
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#3A5F44]">
                  สถานที่ท่องเที่ยวชุมชนในบาง
                </h2>
              </div>

              <Link
                to="/map"
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#DCE3DA] bg-white hover:bg-[#3A5F44] text-[#3A5F44] hover:text-white text-xs font-semibold transition-colors shadow-xs"
              >
                <span>ดูแผนที่ทั้งหมด</span>
                <i className="fa-solid fa-arrow-right text-[11px]" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-[18px] group/cards">

            {/* Card 1 — ตำบลบางไทร */}
            <Link to="/tambon/bangsai" className="relative z-10 bg-white rounded-3xl p-3.5 shadow-sm transition-all duration-300 flex flex-col justify-between group border border-[#DCE3DA] group-hover/cards:opacity-75 group-hover/cards:scale-[0.98] hover:!opacity-100 hover:!scale-[1.12] hover:z-50 hover:shadow-2xl" data-purpose="destination-card">
              <div>
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-3.5 bg-[#EAECE8]">
                  <LoopPhoto images={bangsaiPhotos} slotIndex={0} tick={cardTicker.tick} alt="ตำบลบางไทร" className="group-hover:scale-105" />
                  <span className="absolute top-2.5 left-2.5 bg-[#F2F5F0]/94 backdrop-blur-sm text-[#3A5A40] text-[11px] font-medium px-2.5 py-1 rounded-full border border-[#DCE3DA] shadow-sm z-10">🌾 สายเกษตร</span>
                </div>
                <div className="flex items-start justify-between gap-2 px-1">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1 text-[#3A5A40] font-bold text-base leading-snug">
                      <i className="fa-solid fa-location-dot text-[#588157] text-xs shrink-0"></i>
                      <span className="truncate">ตำบลบางไทร</span>
                    </div>
                    <p className="text-[12px] text-[#7F6E5D] mt-1 leading-relaxed line-clamp-2 min-h-[36px]">แหล่งเรียนรู้การทำน้ำส้มจากน้ำหวานจาก</p>
                  </div>
                  <span aria-label="Explore บางไทร" className="w-8 h-8 rounded-full bg-[#3A5A40] group-hover:bg-[#2D4732] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm transition-all group-hover:translate-x-0.5">
                    <i className="fa-solid fa-arrow-right text-xs"></i>
                  </span>
                </div>
              </div>
              <p className="text-[12px] text-[#7F6E5D] px-1 pt-2.5 border-t border-[#ECEAE4] mt-3.5 truncate">ชมภูมิปัญญาท้องถิ่น</p>
            </Link>

            {/* Card 2 — ตำบลบางใบไม้ */}
            <Link to="/tambon/bangbaimai" className="relative z-10 bg-white rounded-3xl p-3.5 shadow-sm transition-all duration-300 flex flex-col justify-between group border border-[#DCE3DA] group-hover/cards:opacity-75 group-hover/cards:scale-[0.98] hover:!opacity-100 hover:!scale-[1.12] hover:z-50 hover:shadow-2xl" data-purpose="destination-card">
              <div>
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-3.5 bg-[#EAECE8]">
                  <LoopPhoto images={bangbaimaiPhotos} slotIndex={1} tick={cardTicker.tick} alt="ตำบลบางใบไม้" className="group-hover:scale-105" />
                  <span className="absolute top-2.5 left-2.5 bg-[#F2F5F0]/94 backdrop-blur-sm text-[#3A5A40] text-[11px] font-medium px-2.5 py-1 rounded-full border border-[#DCE3DA] shadow-sm z-10">🛶 ล่องเรือ & ธรรมชาติ</span>
                </div>
                <div className="flex items-start justify-between gap-2 px-1">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1 text-[#3A5A40] font-bold text-base leading-snug">
                      <i className="fa-solid fa-location-dot text-[#588157] text-xs shrink-0"></i>
                      <span className="truncate">ตำบลบางใบไม้</span>
                    </div>
                    <p className="text-[12px] text-[#7F6E5D] mt-1 leading-relaxed line-clamp-2 min-h-[36px]">ล่องเรือคลองร้อยสาย - อุโมงค์จาก</p>
                  </div>
                  <span aria-label="Explore บางใบไม้" className="w-8 h-8 rounded-full bg-[#3A5A40] group-hover:bg-[#2D4732] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm transition-all group-hover:translate-x-0.5">
                    <i className="fa-solid fa-arrow-right text-xs"></i>
                  </span>
                </div>
              </div>
              <p className="text-[12px] text-[#7F6E5D] px-1 pt-2.5 border-t border-[#ECEAE4] mt-3.5 truncate">ดินแดนแห่งคลองร้อยสาย</p>
            </Link>

            {/* Card 3 — ตำบลบางโพธิ์ */}
            <Link to="/tambon/bangpho" className="relative z-10 bg-white rounded-3xl p-3.5 shadow-sm transition-all duration-300 flex flex-col justify-between group border border-[#DCE3DA] group-hover/cards:opacity-75 group-hover/cards:scale-[0.98] hover:!opacity-100 hover:!scale-[1.12] hover:z-50 hover:shadow-2xl" data-purpose="destination-card">
              <div>
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-3.5 bg-[#EAECE8]">
                  <LoopPhoto images={bangphoPhotos} slotIndex={2} tick={cardTicker.tick} alt="ตำบลบางโพธิ์" className="group-hover:scale-105" />
                  <span className="absolute top-2.5 left-2.5 bg-[#F2F5F0]/94 backdrop-blur-sm text-[#3A5A40] text-[11px] font-medium px-2.5 py-1 rounded-full border border-[#DCE3DA] shadow-sm z-10">🌴 วิถีชุมชนริมน้ำ</span>
                </div>
                <div className="flex items-start justify-between gap-2 px-1">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1 text-[#3A5A40] font-bold text-base leading-snug">
                      <i className="fa-solid fa-location-dot text-[#588157] text-xs shrink-0"></i>
                      <span className="truncate">ตำบลบางโพธิ์</span>
                    </div>
                    <p className="text-[12px] text-[#7F6E5D] mt-1 leading-relaxed line-clamp-2 min-h-[36px]">กลุ่มแปรรูปใบจากครบวงจร</p>
                  </div>
                  <span aria-label="Explore บางโพธิ์" className="w-8 h-8 rounded-full bg-[#3A5A40] group-hover:bg-[#2D4732] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm transition-all group-hover:translate-x-0.5">
                    <i className="fa-solid fa-arrow-right text-xs"></i>
                  </span>
                </div>
              </div>
              <p className="text-[12px] text-[#7F6E5D] px-1 pt-2.5 border-t border-[#ECEAE4] mt-3.5 truncate">วิถีชนบทริมสายน้ำใจกลางเมือง</p>
            </Link>

            {/* Card 4 — ตำบลบางชนะ */}
            <Link to="/tambon/bangchana" className="relative z-10 bg-white rounded-3xl p-3.5 shadow-sm transition-all duration-300 flex flex-col justify-between group border border-[#DCE3DA] group-hover/cards:opacity-75 group-hover/cards:scale-[0.98] hover:!opacity-100 hover:!scale-[1.12] hover:z-50 hover:shadow-2xl" data-purpose="destination-card">
              <div>
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-3.5 bg-[#EAECE8]">
                  <LoopPhoto images={bangchanaPhotos} slotIndex={3} tick={cardTicker.tick} alt="ตำบลบางชนะ" className="group-hover:scale-105" />
                  <span className="absolute top-2.5 left-2.5 bg-[#F2F5F0]/94 backdrop-blur-sm text-[#3A5A40] text-[11px] font-medium px-2.5 py-1 rounded-full border border-[#DCE3DA] shadow-sm z-10">🎨 งานฝีมือ & ภูมิปัญญา</span>
                </div>
                <div className="flex items-start justify-between gap-2 px-1">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1 text-[#3A5A40] font-bold text-base leading-snug">
                      <i className="fa-solid fa-location-dot text-[#588157] text-xs shrink-0"></i>
                      <span className="truncate">ตำบลบางชนะ</span>
                    </div>
                    <p className="text-[12px] text-[#7F6E5D] mt-1 leading-relaxed line-clamp-2 min-h-[36px]">แหล่งเรียนรู้วิชาผ้าพิมพ์ลายจากธรรมชาติ</p>
                  </div>
                  <span aria-label="Explore บางชนะ" className="w-8 h-8 rounded-full bg-[#3A5A40] group-hover:bg-[#2D4732] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm transition-all group-hover:translate-x-0.5">
                    <i className="fa-solid fa-arrow-right text-xs"></i>
                  </span>
                </div>
              </div>
              <p className="text-[12px] text-[#7F6E5D] px-1 pt-2.5 border-t border-[#ECEAE4] mt-3.5 truncate">ดินแดนแห่งชัยชนะและสายน้ำ</p>
            </Link>

            {/* Card 5 — ตำบลคลองน้อย */}
            <Link to="/tambon/khlongnoi" className="relative z-10 bg-white rounded-3xl p-3.5 shadow-sm transition-all duration-300 flex flex-col justify-between group border border-[#DCE3DA] group-hover/cards:opacity-75 group-hover/cards:scale-[0.98] hover:!opacity-100 hover:!scale-[1.12] hover:z-50 hover:shadow-2xl" data-purpose="destination-card">
              <div>
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-3.5 bg-[#EAECE8]">
                  <LoopPhoto images={khlongnoiPhotos} slotIndex={4} tick={cardTicker.tick} alt="ตำบลคลองน้อย" className="group-hover:scale-105" />
                  <span className="absolute top-2.5 left-2.5 bg-[#F2F5F0]/94 backdrop-blur-sm text-[#3A5A40] text-[11px] font-medium px-2.5 py-1 rounded-full border border-[#DCE3DA] shadow-sm z-10">🏡 โฮมสเตย์ & ประมง</span>
                </div>
                <div className="flex items-start justify-between gap-2 px-1">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1 text-[#3A5A40] font-bold text-base leading-snug">
                      <i className="fa-solid fa-location-dot text-[#588157] text-xs shrink-0"></i>
                      <span className="truncate">ตำบลคลองน้อย</span>
                    </div>
                    <p className="text-[12px] text-[#7F6E5D] mt-1 leading-relaxed line-clamp-2 min-h-[36px]">โฮมสเตย์คลองน้อย & สวนกระท้อนลุงชัย</p>
                  </div>
                  <span aria-label="Explore คลองน้อย" className="w-8 h-8 rounded-full bg-[#3A5A40] group-hover:bg-[#2D4732] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm transition-all group-hover:translate-x-0.5">
                    <i className="fa-solid fa-arrow-right text-xs"></i>
                  </span>
                </div>
              </div>
              <p className="text-[12px] text-[#7F6E5D] px-1 pt-2.5 border-t border-[#ECEAE4] mt-3.5 truncate">พักผ่อนสัมผัสวิถีชีวิตริมคลอง</p>
            </Link>

            </div>
          </div>
        </div>

        {/* ── MASTERPLAN 5-Strand Eco Corridor Section (36 จุดเช็กอิน) ── */}
        <div className="relative z-10">
          <MasterplanSection />
        </div>
      </div>

      {/* ── สารคดีและเรื่องราวชุมชน ── */}
      <TourPackageCarousel />

      {/* ── แถบตัวเลขสีเขียวเข้ม ── */}
      <StatsBand />

      {/* ── FEATURED PACKAGES Section — ย้ายมาไว้บนช่องทางการติดต่อ ── */}
      <div
        className="relative w-full"
        data-purpose="featured-wrapper"
        style={{ backgroundImage: `url(${canalBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none z-0" style={{ background: 'rgba(255,255,255,0.25)' }} />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-36 pointer-events-none z-0" style={{ background: 'linear-gradient(to bottom, rgba(255,255,255,1) 0%, rgba(255,255,255,0.85) 35%, rgba(255,255,255,0.3) 70%, transparent 100%)' }} />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-40 pointer-events-none z-0" style={{ background: 'linear-gradient(to top, rgba(255,255,255,1) 0%, rgba(255,255,255,0.88) 35%, rgba(255,255,255,0.35) 70%, transparent 100%)' }} />

        <div className="absolute -top-4 -left-6 sm:-top-8 sm:-left-8 md:-left-10 w-44 sm:w-56 md:w-72 lg:w-[340px] pointer-events-none select-none z-20 opacity-90">
          <img src={nipaPalm} alt="Nipa Palm Left" className="w-full h-auto object-contain pointer-events-none -scale-x-100" />
        </div>

        <div className="absolute -top-4 -right-6 sm:-top-8 sm:-right-8 md:-right-10 w-44 sm:w-56 md:w-72 lg:w-[340px] pointer-events-none select-none z-20 opacity-90">
          <img src={nipaPalm} alt="Nipa Palm Right" className="w-full h-auto object-contain pointer-events-none" />
        </div>

        <div className="hidden md:block absolute bottom-4 right-[14%] lg:right-[17%] w-48 lg:w-64 pointer-events-none select-none z-20 opacity-95">
          <img src={boatImg} alt="เรือวิถีคลองร้อยสาย" className="w-full h-auto object-contain pointer-events-none" />
        </div>

        <section className="py-20 px-6 max-w-7xl mx-auto relative" data-purpose="featured-destinations" id="featured">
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
