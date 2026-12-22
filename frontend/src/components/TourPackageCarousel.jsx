import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import bgAqua from '../assets/bg-aqua.jpg';
import bangsaiImg from '../assets/bangsai.jpg';
import tunnel1 from '../assets/tunnel1.jpg';
import market1 from '../assets/market1.jpg';

const SIDE_STORIES = [
  {
    id: 'bangbaimai',
    category: 'ล่องเรือ & ธรรมชาติ • บางใบไม้',
    title: 'อุโมงค์จากและตลาดน้ำประชารัฐบางใบไม้',
    desc: 'ล่องเรือแจวลอดอุโมงค์ต้นจากธรรมชาติและชิมอาหารพื้นบ้านริมคลองร้อยสาย',
    image: tunnel1,
    to: '/tambon/bangbaimai',
  },
  {
    id: 'bangsai',
    category: 'ภูมิปัญญาท้องถิ่น • บางไทร',
    title: 'แหล่งเรียนรู้การทำน้ำส้มจากและน้ำหวานจาก',
    desc: 'ชมกรรมวิธีปาดงวงจากแบบดั้งเดิมและแปรรูปเป็นน้ำส้มจากออร์แกนิก',
    image: bangsaiImg,
    to: '/tambon/bangsai',
  },
  {
    id: 'bangpho',
    category: 'วิถีชุมชนริมน้ำ • บางโพธิ์',
    title: 'กลุ่มแปรรูปใบจากครบวงจรและชุมชนริมน้ำ',
    desc: 'ต่อยอดภูมิปัญญาจักสานใบจากสู่งานหัตถกรรมและผลิตภัณฑ์รักษ์โลก',
    image: market1,
    to: '/tambon/bangpho',
  },
];

function TourPackageCarousel() {
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef(null);

  const handleTogglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      className="py-16 px-6 max-w-6xl mx-auto"
      data-purpose="featured-packages"
      id="tours"
    >
      {/* Centered Header matching FEATURED PACKAGES */}
      <div className="text-center max-w-2xl mx-auto mb-12 relative z-10">
        <div className="flex items-center justify-center gap-3 mb-3">
          <span className="w-8 h-[2px] bg-[#D9A58B] rounded-full"></span>
          <span className="text-[11px] font-bold tracking-[0.25em] text-[#6E8E77] uppercase">
            FEATURED DOCUMENTARY & STORIES
          </span>
          <span className="w-8 h-[2px] bg-[#D9A58B] rounded-full"></span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-serif font-bold text-[#3A5F44] tracking-normal leading-tight">
          สารคดีและเรื่องราวชุมชน
        </h2>
        <div className="text-[11px] font-bold tracking-[0.25em] text-[#D9A58B] uppercase mt-2">
          Stories from Khlong Roi Sai
        </div>

        <p className="text-sm sm:text-base text-[#3D3A34] mt-4 font-normal leading-relaxed max-w-xl mx-auto">
          ถ่ายทอดวิถีชีวิตริมน้ำ ภูมิปัญญาท้องถิ่น และเรื่องเล่าจากชุมชนในบางทั้ง 6 ตำบล
        </p>
      </div>

      {/* Wireframe 2-Column Layout: Left Large Video Story (7 cols) | Right 3 Stacked Mini Stories (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Main 2-Minute Highlight Documentary Video */}
        <div className="lg:col-span-7 group">
          <div className="relative aspect-[16/10] w-full rounded-3xl overflow-hidden bg-[#1f3b2c] shadow-md border border-[#DCE3DA]">
            <video
              ref={videoRef}
              src="/videos/highlight-2min.mp4"
              poster={bgAqua}
              preload="auto"
              autoPlay
              muted={isMuted}
              loop
              playsInline
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onClick={handleTogglePlay}
              className="w-full h-full object-cover cursor-pointer"
            />

            {!isPlaying && (
              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label="เล่นวิดีโอไฮไลท์สารคดี 2 นาที"
                className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-black/25 hover:bg-black/35 transition-colors cursor-pointer"
              >
                <span className="w-16 h-16 rounded-full bg-white/95 text-[#3A5F44] shadow-xl flex items-center justify-center text-xl pl-1 hover:scale-105 transition-transform">
                  <i className="fa-solid fa-play" />
                </span>
                <span className="px-3 py-1 rounded-full bg-black/55 text-white text-xs font-medium">
                  คลิกเพื่อเล่นสารคดี 2 นาที
                </span>
              </button>
            )}

            {/* Top Badges */}
            <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-20 pointer-events-none">
              <span className="inline-flex items-center gap-1.5 bg-black/45 backdrop-blur-sm text-white text-[11px] font-medium px-3 py-1 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                ไฮไลท์สารคดี 2 นาที
              </span>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsMuted((prev) => {
                    const next = !prev;
                    if (videoRef.current) videoRef.current.muted = next;
                    return next;
                  });
                }}
                aria-label={isMuted ? 'เปิดเสียงวิดีโอ' : 'ปิดเสียงวิดีโอ'}
                className="pointer-events-auto inline-flex items-center gap-1.5 bg-black/50 hover:bg-black/75 backdrop-blur-sm text-white text-[11px] font-medium px-3 py-1 rounded-full transition-colors cursor-pointer"
              >
                <i className={`fa-solid ${isMuted ? 'fa-volume-xmark' : 'fa-volume-high'} text-[11px]`} />
                <span>{isMuted ? 'เปิดเสียง' : 'ปิดเสียง'}</span>
              </button>
            </div>
          </div>

          <div className="mt-4 px-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#6E8E77]">
              สารคดีชุมชน • สุราษฎร์ธานี
            </span>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#3A5F44] mt-1 leading-snug">
              ไฮไลท์สารคดี 36 จุดเช็กอิน เพลินใจ ในบาง
            </h3>
            <p className="text-sm sm:text-base text-[#3D3A34] mt-2 leading-relaxed">
              สัมผัสธรรมชาติ วิถีชีวิต และภูมิปัญญาท้องถิ่นริมคลองร้อยสาย ครบทั้ง 6 ตำบล จังหวัดสุราษฎร์ธานี ในมุมมองที่อบอุ่นและยั่งยืน
            </p>
          </div>
        </div>

        {/* Right: 3 Stacked Story Cards */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          {SIDE_STORIES.map((story) => (
            <Link
              key={story.id}
              to={story.to}
              className="flex items-start gap-4 p-3 rounded-2xl bg-[#FAF7F2]/70 hover:bg-white border border-[#DCE3DA]/80 hover:shadow-md transition-all duration-300 group"
            >
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden shrink-0 bg-[#EAECE8] border border-[#DCE3DA]">
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="min-w-0 py-0.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#6E8E77] block">
                  {story.category}
                </span>
                <h4 className="text-base sm:text-lg font-bold text-[#1F3B2C] leading-snug mt-1 group-hover:text-[#3A5F44]">
                  {story.title}
                </h4>
                <p className="text-sm text-[#4A463F] leading-relaxed mt-1 line-clamp-2">
                  {story.desc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TourPackageCarousel;
