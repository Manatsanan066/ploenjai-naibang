import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import map1Img from '../assets/map1.png';
import { TAMBON_CONFIG } from '../data/tambonSpots.js';
import { fetchPlaces, loadPlacesSync } from '../services/dataStore.js';

function MapView() {
  const [spots, setSpots] = useState(() => loadPlacesSync());
  const [currentFilter, setCurrentFilter] = useState('ทั้งหมด');
  const [selectedId, setSelectedId] = useState(1);

  useEffect(() => {
    const sync = () => setSpots(loadPlacesSync());
    fetchPlaces().then(setSpots);
    window.addEventListener('ploenjai:data-updated', sync);
    return () => window.removeEventListener('ploenjai:data-updated', sync);
  }, []);

  // Zoom & Pan state
  const [scale, setScale] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const mapViewportRef = useRef(null);

  const selectedSpot = spots.find((s) => s.id === selectedId) || spots[0];
  const selectedTambon = TAMBON_CONFIG[selectedSpot.tambon] || TAMBON_CONFIG['บางใบไม้'];

  const filteredSpots =
    currentFilter === 'ทั้งหมด'
      ? spots
      : spots.filter((s) => s.tambon === currentFilter);

  const handleZoom = (delta) => {
    setScale((prev) => {
      const next = Math.min(Math.max(prev + delta, 1), 2.8);
      if (next === 1) setPan({ x: 0, y: 0 });
      return Number(next.toFixed(2));
    });
  };

  const handleReset = () => {
    setScale(1);
    setPan({ x: 0, y: 0 });
  };

  const handleMouseDown = (e) => {
    if (e.target.closest('button')) return;
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStartRef.current.x,
      y: e.clientY - dragStartRef.current.y,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleSelectSpot = (id, scrollToMap = false) => {
    setSelectedId(id);
    if (scrollToMap && mapViewportRef.current) {
      mapViewportRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleFilterChange = (tambon) => {
    setCurrentFilter(tambon);
    if (tambon !== 'ทั้งหมด') {
      const first = spots.find((s) => s.tambon === tambon);
      if (first) setSelectedId(first.id);
    }
  };

  const mapQuery = encodeURIComponent(`${selectedSpot.name} ตำบล${selectedSpot.tambon} สุราษฎร์ธานี`);
  const cardImgUrl =
    selectedSpot.image ||
    `https://placehold.co/600x360/E8EFE6/2D5A27?text=${encodeURIComponent(`จุดที่ ${selectedSpot.id} • ต.${selectedSpot.tambon}`)}`;

  return (
    <section
      className="py-16 px-4 sm:px-6 max-w-7xl mx-auto"
      data-purpose="masterplan-section"
      id="masterplan"
    >
      {/* Outer Frame matching site aesthetic */}
      <div className="bg-[#FAF7F2] rounded-3xl border border-[#DCE3DA] shadow-[0_20px_50px_rgba(58,95,68,0.08)] p-4 sm:p-7 overflow-hidden">
        {/* Top Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E2E4D9]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border-2 border-[#3A5F44] bg-white flex items-center justify-center text-[#3A5F44]">
              <i className="fa-solid fa-compass text-base"></i>
            </div>
            <div>
              <span className="inline-block text-[10px] font-bold tracking-[0.2em] uppercase text-[#6E8E77]">
                INTERACTIVE MAP • ชุมชนในบางแห่งคลองร้อยสาย
              </span>
              <h2 className="text-lg sm:text-2xl font-serif font-bold text-[#3A5F44] leading-tight">
                36 จุดเช็กอิน เพลินใจ ในบาง
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-md bg-[#3A5F44] text-white text-[10px] font-bold tracking-widest uppercase">
              SRU
            </span>
            <span className="text-xs font-semibold text-[#8B7C6A] tracking-wider uppercase">
              NAI BANG • 6 TAMBONS
            </span>
          </div>
        </div>

        {/* Subtitle & Filter Pills */}
        <div className="mt-5 mb-6 text-center">
          <p className="text-xs sm:text-sm text-[#8B7C6A] mb-4">
            คลิกที่หมุดตัวเลขบนแผนที่ หรือเลือกรายชื่อสถานที่ด้านล่างเพื่อดูข้อมูล เส้นทางนำทาง และสารคดีชุมชน
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {['ทั้งหมด', ...Object.keys(TAMBON_CONFIG)].map((t) => {
              const isActive = currentFilter === t;
              const dotColor = t === 'ทั้งหมด' ? '#3A5F44' : TAMBON_CONFIG[t].color;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => handleFilterChange(t)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 border cursor-pointer ${
                    isActive
                      ? 'bg-[#3A5F44] text-white border-[#3A5F44] shadow-sm'
                      : 'bg-white text-[#3A5F44] border-[#DCE3DA] hover:bg-[#E2E4D9]/50'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full inline-block"
                    style={{ backgroundColor: isActive ? '#FFFFFF' : dotColor }}
                  />
                  <span>{t === 'ทั้งหมด' ? 'ทุกตำบล (36)' : `ต.${t}`}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Grid: Map (8 cols) + Spot Detail Card (4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-8">
          {/* Left: Interactive Zoom & Pan Map */}
          <div className="lg:col-span-8 bg-gradient-to-b from-[#E5F4FA] via-[#EDF6F2] to-[#D9EDE4] rounded-3xl border-2 border-[#A9C7B6]/70 shadow-inner relative overflow-hidden">
            {/* Zoom Controls */}
            <div className="absolute top-3.5 right-3.5 z-30 flex flex-col gap-1 bg-white/95 backdrop-blur-sm p-1.5 rounded-2xl shadow-md border border-[#DCE3DA]">
              <button
                type="button"
                onClick={() => handleZoom(0.3)}
                title="ซูมเข้า"
                className="w-8 h-8 rounded-xl hover:bg-[#E2E4D9]/60 flex items-center justify-center font-bold text-base text-[#3A5F44] transition cursor-pointer"
              >
                +
              </button>
              <button
                type="button"
                onClick={() => handleZoom(-0.3)}
                title="ซูมออก"
                className="w-8 h-8 rounded-xl hover:bg-[#E2E4D9]/60 flex items-center justify-center font-bold text-base text-[#3A5F44] transition cursor-pointer"
              >
                −
              </button>
              <div className="h-[1px] bg-[#E2E4D9] mx-1" />
              <button
                type="button"
                onClick={handleReset}
                title="รีเซ็ตขนาด"
                className="w-8 h-8 rounded-xl hover:bg-[#E2E4D9]/60 flex items-center justify-center text-[10px] font-bold text-[#3A5F44] transition cursor-pointer"
              >
                100%
              </button>
            </div>

            {/* Bottom-Left Usage Tip */}
            <div className="absolute bottom-3 left-3.5 z-20 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[11px] text-[#8B7C6A] pointer-events-none shadow-sm border border-[#DCE3DA]/60">
              🖱️ ลากเพื่อเลื่อนดูแผนที่ • กด +/- เพื่อขยาย • ซูม {Math.round(scale * 100)}%
            </div>

            {/* Map Viewport */}
            <div
              ref={mapViewportRef}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              className={`w-full h-[430px] sm:h-[520px] md:h-[580px] relative overflow-hidden flex items-center justify-center select-none ${
                isDragging ? 'cursor-grabbing' : 'cursor-grab'
              }`}
            >
              <div
                style={{
                  transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})`,
                  transformOrigin: 'center center',
                }}
                className={`relative w-full max-w-[820px] ${
                  isDragging ? '' : 'transition-transform duration-200 ease-out'
                }`}
              >
                {/* 3D Map Background Image */}
                <img
                  src={map1Img}
                  alt="แผนที่ 36 จุดเช็กอิน เพลินใจ ในบาง"
                  className="w-full h-auto block pointer-events-none drop-shadow-[0_14px_28px_rgba(58,95,68,0.18)]"
                />

                {/* 36 Interactive Numbered Pins */}
                <div className="absolute inset-0">
                  {spots.map((spot) => {
                    const isSelected = spot.id === selectedId;
                    const isDimmed =
                      currentFilter !== 'ทั้งหมด' && spot.tambon !== currentFilter;
                    const pinColor = TAMBON_CONFIG[spot.tambon].color;

                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => handleSelectSpot(spot.id, false)}
                        style={{
                          left: `${spot.x}%`,
                          top: `${spot.y}%`,
                          backgroundColor: isSelected ? '#D9822B' : pinColor,
                        }}
                        title={`${spot.id}. ${spot.name}`}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 md:w-7 md:h-7 rounded-full text-white font-bold text-[11px] flex items-center justify-center shadow-md border-2 border-white transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? 'scale-125 z-30 ring-4 ring-amber-300/80 animate-pulse'
                            : 'hover:scale-125 z-10'
                        } ${isDimmed ? 'opacity-25 scale-90' : 'opacity-100'}`}
                      >
                        {spot.id}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Spot Detail Card (4 cols) */}
          <div className="lg:col-span-4 bg-white rounded-3xl p-5 border border-[#DCE3DA] shadow-md sticky top-24">
            <div className="relative aspect-video rounded-2xl overflow-hidden mb-4 bg-[#EAECE8] border border-[#DCE3DA]">
              <img
                key={selectedSpot.id}
                src={cardImgUrl}
                alt={selectedSpot.name}
                className="w-full h-full object-cover"
              />
              <span
                style={{ backgroundColor: selectedTambon.color }}
                className="absolute top-3 left-3 z-10 text-white text-[11px] font-semibold px-3 py-1 rounded-full shadow"
              >
                จุดที่ {selectedSpot.id} • ต.{selectedSpot.tambon}
              </span>
            </div>

            <h3 className="text-lg font-bold text-[#3A5F44] leading-snug mb-2">
              {selectedSpot.id}. {selectedSpot.name}
            </h3>
            <p className="text-xs sm:text-sm text-[#8B7C6A] leading-relaxed mb-5">
              {selectedSpot.desc}
            </p>

            <div className="space-y-2.5">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 bg-[#3A5F44] hover:bg-[#2D4732] text-white text-xs sm:text-sm font-medium rounded-xl transition flex items-center justify-center gap-2 shadow-sm"
              >
                <i className="fa-solid fa-location-arrow"></i>
                <span>เปิดเส้นทางนำทาง (Google Maps)</span>
              </a>

              <a
                href={selectedTambon.playlist}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs sm:text-sm font-medium rounded-xl transition flex items-center justify-center gap-2"
              >
                <i className="fa-brands fa-youtube text-base"></i>
                <span>ชมสารคดีตำบล{selectedSpot.tambon} (YouTube)</span>
              </a>

              <Link
                to={`/tambon/${selectedTambon.id}`}
                className="w-full py-2.5 px-4 bg-[#F4F6F3] hover:bg-[#E2E4D9] text-[#3A5F44] border border-[#DCE3DA] text-xs sm:text-sm font-medium rounded-xl transition flex items-center justify-center gap-2"
              >
                <i className="fa-solid fa-map"></i>
                <span>ดูแผ่นผังข้อมูลตำบล{selectedSpot.tambon}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom: Directory of 36 Check-in Spots */}
        <div className="bg-white rounded-3xl p-5 sm:p-7 border border-[#DCE3DA] shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-5 border-b border-[#E2E4D9]">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-[#3A5F44]">
                ทำเนียบ 36 จุดเช็กอิน เพลินใจ ในบาง
              </h3>
              <p className="text-xs text-[#8B7C6A]">
                คลิกที่ชื่อสถานที่เพื่อดูตำแหน่งบนแผนที่และรายละเอียด
              </p>
            </div>
            <span className="text-xs font-semibold text-[#D9822B]">
              {currentFilter === 'ทั้งหมด'
                ? 'แสดงทั้งหมด 36 แห่ง'
                : `ตำบล${currentFilter} (${filteredSpots.length} แห่ง)`}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5">
            {filteredSpots.map((spot) => {
              const isSelected = spot.id === selectedId;
              const badgeColor = TAMBON_CONFIG[spot.tambon].color;

              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => handleSelectSpot(spot.id, true)}
                  className={`text-left p-2.5 rounded-xl border transition-all flex items-center gap-2.5 cursor-pointer ${
                    isSelected
                      ? 'bg-amber-50 border-[#D9822B] shadow-sm ring-1 ring-[#D9822B]'
                      : 'bg-[#FAF7F2] border-[#DCE3DA] hover:bg-white hover:border-[#3A5F44]'
                  }`}
                >
                  <span
                    style={{ backgroundColor: isSelected ? '#D9822B' : badgeColor }}
                    className="w-6 h-6 rounded-full text-white text-xs font-bold flex items-center justify-center shrink-0"
                  >
                    {spot.id}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold text-[#3A5F44] truncate">
                      {spot.name}
                    </div>
                    <div className="text-[10px] text-[#8B7C6A]">
                      ต.{spot.tambon}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Footer Caption Bar */}
        <div className="mt-4 pt-3 border-t border-[#E2E4D9] flex items-center justify-between text-[11px] text-[#8B7C6A] px-2">
          <span>Masterplan • 36 จุดเช็กอิน 6 ตำบล</span>
          <span>Concept • คลองร้อยสาย สุราษฎร์ธานี</span>
        </div>
      </div>
    </section>
  );
}

export default MapView;
