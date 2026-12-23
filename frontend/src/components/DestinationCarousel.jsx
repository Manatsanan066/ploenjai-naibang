import React, { useState } from 'react';
import bangsaiImg from '../assets/bangsai.jpg';
import HlsPlayer from './HlsPlayer.jsx';

const destinationsData = [
  {
    id: 1,
    tag: 'สายเกษตร',
    name: 'ตำบลบางไทร',
    subtitle: 'แหล่งเรียนรู้การทำน้ำส้มจากน้ำหวานจาก',
    location: 'สุราษฎร์ธานี',
    desc: 'ล่องเรือชมสวนจาก และเรียนรู้ภูมิปัญญาการทำน้ำส้มสายชูหมักจากน้ำหวานจากแท้ 100% สัมผัสวิถีเกษตรดั้งเดิมริมน้ำ',
    highlight: 'น้ำส้มจาก ธรรมชาติ 100%',
    image: bangsaiImg,
    videoSrc: 'https://v1.pinimg.com/videos/iht/hls/20/e1/38/20e1387fee50232970d3a8cb789425f9.m3u8',
    isVideo: true,
    link: 'https://youtu.be/AbXEjbiJ-n8?si=_a28uRdqYf8u76zG',
  },
  {
    id: 2,
    tag: 'สายธรรมชาติ',
    name: 'ตำบลบางใบไม้',
    subtitle: 'อุโมงค์ต้นจาก & คลองร้อยสาย',
    location: 'สุราษฎร์ธานี',
    desc: 'ล่องเรือผ่านอุโมงค์ต้นจากเขียวชอุ่ม แหล่งท่องเที่ยวเชิงอนุรักษ์ยอดนิยม พร้อมกิจกรรมพายเรือคายัคและชมหิ่งห้อย',
    highlight: 'อุโมงค์ต้นจาก อันซีนสุราษฎร์',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBcuRHVJv25QwyVSZs4C-Sgo_byYvL4_z9YI2reIlu4oMq10H09lRnI4p07GxS3cFmS5hk5jl-PlXPVkgp1VE7N72Cya1_TMxWrfZvonI5S-jMMyg_ReZCQIZfJhHSvlyytLeVI09Fo48A10WIF94mS5yYjiHRx3mtBYrfbBBNR1pl9u1RdMhbzkPw376BwT9Uhzud9fqggzft9Y1D14EKum55urTBHPTSdS-i_-_o',
    isVideo: false,
    link: '#',
  },
  {
    id: 3,
    tag: 'สายวัฒนธรรม',
    name: 'ตำบลคลองน้อย',
    subtitle: 'วิถีมะพร้าว & ชุมชนโบราณ',
    location: 'สุราษฎร์ธานี',
    desc: 'สัมผัสวิถีชีวิตชาวสวนมะพร้าว ลิ้มรสขนมไทยโบราณ และเรียนรู้การทำผลิตภัณฑ์จากกะลามะพร้าวสร้างสรรค์',
    highlight: 'วิถีมะพร้าวร้อยปี ชุมชนเข้มแข็ง',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuACEi2_LoFCCYZMzrwK1i-csF4VXPO6AYoDKh8cu4tHnzucAr-FgZht7y97Xq__rSIwBZ_-g_MVgFA3xlILgD3grRnBknn-6re7glKZOajTnosZ8_ryjX76ttcnNFxlOdsQK776xCpiWqfKzDsv7Mkc5qzdOJJwMCBWTeR7vUnJokh4PVn81P3Aw7uEuY1T3tgxIqfxBwygba7b_Fu5CnGmnMEHaYKJoRhHpU9yns4',
    isVideo: false,
    link: '#',
  },
  {
    id: 4,
    tag: 'สายวิถีชีวิต',
    name: 'ตำบลบางชนะ',
    subtitle: 'ปากน้ำตาปี & ประมงพื้นบ้าน',
    location: 'สุราษฎร์ธานี',
    desc: 'ชมจุดบรรจบของแม่น้ำตาปีกับอ่าวไทย วิถีชาวประมงพื้นบ้าน เลี้ยงหอยนางรม และสัมผัสความอุดมสมบูรณ์ของระบบนิเวศ',
    highlight: 'หอยนางรมยักษ์ วิถีประมงลุ่มน้ำ',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCopm9v42sjSYMhMqkxyoIxg--3GJQSWeJwLY-QWYHYsie58WkbsN38pUWisU4jPvfS0AvhbdphDciMUHxxRdBOy6oi4l0B_kAZxZRIUBEamq30GA7ipuVH9wOjjKUwm9LG33BKKUYHUnQ2DrjMBgyCTYVrfk-posPwq2QP81d3fZxL4i-dqU0toZzIxGVTBMV9bOHdD7VUzW4BwfDue7HMNkyi9hOch_uYMiFFe0Y',
    isVideo: false,
    link: '#',
  },
];

function DestinationCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const activeItem = destinationsData[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? destinationsData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === destinationsData.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative max-w-6xl mx-auto px-4 py-8">
      {/* Outer Flex Container for Pill Previews & Active Card */}
      <div className="flex items-center justify-center gap-3 sm:gap-6 lg:gap-8">
        
        {/* Left Side Pill Previews (Inactive items) */}
        <div className="hidden sm:flex items-center gap-3">
          {destinationsData.map((item, idx) => {
            if (idx >= currentIndex) return null;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentIndex(idx)}
                className="group relative w-14 sm:w-16 md:w-20 h-48 md:h-64 rounded-full overflow-hidden border-2 border-white/80 shadow-md hover:scale-105 transition-all duration-300 opacity-60 hover:opacity-100 cursor-pointer focus:outline-none"
                title={item.name}
              >
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-[#354024]/40 group-hover:bg-transparent transition-colors"></div>
              </button>
            );
          })}
        </div>

        {/* Center Main Active Card (Calendly Split Card Style) */}
        <div className="relative w-full max-w-3xl bg-white rounded-[32px] sm:rounded-[36px] shadow-2xl border border-[#E5D7C4] overflow-hidden transition-all duration-500 flex flex-col md:flex-row">
          {/* Left Text Column */}
          <div className="w-full md:w-1/2 p-7 sm:p-10 flex flex-col justify-between bg-gradient-to-br from-white to-[#FAF7F2]">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#889063]/15 text-[#354024] text-[11px] font-bold uppercase tracking-wider mb-4 border border-[#889063]/30">
                <i className="fa-solid fa-seedling text-[#889063]"></i>
                <span>{activeItem.tag}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold font-serif text-[#354024] tracking-tight leading-snug">
                {activeItem.name}
              </h3>
              
              <div className="text-xs sm:text-sm font-semibold text-[#889063] mt-1 flex items-center gap-1">
                <i className="fa-solid fa-location-dot text-[11px]"></i>
                <span>{activeItem.subtitle}</span>
              </div>

              <div className="mt-5 p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E5D7C4]/70">
                <div className="text-xs font-bold text-[#4C3D19] flex items-center gap-1.5 mb-1">
                  <i className="fa-solid fa-star text-amber-500"></i>
                  <span>ไฮไลท์ชุมชน</span>
                </div>
                <div className="text-sm font-semibold text-[#354024]">
                  "{activeItem.highlight}"
                </div>
              </div>

              <p className="mt-4 text-xs sm:text-sm text-[#4C3D19]/80 leading-relaxed font-light">
                {activeItem.desc}
              </p>
            </div>

            {/* Bottom Actions */}
            <div className="mt-8 pt-5 border-t border-[#E5D7C4]/60 flex items-center justify-between">
              <a
                href={activeItem.link}
                target={activeItem.link.startsWith('http') ? '_blank' : '_self'}
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#354024] hover:bg-[#C88D1E] text-[#FAF7F2] text-xs font-semibold shadow-md hover:shadow-lg transition-all duration-300 group"
              >
                <span>สำรวจเส้นทางนี้</span>
                <i className="fa-solid fa-arrow-right text-[11px] transition-transform group-hover:translate-x-1"></i>
              </a>

              {/* Navigation Arrows */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  className="w-9 h-9 rounded-full border border-[#E5D7C4] bg-white text-[#354024] hover:bg-[#C88D1E] hover:text-white hover:border-[#C88D1E] flex items-center justify-center transition-colors shadow-sm"
                  aria-label="Previous"
                >
                  <i className="fa-solid fa-chevron-left text-xs"></i>
                </button>
                <button
                  onClick={handleNext}
                  className="w-9 h-9 rounded-full border border-[#E5D7C4] bg-white text-[#354024] hover:bg-[#C88D1E] hover:text-white hover:border-[#C88D1E] flex items-center justify-center transition-colors shadow-sm"
                  aria-label="Next"
                >
                  <i className="fa-solid fa-chevron-right text-xs"></i>
                </button>
              </div>
            </div>
          </div>

          {/* Right Media Column (Video or Image) */}
          <div className="w-full md:w-1/2 relative min-h-[280px] sm:min-h-[340px] md:min-h-[420px] bg-black/5 overflow-hidden">
            {activeItem.isVideo ? (
              <HlsPlayer
                src={activeItem.videoSrc}
                poster={activeItem.image}
                className="w-full h-full object-cover"
              />
            ) : (
              <img
                src={activeItem.image}
                alt={activeItem.name}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            )}

            {/* Floating Badge on Media */}
            <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md text-white px-3 py-1 rounded-full text-[11px] font-medium flex items-center gap-1.5">
              {activeItem.isVideo ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>Video Preview</span>
                </>
              ) : (
                <>
                  <i className="fa-solid fa-camera text-[10px] text-amber-300"></i>
                  <span>Photo Gallery</span>
                </>
              )}
            </div>

            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md text-[#354024] px-3.5 py-1 rounded-full text-xs font-semibold shadow-sm flex items-center gap-1">
              <i className="fa-solid fa-water text-[#889063]"></i>
              <span>{activeItem.name} • {activeItem.location}</span>
            </div>
          </div>
        </div>

        {/* Right Side Pill Previews (Inactive items) */}
        <div className="hidden sm:flex items-center gap-3">
          {destinationsData.map((item, idx) => {
            if (idx <= currentIndex) return null;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentIndex(idx)}
                className="group relative w-14 sm:w-16 md:w-20 h-48 md:h-64 rounded-full overflow-hidden border-2 border-white/80 shadow-md hover:scale-105 transition-all duration-300 opacity-60 hover:opacity-100 cursor-pointer focus:outline-none"
                title={item.name}
              >
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-[#354024]/40 group-hover:bg-transparent transition-colors"></div>
              </button>
            );
          })}
        </div>

      </div>

      {/* Pagination Dots */}
      <div className="flex items-center justify-center gap-2 mt-8">
        {destinationsData.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`transition-all duration-300 rounded-full ${
              idx === currentIndex
                ? 'w-7 h-2 bg-[#354024]'
                : 'w-2 h-2 bg-[#E5D7C4] hover:bg-[#C88D1E]'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export default DestinationCarousel;
