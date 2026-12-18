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
import TravelerHighlightsSection from '../components/TravelerHighlightsSection.jsx';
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

  // รูปสำหรับคอลลาจ 3 ช่องในส่วน Hero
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

      {/* ── Hero Section: ข้อความซ้าย / คอลลาจรูป 3 ช่องขวา ── */}
      <section className="relative w-full bg-gradient-to-br from-[#EDF2EB] via-[#F7F6F0] to-[#FAF7F2] overflow-hidden" data-purpose="hero-banner">
        <img
          src={bg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-[0.14] grayscale pointer-events-none select-none"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-white/55 via-transparent to-white pointer-events-none" />
        <Fireflies />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10">
          {/* Left: Headline */}
          <div className="lg:col-span-6">
            <div className="inline-flex flex-wrap items-center gap-2 mb-4 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-xs border border-[#DCE3DA] text-[11px] font-bold tracking-[0.2em] text-[#3A5F44] uppercase shadow-2xs">
              <span>Discover</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#D9A58B]"></span>
              <span>Taste</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#D9A58B]"></span>
              <span>Take Home</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] leading-[1.14] font-semibold text-[#3A5F44] font-serif-title">
              Slow Down in the <span className="font-bold">Canals,</span>
              <br />
              <span className="font-semibold text-[#6E8E77]">Connect with the Locals</span>
            </h1>
            <p className="mt-6 text-sm sm:text-base text-[#8B7C6A] font-normal leading-relaxed max-w-lg">
              สัมผัสเสน่ห์วิถีชีวิตและภูมิปัญญาชาวคลองร้อยสาย จังหวัดสุราษฎร์ธานี แวะชิมของอร่อย เรียนรู้งานฝีมือ และเลือกซื้อของฝากจากชุมชนท้องถิ่นได้ครบในที่เดียว
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                className="inline-flex items-center justify-center px-7 py-3 rounded-full text-xs font-semibold bg-[#3A5F44] hover:bg-[#D9A58B] text-white shadow-md hover:shadow-lg transition-all group"
                href="#destinations"
              >
                <span>Explore Destinations</span>
                <i className="fa-solid fa-arrow-right ml-2.5 text-xs transition-transform group-hover:translate-x-1"></i>
              </a>
              <Link
                to="/about"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full text-xs font-semibold bg-white hover:bg-[#FAF7F2] text-[#3A5F44] border border-[#DCE3DA] hover:border-[#D9A58B] shadow-sm transition-all"
              >
                <span>รู้จักโครงการ</span>
              </Link>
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

      {/* ── การ์ด 5 ตำบล + แผนที่ 36 จุดเช็กอิน ── */}
      <div className="relative bg-gradient-to-b from-white via-[#F6F9F4] to-white">
        <div id="destinations" className="relative z-20 pt-8 pb-16 px-6" data-purpose="destinations-cards-wrapper">
          <div className="relative z-10 max-w-[1400px] mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-10 relative z-10">
              <div className="flex items-center justify-center gap-3 mb-3">
                <span className="w-8 h-[2px] bg-[#D9A58B] rounded-full"></span>
                <span className="text-[11px] font-bold tracking-[0.25em] text-[#6E8E77] uppercase">TOP DESTINATIONS • NAI BANG</span>
                <span className="w-8 h-[2px] bg-[#D9A58B] rounded-full"></span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-serif font-bold text-[#3A5F44] tracking-normal leading-tight">
                สถานที่ท่องเที่ยวชุมชนในบาง
              </h2>
              <div className="text-[11px] font-bold tracking-[0.25em] text-[#6E8E77] uppercase mt-2">
                6 Tambons along Khlong Roi Sai
              </div>

              <p className="text-xs sm:text-sm text-[#8B7C6A] mt-4 font-normal leading-relaxed max-w-xl mx-auto">
                เลือกเส้นทางท่องเที่ยวเชิงเกษตร ธรรมชาติ และวิถีชุมชนริมสายน้ำตาปี จังหวัดสุราษฎร์ธานี
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 group/cards">

            {/* Card 1 — ตำบลบางไทร */}
            <Link to="/tambon/bangsai" className="relative z-10 bg-white rounded-3xl p-4 shadow-sm transition-all duration-300 flex flex-col justify-between group border border-[#DCE3DA] hover:-translate-y-1 hover:shadow-xl" data-purpose="destination-card">
              <div>
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-3.5 bg-[#EAECE8]">
                  <LoopPhoto images={bangsaiPhotos} slotIndex={0} tick={cardTicker.tick} alt="ตำบลบางไทร" className="group-hover:scale-105" />
                  <span className="absolute top-2.5 left-2.5 bg-[#FAF7F2]/95 backdrop-blur-sm text-[#3A5A40] text-[11px] font-semibold px-2.5 py-1 rounded-full border border-[#D9A58B]/40 shadow-sm z-10">🌾 สายเกษตร</span>
                </div>
                <div className="flex items-start justify-between gap-2 px-1">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1 text-[#3A5A40] font-bold text-base leading-snug">
                      <i className="fa-solid fa-location-dot text-[#D9A58B] text-xs shrink-0"></i>
                      <span className="truncate">ตำบลบางไทร</span>
                    </div>
                    <p className="text-[12px] text-[#7F6E5D] mt-1 leading-relaxed line-clamp-2 min-h-[36px]">แหล่งเรียนรู้การทำน้ำส้มจากน้ำหวานจาก</p>
                  </div>
                  <span aria-label="Explore บางไทร" className="w-8 h-8 rounded-full bg-[#3A5A40] group-hover:bg-[#D9A58B] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm transition-all group-hover:translate-x-0.5">
                    <i className="fa-solid fa-arrow-right text-xs"></i>
                  </span>
                </div>
              </div>
              <p className="text-[12px] text-[#7F6E5D] px-1 pt-2.5 border-t border-[#ECEAE4] mt-3.5 truncate">ชมภูมิปัญญาท้องถิ่น</p>
            </Link>

            {/* Card 2 — ตำบลบางใบไม้ */}
            <Link to="/tambon/bangbaimai" className="relative z-10 bg-white rounded-3xl p-4 shadow-sm transition-all duration-300 flex flex-col justify-between group border border-[#DCE3DA] hover:-translate-y-1 hover:shadow-xl" data-purpose="destination-card">
              <div>
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-3.5 bg-[#EAECE8]">
                  <LoopPhoto images={bangbaimaiPhotos} slotIndex={1} tick={cardTicker.tick} alt="ตำบลบางใบไม้" className="group-hover:scale-105" />
                  <span className="absolute top-2.5 left-2.5 bg-[#FAF7F2]/95 backdrop-blur-sm text-[#3A5A40] text-[11px] font-semibold px-2.5 py-1 rounded-full border border-[#D9A58B]/40 shadow-sm z-10">🛶 ล่องเรือ & ธรรมชาติ</span>
                </div>
                <div className="flex items-start justify-between gap-2 px-1">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1 text-[#3A5A40] font-bold text-base leading-snug">
                      <i className="fa-solid fa-location-dot text-[#D9A58B] text-xs shrink-0"></i>
                      <span className="truncate">ตำบลบางใบไม้</span>
                    </div>
                    <p className="text-[12px] text-[#7F6E5D] mt-1 leading-relaxed line-clamp-2 min-h-[36px]">ล่องเรือคลองร้อยสาย - อุโมงค์จาก</p>
                  </div>
                  <span aria-label="Explore บางใบไม้" className="w-8 h-8 rounded-full bg-[#3A5A40] group-hover:bg-[#D9A58B] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm transition-all group-hover:translate-x-0.5">
                    <i className="fa-solid fa-arrow-right text-xs"></i>
                  </span>
                </div>
              </div>
              <p className="text-[12px] text-[#7F6E5D] px-1 pt-2.5 border-t border-[#ECEAE4] mt-3.5 truncate">ดินแดนแห่งคลองร้อยสาย</p>
            </Link>

            {/* Card 3 — ตำบลบางโพธิ์ */}
            <Link to="/tambon/bangpho" className="relative z-10 bg-white rounded-3xl p-4 shadow-sm transition-all duration-300 flex flex-col justify-between group border border-[#DCE3DA] hover:-translate-y-1 hover:shadow-xl" data-purpose="destination-card">
              <div>
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-3.5 bg-[#EAECE8]">
                  <LoopPhoto images={bangphoPhotos} slotIndex={2} tick={cardTicker.tick} alt="ตำบลบางโพธิ์" className="group-hover:scale-105" />
                  <span className="absolute top-2.5 left-2.5 bg-[#FAF7F2]/95 backdrop-blur-sm text-[#3A5A40] text-[11px] font-semibold px-2.5 py-1 rounded-full border border-[#D9A58B]/40 shadow-sm z-10">🌴 วิถีชุมชนริมน้ำ</span>
                </div>
                <div className="flex items-start justify-between gap-2 px-1">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1 text-[#3A5A40] font-bold text-base leading-snug">
                      <i className="fa-solid fa-location-dot text-[#D9A58B] text-xs shrink-0"></i>
                      <span className="truncate">ตำบลบางโพธิ์</span>
                    </div>
                    <p className="text-[12px] text-[#7F6E5D] mt-1 leading-relaxed line-clamp-2 min-h-[36px]">กลุ่มแปรรูปใบจากครบวงจร</p>
                  </div>
                  <span aria-label="Explore บางโพธิ์" className="w-8 h-8 rounded-full bg-[#3A5A40] group-hover:bg-[#D9A58B] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm transition-all group-hover:translate-x-0.5">
                    <i className="fa-solid fa-arrow-right text-xs"></i>
                  </span>
                </div>
              </div>
              <p className="text-[12px] text-[#7F6E5D] px-1 pt-2.5 border-t border-[#ECEAE4] mt-3.5 truncate">วิถีชนบทริมสายน้ำใจกลางเมือง</p>
            </Link>

            {/* Card 4 — ตำบลบางชนะ */}
            <Link to="/tambon/bangchana" className="relative z-10 bg-white rounded-3xl p-4 shadow-sm transition-all duration-300 flex flex-col justify-between group border border-[#DCE3DA] hover:-translate-y-1 hover:shadow-xl" data-purpose="destination-card">
              <div>
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-3.5 bg-[#EAECE8]">
                  <LoopPhoto images={bangchanaPhotos} slotIndex={3} tick={cardTicker.tick} alt="ตำบลบางชนะ" className="group-hover:scale-105" />
                  <span className="absolute top-2.5 left-2.5 bg-[#FAF7F2]/95 backdrop-blur-sm text-[#3A5A40] text-[11px] font-semibold px-2.5 py-1 rounded-full border border-[#D9A58B]/40 shadow-sm z-10">🎨 งานฝีมือ & ภูมิปัญญา</span>
                </div>
                <div className="flex items-start justify-between gap-2 px-1">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1 text-[#3A5A40] font-bold text-base leading-snug">
                      <i className="fa-solid fa-location-dot text-[#D9A58B] text-xs shrink-0"></i>
                      <span className="truncate">ตำบลบางชนะ</span>
                    </div>
                    <p className="text-[12px] text-[#7F6E5D] mt-1 leading-relaxed line-clamp-2 min-h-[36px]">แหล่งเรียนรู้วิชาผ้าพิมพ์ลายจากธรรมชาติ</p>
                  </div>
                  <span aria-label="Explore บางชนะ" className="w-8 h-8 rounded-full bg-[#3A5A40] group-hover:bg-[#D9A58B] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm transition-all group-hover:translate-x-0.5">
                    <i className="fa-solid fa-arrow-right text-xs"></i>
                  </span>
                </div>
              </div>
              <p className="text-[12px] text-[#7F6E5D] px-1 pt-2.5 border-t border-[#ECEAE4] mt-3.5 truncate">ดินแดนแห่งชัยชนะและสายน้ำ</p>
            </Link>

            {/* Card 5 — ตำบลคลองน้อย */}
            <Link to="/tambon/khlongnoi" className="relative z-10 bg-white rounded-3xl p-4 shadow-sm transition-all duration-300 flex flex-col justify-between group border border-[#DCE3DA] hover:-translate-y-1 hover:shadow-xl" data-purpose="destination-card">
              <div>
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-3.5 bg-[#EAECE8]">
                  <LoopPhoto images={khlongnoiPhotos} slotIndex={4} tick={cardTicker.tick} alt="ตำบลคลองน้อย" className="group-hover:scale-105" />
                  <span className="absolute top-2.5 left-2.5 bg-[#FAF7F2]/95 backdrop-blur-sm text-[#3A5A40] text-[11px] font-semibold px-2.5 py-1 rounded-full border border-[#D9A58B]/40 shadow-sm z-10">🏡 โฮมสเตย์ & ประมง</span>
                </div>
                <div className="flex items-start justify-between gap-2 px-1">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1 text-[#3A5A40] font-bold text-base leading-snug">
                      <i className="fa-solid fa-location-dot text-[#D9A58B] text-xs shrink-0"></i>
                      <span className="truncate">ตำบลคลองน้อย</span>
                    </div>
                    <p className="text-[12px] text-[#7F6E5D] mt-1 leading-relaxed line-clamp-2 min-h-[36px]">โฮมสเตย์คลองน้อย & สวนกระท้อนลุงชัย</p>
                  </div>
                  <span aria-label="Explore คลองน้อย" className="w-8 h-8 rounded-full bg-[#3A5A40] group-hover:bg-[#D9A58B] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm transition-all group-hover:translate-x-0.5">
                    <i className="fa-solid fa-arrow-right text-xs"></i>
                  </span>
                </div>
              </div>
              <p className="text-[12px] text-[#7F6E5D] px-1 pt-2.5 border-t border-[#ECEAE4] mt-3.5 truncate">พักผ่อนสัมผัสวิถีชีวิตริมคลอง</p>
            </Link>

            {/* Slot 6 — Editorial Summary & CTA matching wireframe */}
            <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#FAF7F2] to-[#EEF2EB] border border-[#DCE3DA] flex flex-col justify-between">
              <div className="space-y-3">
                <span className="inline-block text-[10px] font-bold tracking-[0.22em] uppercase text-[#D9A58B]">
                  6 TAMBONS • 36 CHECK-IN SPOTS
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#3A5F44] leading-snug">
                  สัมผัสมนต์เสน่ห์คลองร้อยสายครบทุกพื้นที่
                </h3>
                <p className="text-xs sm:text-sm text-[#8B7C6A] leading-relaxed">
                  นอกจาก 5 ตำบลยอดนิยม ยังมีตำบลคลองฉนากและตำบลวัดประดู่ที่เต็มไปด้วยเรื่องราวประวัติศาสตร์ วิถีประมง และแหล่งเรียนรู้ภูมิปัญญาชุมชนรอให้คุณไปค้นพบ
                </p>
              </div>
              <div className="pt-6 flex flex-wrap items-center gap-3">
                <Link
                  to="/tambon/khlongchanak"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#3A5F44] hover:bg-[#D9A58B] text-white text-xs font-semibold shadow-sm transition-colors"
                >
                  <span>ชมตำบลคลองฉนาก</span>
                  <i className="fa-solid fa-arrow-right text-[11px]" />
                </Link>
                <Link
                  to="/map"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#F2F5F0] text-[#3A5F44] border border-[#DCE3DA] text-xs font-semibold transition-colors"
                >
                  <span>ดูแผนที่ทั้งหมด</span>
                </Link>
              </div>
            </div>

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

      {/* ── TRAVELER'S HIGHLIGHTS Section (Project Origin) ── */}
      <TravelerHighlightsSection />

      {/* ── PRODUCTS SHOWCASE Banner (above Online Channels) ── */}
      <section className="max-w-7xl mx-auto px-6 py-12 sm:py-16" data-purpose="home-products-showcase">
        <div className="rounded-[2rem] bg-gradient-to-br from-[#FAF7F2] via-[#F4F6F1] to-[#EFECE4]/70 border border-[#E2E4D9] p-7 sm:p-12 shadow-sm">
          {/* Centered Header matching other sections */}
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <div className="flex items-center justify-center gap-3 mb-3">
              <span className="w-8 h-[2px] bg-[#D9A58B] rounded-full" />
              <span className="text-[11px] font-bold tracking-[0.25em] text-[#6E8E77] uppercase">
                PLOENJAI IN NAI BANG • 10 PROTOTYPES
              </span>
              <span className="w-8 h-[2px] bg-[#D9A58B] rounded-full" />
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-serif font-bold text-[#3A5F44] leading-tight">
              ผลิตภัณฑ์ชุมชน
            </h2>
            <div className="text-[11px] font-bold tracking-[0.25em] text-[#D9A58B] uppercase mt-2">
              ของฝากในบาง
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-5 text-center lg:text-left">
              <p className="text-sm sm:text-base text-[#8B7C6A] leading-[1.85] max-w-md mx-auto lg:mx-0">
                รวม 10 ผลิตภัณฑ์ต้นแบบที่พัฒนาจากทรัพยากรท้องถิ่นและภูมิปัญญาชาวคลองร้อยสาย ร่วมกับศูนย์ปฏิบัติการนวัตกรรมอาหาร มหาวิทยาลัยราชภัฏสุราษฎร์ธานี
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#3A5F44] hover:bg-[#D9A58B] text-white text-xs font-semibold shadow-md transition-colors"
                >
                  <span>เลือกชมสินค้า</span>
                  <i className="fa-solid fa-arrow-right text-[11px]" />
                </Link>
                <span className="inline-flex items-center gap-1.5 text-[11px] text-[#3A5F44] font-medium bg-white px-3.5 py-2 rounded-full border border-[#DCE3DA] shadow-2xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>อัปเดตสต็อกสินค้าเรียลไทม์</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Link
                to="/products"
                className="block rounded-3xl overflow-hidden bg-white border-2 border-white shadow-lg aspect-[16/9] relative group"
              >
                <img
                  src="/images/products/product-12.jpg"
                  alt="รวมผลิตภัณฑ์ต้นแบบ ของฝากในบาง"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-3 left-3 bg-[#3A5F44]/95 text-white px-4 py-1.5 rounded-full text-[11px] font-semibold shadow-md flex items-center gap-1.5">
                  <i className="fa-solid fa-award text-[#F0C24B]" />
                  <span>10 ผลิตภัณฑ์ต้นแบบ • มาตรฐาน มรส.</span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── ONLINE CHANNELS QR CODE Section ── */}
      <OnlineChannelsSection />

      {/* ── แถบตัวเลขสีเขียวเข้ม ── */}
      <StatsBand />

      {/* ── FEATURED PACKAGES Section — ล่างสุด ── */}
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
            <div className="text-[11px] font-bold tracking-[0.25em] text-[#6E8E77] uppercase mt-2">
              For Meaningful Memories
            </div>

            <p className="text-xs sm:text-sm text-[#8B7C6A] mt-4 font-normal leading-relaxed max-w-xl mx-auto">
              Incredible experiences with a positive impact on nature and local communities.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Home;