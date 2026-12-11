import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SPOT_GALLERIES } from '../data/spotGalleries.js';
import { LoopPhoto, useGalleryTicker } from '../components/LoopPhotoSlot.jsx';
import bg from '../assets/bg2.jpg';
import bgAqua from '../assets/bg-aqua.jpg';
import bangsaiImg from '../assets/bangsai.jpg';
import palmLeaf from '../assets/palm-leaf.png';
import nipaPalm from '../assets/nipa-palm.png';
import boatImg from '../assets/boat.png';
import canalBg from '../assets/canal-bg.jpg';
import TourPackageCarousel from '../components/TourPackageCarousel.jsx';
import MasterplanSection from '../components/MasterplanSection.jsx';
import OnlineChannelsSection from '../components/OnlineChannelsSection.jsx';

const GUIDE_OVERVIEW = {
  id: 'overview',
  badge: 'ภาพรวมโครงการ',
  title: 'เพลินใจ ในบาง — วิถีคลองร้อยสาย',
  desc: 'โครงการพัฒนาการท่องเที่ยวเชิงนิเวศและวัฒนธรรมชุมชนลุ่มน้ำคลองร้อยสาย จังหวัดสุราษฎร์ธานี เชื่อมโยง 6 ตำบล 36 แหล่งเรียนรู้ และ 10 ผลิตภัณฑ์ต้นแบบสู่การท่องเที่ยวอย่างยั่งยืน',
  image: bg,
};

const GUIDE_TOPICS = [
  {
    num: '1',
    title: 'ที่มาและแนวคิดโครงการ',
    subtitle: 'จุดเริ่มต้นของการบันทึกและส่งต่อเสน่ห์วิถีคลองร้อยสาย 6 ตำบล ลุ่มน้ำตาปี',
    badge: '01 • แนวคิดโครงการ',
    desc: 'จุดเริ่มต้นจากความร่วมมือของมหาวิทยาลัยราชภัฏสุราษฎร์ธานีและชุมชนในบาง เพื่ออนุรักษ์วิถีชีวิตคลองร้อยสาย สร้างรายได้หมุนเวียนในท้องถิ่น และส่งต่อคุณค่าภูมิปัญญาอย่างยั่งยืน',
    image: bgAqua,
  },
  {
    num: '2',
    title: 'สารคดีวิถีคลองร้อยสาย 6 ตำบล',
    subtitle: '36 ตอนเรื่องเล่าประวัติศาสตร์และวิถีชีวิตดั้งเดิมของชาวในบาง',
    badge: '02 • สารคดีชุมชน',
    desc: 'ถ่ายทอดเรื่องราววิถีชีวิตริมน้ำ วัฒนธรรม และภูมิปัญญาท้องถิ่นครอบคลุมทั้ง 6 ตำบลในพื้นที่คลองร้อยสาย ผ่านสารคดีสั้น 36 ตอนที่เข้าถึงง่ายและชวนติดตาม',
    image: bangsaiImg,
  },
  {
    num: '3',
    title: '36 จุดเช็กอินและแหล่งเรียนรู้',
    subtitle: 'ปักหมุดเส้นทางท่องเที่ยวเชิงอนุรักษ์ สัมผัสภูมิปัญญาและปราชญ์ชาวบ้าน',
    badge: '03 • แหล่งเรียนรู้',
    desc: 'รวบรวมพิกัดท่องเที่ยวเชิงเกษตร ธรรมชาติ และวัฒนธรรมกว่า 36 แห่ง พร้อมเส้นทางล่องเรือและกิจกรรมเวิร์กช็อปให้นักท่องเที่ยวได้สัมผัสประสบการณ์จริงกับปราชญ์ชาวบ้าน',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuACEi2_LoFCCYZMzrwK1i-csF4VXPO6AYoDKh8cu4tHnzucAr-FgZht7y97Xq__rSIwBZ_-g_MVgFA3xlILgD3grRnBknn-6re7glKZOajTnosZ8_ryjX76ttcnNFxlOdsQK776xCpiWqfKzDsv7Mkc5qzdOJJwMCBWTeR7vUnJokh4PVn81P3Aw7uEuY1T3tgxIqfxBwygba7b_Fu5CnGmnMEHaYKJoRhHpU9yns4',
  },
  {
    num: '4',
    title: '10 ผลิตภัณฑ์ต้นแบบ "ของฝากในบาง"',
    subtitle: 'ยกระดับทรัพยากรท้องถิ่นและภูมิปัญญาชุมชนสู่สินค้าออนไลน์ร่วมสมัย',
    badge: '04 • ของฝากในบาง',
    desc: 'ยกระดับวัตถุดิบและภูมิปัญญาชุมชน เช่น น้ำหวานจาก จักสานใบจาก และอาหารพื้นถิ่น สู่ 10 ผลิตภัณฑ์ต้นแบบที่โดดเด่นมีเอกลักษณ์พร้อมเป็นของฝากประจำถิ่น',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBdDsDo5WQT06DgT1sp7eogd25fioWFKWXPIsSyJ_dBY9y5xXdPdvmpa47y0M9lhFVb-JviKdp49myBxA47LCtex57VIMwterpoVD7zODNnpdAj6BpA_eH9wmqK10umL9oJsKdEhfqh5jXS2tIkjJQLi0TC0hW5naFyBgqIvKQ55PyeS9rqzxtsaxmpaNzkBS02cIJQ4s5ov9J4UtpcoWehR62JKZEPTPZQchlC_Is',
  },
];

