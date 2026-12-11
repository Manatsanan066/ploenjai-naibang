import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import map1Img from '../assets/map1.png';
import { TAMBON_CONFIG, SPOTS_DATA } from '../data/tambonSpots.js';

function MasterplanSection() {
  const [hoveredId, setHoveredId] = useState(null);
  const [currentFilter, setCurrentFilter] = useState('ทั้งหมด');

  const handleFilterChange = (tambon) => {
    setCurrentFilter(tambon);
    setHoveredId(null);
  };

  return (
    <section
      className="py-12 px-6 max-w-[1400px] mx-auto"
      data-purpose="masterplan-section"
      id="masterplan"
    >
      <div>
        {/* Main 2-Column Layout: Left Controls + CTA (top-aligned with map) | Right Interactive 3D Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Side: Heading + Description + Filter Pills + "ดูเลย" CTA */}
          <div className="lg:col-span-4 space-y-5 text-center lg:text-left lg:pt-4">
            <div>
              <span className="text-[11px] font-bold tracking-[0.2em] text-[#6E8E77] uppercase block mb-1">
                INTERACTIVE COMMUNITY MAP
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#3A5F44]">
                แผนที่ชุมชนในบาง
              </h2>
              <p className="text-xs sm:text-sm text-[#8B7C6A] mt-1 leading-relaxed">
                36 จุดเช็กอิน 6 ตำบลริมคลองร้อยสาย ชี้เมาส์ที่หมุดตัวเลขเพื่อดูข้อมูลแต่ละพื้นที่
              </p>
            </div>

            {/* Filter Pills by Tambon */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-1.5 pt-1">
              {['ทั้งหมด', ...Object.keys(TAMBON_CONFIG)].map((t) => {
                const isActive = currentFilter === t;
                const dotColor = t === 'ทั้งหมด' ? '#3A5F44' : TAMBON_CONFIG[t].color;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => handleFilterChange(t)}
                    className={`px-3 py-1 rounded-full text-[11px] font-medium transition-all flex items-center gap-1.5 border cursor-pointer ${
                      isActive
                        ? 'bg-[#3A5F44] text-white border-[#3A5F44] shadow-sm'
                        : 'bg-white text-[#3A5F44] border-[#DCE3DA] hover:bg-[#E2E4D9]/50'
                    }`}
                  >
                    <span
                      className="w-2 h-2 rounded-full inline-block"
                      style={{ backgroundColor: isActive ? '#FFFFFF' : dotColor }}
                    />
                    <span>{t === 'ทั้งหมด' ? 'ทั้งหมด (36)' : `ต.${t}`}</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <Link
                to="/map"
                className="inline-flex items-center justify-center gap-2 bg-[#3A5F44] hover:bg-[#D9A58B] text-white px-7 py-3 rounded-full font-semibold text-xs shadow-md transition-all duration-200 transform hover:-translate-y-0.5 group"
              >
                <span>ดูเลย</span>
                <i className="fa-solid fa-arrow-right text-xs transition-transform group-hover:translate-x-1"></i>
              </Link>
              <span className="text-[11px] text-[#8B7C6A]">
                หรือชี้ตัวเลขบนแผนที่ด้านขวา
              </span>
            </div>
          </div>

          {/* Right Side: Interactive 3D Map (Info pops up directly on pin hover) */}
          <div className="lg:col-span-8">
            <div
              className="rounded-3xl p-2 sm:p-4 relative"
              style={{
                background: 'radial-gradient(ellipse at center, rgba(229,244,250,0.75) 0%, rgba(237,246,242,0.45) 55%, rgba(255,255,255,0) 78%)',
              }}
            >
              <div className="relative w-full max-w-[820px] mx-auto select-none">
                <img
                  src={map1Img}
                  alt="แผนที่ 36 จุดเช็กอิน เพลินใจ ในบาง"
                  className="w-full h-auto block pointer-events-none drop-shadow-[0_14px_28px_rgba(58,95,68,0.18)]"
                />

                {/* 36 Interactive Numbered Pins with Hover Tooltip */}
                <div className="absolute inset-0">
                  {SPOTS_DATA.map((spot) => {
                    const isHovered = hoveredId === spot.id;
                    const isFilteredMatch =
                      currentFilter !== 'ทั้งหมด' && spot.tambon === currentFilter;
                    const isDimmed =
                      currentFilter !== 'ทั้งหมด' && spot.tambon !== currentFilter;
                    const tambonInfo = TAMBON_CONFIG[spot.tambon];
                    const pinColor = tambonInfo.color;
                    const mapQuery = encodeURIComponent(`${spot.name} ตำบล${spot.tambon} สุราษฎร์ธานี`);

                    // Position tooltip smartly so it doesn't clip near edges
                    const verticalPos = spot.y < 36 ? 'top-full pt-2.5' : 'bottom-full pb-2.5';
                    const horizontalPos =
                      spot.x < 24
                        ? 'left-0'
                        : spot.x > 76
                        ? 'right-0'
                        : 'left-1/2 -translate-x-1/2';

                    return (
                      <div
                        key={spot.id}
                        style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                          isHovered ? 'z-50' : 'z-10'
                        }`}
                        onMouseEnter={() => setHoveredId(spot.id)}
                        onMouseLeave={() => setHoveredId((prev) => (prev === spot.id ? null : prev))}
                      >
                        <button
                          type="button"
                          onClick={() => setHoveredId(isHovered ? null : spot.id)}
                          style={{
                            backgroundColor: isHovered ? '#D9822B' : pinColor,
                          }}
                          aria-label={`${spot.id}. ${spot.name}`}
                          className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full text-white font-bold text-[10px] sm:text-[11px] flex items-center justify-center shadow-md border-2 border-white transition-all duration-200 cursor-pointer ${
                            isHovered
                              ? 'scale-125 ring-4 ring-amber-300/80'
                              : isFilteredMatch
                              ? 'scale-110 ring-2 ring-white/90 animate-pulse'
                              : 'hover:scale-125'
                          } ${isDimmed ? 'opacity-20 scale-90' : 'opacity-100'}`}
                        >
                          {spot.id}
                        </button>

                        {/* Hover Tooltip Card */}
                        {isHovered && (
                          <div
                            className={`absolute ${verticalPos} ${horizontalPos} w-64 sm:w-72 z-50 pointer-events-auto`}
                          >
                            <div className="bg-white/98 backdrop-blur-md rounded-2xl overflow-hidden border border-[#DCE3DA] shadow-2xl text-left">
                              {spot.image && (
                                <div className="relative h-28 w-full bg-[#EAECE8] overflow-hidden">
                                  <img
                                    src={spot.image}
                                    alt={spot.name}
                                    className="w-full h-full object-cover"
                                  />
                                  <span
                                    style={{ backgroundColor: pinColor }}
                                    className="absolute top-2 left-2 text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-full shadow-xs"
                                  >
                                    จุดที่ {spot.id} • ต.{spot.tambon}
                                  </span>
                                </div>
                              )}
                              <div className="p-3.5">
                                <h4 className="text-sm font-bold text-[#3A5F44] leading-snug">
                                  {spot.id}. {spot.name}
                                </h4>
                                <p className="text-[11px] text-[#8B7C6A] leading-relaxed mt-1 line-clamp-3">
                                  {spot.desc}
                                </p>
                                <div className="flex flex-wrap items-center gap-1.5 mt-2.5 pt-2 border-t border-[#E2E4D9]/70">
                                  <a
                                    href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 py-1 px-2.5 bg-[#3A5F44] hover:bg-[#2D4732] text-white text-[10px] font-medium rounded-full transition"
                                  >
                                    <i className="fa-solid fa-location-arrow"></i>
                                    <span>แผนที่</span>
                                  </a>
                                  <a
                                    href={tambonInfo.playlist}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 py-1 px-2.5 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-[10px] font-medium rounded-full transition"
                                  >
                                    <i className="fa-brands fa-youtube"></i>
                                    <span>สารคดี</span>
                                  </a>
                                  <Link
                                    to={`/tambon/${tambonInfo.id}`}
                                    className="inline-flex items-center gap-1 py-1 px-2.5 bg-[#F4F6F3] hover:bg-[#E2E4D9] text-[#3A5F44] border border-[#DCE3DA] text-[10px] font-medium rounded-full transition"
                                  >
                                    <i className="fa-solid fa-map"></i>
                                    <span>ต.{spot.tambon}</span>
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MasterplanSection;