function Home() {
  const [selectedGuide, setSelectedGuide] = useState(null);
  const activeGuideData = selectedGuide !== null ? GUIDE_TOPICS[selectedGuide] : GUIDE_OVERVIEW;
  const allGuideSlides = [GUIDE_OVERVIEW, ...GUIDE_TOPICS];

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
            {/* Ribbon 1: soft sage-green (#84A98C) hugging the wave */}
            <path
              d="M0,15 C220,145 470,160 720,98 C920,48 1050,20 1170,42 C1285,62 1375,110 1440,125 L1440,152 C1370,132 1280,82 1160,62 C1040,42 920,72 720,122 C480,182 220,170 0,38 Z"
              fill="#84A98C"
              fillOpacity="0.62"
            />
            {/* Ribbon 2: deeper sage-green (#3A5F44) crossing smoothly in an S-curve */}
            <path
              d="M0,45 C240,175 490,145 735,105 C950,70 1130,115 1440,28 L1440,52 C1130,132 945,88 725,122 C480,160 235,188 0,58 Z"
              fill="#3A5F44"
              fillOpacity="0.38"
            />
            {/* Primary crisp white wave */}
            <path
              d="M0,30 C220,165 480,175 720,115 C920,65 1040,35 1160,55 C1280,75 1370,125 1440,145 L1440,200 L0,200 Z"
              fill="#FFFFFF"
            />
            {/* Ribbon 3: rich sage-green accent ribbon along the lower edge */}
            <path
              d="M0,30 C220,158 480,172 720,112 C920,62 1040,32 1160,52 C1280,72 1370,122 1440,142 L1440,158 C1370,138 1280,88 1160,68 C1040,48 920,78 720,128 C480,187 220,175 0,42 Z"
              fill="#6E8E77"
              fillOpacity="0.52"
            />
          </svg>
        </div>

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

      {/* การ์ดสถานที่ท่องเที่ยว 5 ตำบล วางเรียงใต้คลื่น */}
      <div id="destinations" className="relative z-20 pt-4 pb-16 px-6 bg-white" data-purpose="destinations-cards-wrapper">
        <div className="relative z-10 max-w-[1400px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-[18px] group/cards">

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

      {/* ── MASTERPLAN 5-Strand Eco Corridor Section (36 จุดเช็กอิน) ── */}
      <MasterplanSection />

      <TourPackageCarousel />

      {/* ── ABOUT US Section (พื้นหลัง #E2E4D9 ฟุ้งขาวด้านบนเชื่อมจากส่วนวิดีโอ) ── */}
      <div className="bg-[#E2E4D9] relative w-full pt-12" data-purpose="about-wrapper">
        {/* Top feathered white mist */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-24 sm:h-32 pointer-events-none z-0"
          style={{
            background: 'linear-gradient(to bottom, rgba(255,255,255,1) 0%, rgba(255,255,255,0.8) 35%, rgba(255,255,255,0.3) 70%, transparent 100%)',
          }}
        />

        {/* Palm Leaf Accent (Left) */}
        <div className="absolute top-6 -left-6 sm:top-4 sm:-left-8 md:top-2 md:-left-10 w-48 sm:w-64 md:w-80 lg:w-[420px] pointer-events-none select-none z-10 opacity-90">
          <img src={palmLeaf} alt="Palm Leaf Left" className="w-full h-auto object-contain pointer-events-none -scale-x-100" />
        </div>

        {/* Palm Leaf Accent (Right) */}
        <div className="absolute top-6 -right-6 sm:top-4 sm:-right-8 md:top-2 md:-right-10 w-48 sm:w-64 md:w-80 lg:w-[420px] pointer-events-none select-none z-10 opacity-90">
          <img src={palmLeaf} alt="Palm Leaf Right" className="w-full h-auto object-contain pointer-events-none" />
        </div>

        <section className="pt-8 pb-16 px-6 max-w-7xl mx-auto relative z-20" data-purpose="about-us" id="about">
          {/* Centered Heading */}
          <div className="text-center max-w-2xl mx-auto mb-8 relative z-10">
            <div className="flex items-center justify-center gap-3 mb-3">
              <span className="w-8 h-[1px] bg-[#6E8E77]"></span>
              <span className="text-[11px] font-bold tracking-[0.2em] text-[#6E8E77] uppercase">เกี่ยวกับเพลินใจ ในบาง (ABOUT US)</span>
              <span className="w-8 h-[1px] bg-[#6E8E77]"></span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-serif font-bold text-[#3A5F44] tracking-normal leading-tight">
              สัมผัสเสน่ห์วิถีคลองร้อยสาย
            </h2>
            <div className="font-handwriting text-3xl sm:text-4xl lg:text-[46px] text-[#6E8E77] italic font-semibold mt-1">
              เรื่องเล่าจาก 6 ตำบล ลุ่มน้ำตาปี
            </div>

            <p className="text-xs sm:text-sm text-[#8B7C6A] mt-4 font-normal leading-relaxed max-w-xl mx-auto">
              พื้นที่รวบรวมประวัติศาสตร์ ภูมิปัญญาท้องถิ่น และผลิตภัณฑ์ชุมชน เพื่อส่งต่อคุณค่าของวิถีชีวิตชาวในบางอย่างยั่งยืน
            </p>
          </div>
        </section>
      </div>

      {/* ── USER GUIDE Section (พื้นหลังสีเขียวธีม #E2E4D9 ต่อเนื่องจาก About Us) ── */}
      <div className="bg-[#E2E4D9] relative w-full pt-8 pb-28 px-6" data-purpose="user-guide-wrapper">
        {/* Bottom feathered white mist */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 sm:h-36 pointer-events-none z-0"
          style={{
            background: 'linear-gradient(to top, rgba(255,255,255,1) 0%, rgba(255,255,255,0.85) 25%, rgba(255,255,255,0.4) 60%, transparent 100%)',
          }}
        />

        <section className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 items-center gap-10 md:gap-12" data-purpose="user-guide" id="guide">
          {/* Left: Smooth Fade Background + Info Box */}
          <div className="md:col-span-6">
            <div className="relative rounded-2xl overflow-hidden min-h-[360px] sm:min-h-[400px] shadow-lg border border-[#A9C7B6]/70 flex flex-col justify-between p-5 sm:p-6">
              {/* Stacked background images for smooth cross-fade */}
              {allGuideSlides.map((slide, idx) => {
                const isActive =
                  selectedGuide === null ? idx === 0 : idx === selectedGuide + 1;
                return (
                  <img
                    key={slide.badge}
                    src={slide.image}
                    alt={slide.title}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                );
              })}

              {/* Overlay gradient */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/20 pointer-events-none"
              />

              {/* Top: Title + Reset to Overview button when a topic is active */}
              <div className="relative z-10 flex items-start justify-between gap-3">
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white drop-shadow-sm leading-tight">
                  User guide for
                  <br />
                  first timer
                </h2>
                {selectedGuide !== null && (
                  <button
                    type="button"
                    onClick={() => setSelectedGuide(null)}
                    className="px-3 py-1 rounded-full bg-white/90 hover:bg-white text-[#3A5F44] text-[11px] font-semibold shadow-sm transition-colors shrink-0"
                  >
                    ภาพรวมโครงการ
                  </button>
                )}
              </div>

              {/* Bottom: Info Box */}
              <div className="relative z-10 bg-white/95 backdrop-blur-sm rounded-xl p-4 sm:p-5 shadow-md border border-[#A9C7B6]/50 transition-all duration-500">
                <span className="inline-block text-[10px] font-bold tracking-wider uppercase text-[#6E8E77] mb-1">
                  {activeGuideData.badge}
                </span>
                <h3 className="text-sm sm:text-base font-bold text-[#3A5F44] leading-snug">
                  {activeGuideData.title}
                </h3>
                <p className="text-xs text-[#8B7C6A] leading-relaxed mt-1.5">
                  {activeGuideData.desc}
                </p>
              </div>
            </div>
          </div>

          {/* Right: 4 Clickable Topics with vertical divider line */}
          <div className="md:col-span-6 md:border-l-2 md:border-[#3A5F44] md:pl-10 space-y-3">
            {GUIDE_TOPICS.map((item, idx) => {
              const isSelected = selectedGuide === idx;
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => setSelectedGuide(isSelected ? null : idx)}
                  className={`w-full text-left flex items-start gap-4 p-3 rounded-xl transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'bg-white/80 shadow-sm ring-1 ring-[#6E8E77]/50'
                      : 'hover:bg-white/50'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl font-bold text-base flex items-center justify-center shrink-0 shadow-sm border transition-colors ${
                      isSelected
                        ? 'bg-[#3A5F44] text-white border-[#3A5F44]'
                        : 'bg-white text-[#3A5F44] border-[#A9C7B6]/60'
                    }`}
                  >
                    {item.num}
                  </div>
                  <div className="pt-1">
                    <h3 className="text-base sm:text-lg font-bold text-[#3A5F44] leading-snug">
                      {item.title}
                    </h3>
                    {item.subtitle && (
                      <p className="text-xs text-[#8B7C6A] leading-relaxed mt-1">
                        {item.subtitle}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* ── ONLINE CHANNELS QR CODE Section ── */}
      <OnlineChannelsSection />
    </div>
  );
}

export default Home;
