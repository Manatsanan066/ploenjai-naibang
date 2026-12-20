import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import map1Img from '../assets/map1.png';
import { TAMBON_CONFIG } from '../data/tambonSpots.js';
import { fetchPlaces, loadPlacesSync } from '../services/dataStore.js';

function MapView() {
  const [spots, setSpots] = useState(() => loadPlacesSync());
  const [currentFilter, setCurrentFilter] = useState('ทั้งหมด');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState(1);
  const [showCard, setShowCard] = useState(true);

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

  const filteredSpots = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return spots.filter((s) => {
      const matchTambon = currentFilter === 'ทั้งหมด' || s.tambon === currentFilter;
      const matchQ =
        !q ||
        s.name.toLowerCase().includes(q) ||
        (s.desc || '').toLowerCase().includes(q) ||
        String(s.id).includes(q);
      return matchTambon && matchQ;
    });
  }, [spots, currentFilter, searchQuery]);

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
    if (e.target.closest('button') || e.target.closest('a')) return;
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
    setShowCard(true);
    if (scrollToMap && mapViewportRef.current) {
      mapViewportRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleFilterChange = (tambon) => {
    setCurrentFilter(tambon);
    if (tambon !== 'ทั้งหมด') {
      const first = spots.find((s) => s.tambon === tambon);
      if (first) {
        setSelectedId(first.id);
        setShowCard(true);
      }
    }
  };

  const mapQuery = encodeURIComponent(`${selectedSpot.name} ตำบล${selectedSpot.tambon} สุราษฎร์ธานี`);
  const cardImgUrl =
    selectedSpot.image ||
    `https://placehold.co/600x360/E8EFE6/2D5A27?text=${encodeURIComponent(`จุดที่ ${selectedSpot.id} • ต.${selectedSpot.tambon}`)}`;

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* ── 1. CENTERED HERO HEADER + FLOATING PILL FILTER BAR ── */}
      <section className="relative pt-12 sm:pt-16 pb-6 px-4 sm:px-6 text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-200/80 text-[11px] font-semibold text-slate-600 mb-5">
          <span className="w-2 h-2 rounded-full bg-[#D9A58B]" />
          <span>Interactive Map • ชุมชนในบาง</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#223528] tracking-tight leading-[1.15]">
          สำรวจ 36 จุดเช็กอิน
          <span className="block mt-1">
            วิถีคลองร้อยสาย{' '}
            <span className="inline-block align-middle mx-1 px-3 py-0.5 rounded-full bg-[#F4F6F1] border border-[#DCE3DA] text-sm sm:text-base font-sans font-semibold text-[#3A5F44]">
              6 ตำบล
            </span>{' '}
            สุราษฎร์ธานี
          </span>
        </h1>

        <p className="mt-4 text-xs sm:text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
          คลิกที่หมุดตัวเลขบนแผนที่เพื่อดูข้อมูลสถานที่ เส้นทางนำทาง Google Maps และสารคดีชุมชน
        </p>

        {/* Floating Pill Search / Filter Bar matching reference */}
        <div className="mt-7 max-w-2xl mx-auto bg-white rounded-full border border-slate-200 shadow-[0_12px_36px_rgba(15,23,42,0.08)] p-1.5 pl-5 flex flex-wrap sm:flex-nowrap items-center gap-2">
          <div className="flex-1 min-w-[140px] text-left">
            <span className="block text-[10px] font-semibold text-slate-400 leading-none mb-0.5">
              ตำบล
            </span>
            <select
              value={currentFilter}
              onChange={(e) => handleFilterChange(e.target.value)}
              className="w-full text-xs sm:text-sm font-semibold text-slate-800 bg-transparent focus:outline-none cursor-pointer"
            >
              <option value="ทั้งหมด">ทุกตำบล ({spots.length})</option>
              {Object.keys(TAMBON_CONFIG).map((t) => (
                <option key={t} value={t}>
                  ต.{t}
                </option>
              ))}
            </select>
          </div>

          <div className="hidden sm:block w-px h-7 bg-slate-200" />

          <div className="flex-[1.3] min-w-[150px] text-left">
            <span className="block text-[10px] font-semibold text-slate-400 leading-none mb-0.5">
              ค้นหาสถานที่
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="พิมพ์ชื่อสถานที่หรือเลขหมุด..."
              className="w-full text-xs sm:text-sm font-medium text-slate-800 placeholder:text-slate-400 bg-transparent focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => {
              if (filteredSpots.length > 0) {
                handleSelectSpot(filteredSpots[0].id, true);
              }
            }}
            aria-label="ค้นหาบนแผนที่"
            className="w-10 h-10 rounded-full bg-[#223528] hover:bg-[#3A5F44] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <i className="fa-solid fa-magnifying-glass text-xs" />
          </button>
        </div>
      </section>

      {/* ── 2. FULL-WIDTH CLEAN MAP STAGE WITH FLOATING WHITE SPOT CARD ── */}
      <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 pb-8">
        <div className="relative rounded-3xl overflow-hidden border border-slate-200/80 bg-gradient-to-b from-[#F4F8F9] via-[#F7FAF8] to-white shadow-sm">
          {/* Top/Bottom soft white mist */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-12 z-10"
            style={{ background: 'linear-gradient(to bottom, rgba(255,255,255,0.85), transparent)' }}
          />

          {/* Zoom Controls */}
          <div className="absolute top-4 right-4 z-30 flex flex-col gap-1 bg-white/95 backdrop-blur-sm p-1.5 rounded-2xl shadow-md border border-slate-200">
            <button
              type="button"
              onClick={() => handleZoom(0.3)}
              title="ซูมเข้า"
              className="w-8 h-8 rounded-xl hover:bg-slate-100 flex items-center justify-center font-bold text-base text-slate-700 transition cursor-pointer"
            >
              +
            </button>
            <button
              type="button"
              onClick={() => handleZoom(-0.3)}
              title="ซูมออก"
              className="w-8 h-8 rounded-xl hover:bg-slate-100 flex items-center justify-center font-bold text-base text-slate-700 transition cursor-pointer"
            >
              −
            </button>
            <div className="h-[1px] bg-slate-200 mx-1" />
            <button
              type="button"
              onClick={handleReset}
              title="รีเซ็ตขนาด"
              className="w-8 h-8 rounded-xl hover:bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-700 transition cursor-pointer"
            >
              100%
            </button>
          </div>

          {/* Map Viewport */}
          <div
            ref={mapViewportRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            className={`w-full h-[420px] sm:h-[520px] lg:h-[580px] relative overflow-hidden flex items-center justify-center select-none ${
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
              <img
                src={map1Img}
                alt="แผนที่ 36 จุดเช็กอิน เพลินใจ ในบาง"
                className="w-full h-auto block pointer-events-none drop-shadow-[0_14px_28px_rgba(34,53,40,0.14)]"
              />

              {/* Numbered Pins */}
              <div className="absolute inset-0">
                {spots.map((spot) => {
                  const isSelected = spot.id === selectedId;
                  const matchesSearch = filteredSpots.some((f) => f.id === spot.id);
                  const isDimmed = !matchesSearch;
                  const pinColor = (TAMBON_CONFIG[spot.tambon] || TAMBON_CONFIG['บางใบไม้']).color;

                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => handleSelectSpot(spot.id, false)}
                      style={{
                        left: `${spot.x}%`,
                        top: `${spot.y}%`,
                        backgroundColor: isSelected ? '#223528' : pinColor,
                      }}
                      title={`${spot.id}. ${spot.name}`}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 md:w-7 md:h-7 rounded-full text-white font-bold text-[11px] flex items-center justify-center shadow-md border-2 border-white transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? 'scale-125 z-30 ring-4 ring-[#D9A58B]/80'
                          : 'hover:scale-125 z-10'
                      } ${isDimmed ? 'opacity-25 scale-90' : 'opacity-100'}`}
                    >
                      {spot.id}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Floating White Detail Card on Map (Desktop overlay, clean like Brickwise card) */}
            {showCard && (
              <div className="hidden lg:block absolute left-6 bottom-6 z-30 w-[300px] bg-white rounded-2xl p-3.5 shadow-[0_18px_45px_rgba(15,23,42,0.14)] border border-slate-100">
                <div className="relative aspect-[16/10] rounded-xl overflow-hidden mb-3 bg-slate-100">
                  <img
                    key={selectedSpot.id}
                    src={cardImgUrl}
                    alt={selectedSpot.name}
                    className="w-full h-full object-cover"
                  />
                  <span
                    style={{ backgroundColor: selectedTambon.color }}
                    className="absolute top-2.5 right-2.5 text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-full shadow"
                  >
                    ต.{selectedSpot.tambon}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowCard(false)}
                    aria-label="ซ่อนการ์ด"
                    className="absolute top-2.5 left-2.5 w-6 h-6 rounded-full bg-white/90 text-slate-600 hover:text-slate-900 flex items-center justify-center text-[10px] cursor-pointer"
                  >
                    <i className="fa-solid fa-xmark" />
                  </button>
                </div>

                <div className="px-0.5">
                  <div className="text-[11px] font-semibold text-[#D9A58B]">
                    จุดเช็กอิน #{selectedSpot.id}
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 leading-snug mt-0.5">
                    {selectedSpot.name}
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                    {selectedSpot.desc}
                  </p>

                  <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <a
                        href={selectedTambon.playlist}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="ชมสารคดี YouTube"
                        className="w-7 h-7 rounded-full bg-rose-50 text-rose-600 hover:bg-rose-100 flex items-center justify-center text-xs transition-colors"
                      >
                        <i className="fa-brands fa-youtube" />
                      </a>
                      <Link
                        to={`/tambon/${selectedTambon.id}`}
                        title={`ดูข้อมูลตำบล${selectedSpot.tambon}`}
                        className="w-7 h-7 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 flex items-center justify-center text-[11px] transition-colors"
                      >
                        <i className="fa-solid fa-map" />
                      </Link>
                    </div>

                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-1.5 rounded-full bg-[#223528] hover:bg-[#3A5F44] text-white text-[11px] font-semibold transition-colors"
                    >
                      นำทาง →
                    </a>
                  </div>
                </div>
              </div>
            )}

            {/* Usage Tip */}
            <div className="absolute bottom-3 right-4 z-20 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[11px] text-slate-500 pointer-events-none border border-slate-200/70">
              ลากเพื่อเลื่อน • กด +/- เพื่อซูม ({Math.round(scale * 100)}%)
            </div>
          </div>
        </div>

        {/* Mobile Spot Detail Card (below map on smaller screens) */}
        <div className="lg:hidden mt-4 bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
          <div className="flex items-start gap-3.5">
            <img
              src={cardImgUrl}
              alt={selectedSpot.name}
              className="w-20 h-20 rounded-xl object-cover shrink-0 bg-slate-100"
            />
            <div className="min-w-0 flex-1">
              <span
                style={{ backgroundColor: selectedTambon.color }}
                className="inline-block text-white text-[10px] font-semibold px-2 py-0.5 rounded-full mb-1"
              >
                จุดที่ {selectedSpot.id} • ต.{selectedSpot.tambon}
              </span>
              <h3 className="text-sm font-bold text-slate-900">{selectedSpot.name}</h3>
              <p className="text-xs text-slate-500 mt-1 line-clamp-2">{selectedSpot.desc}</p>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap gap-2">
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2 px-3 rounded-xl bg-[#223528] text-white text-xs font-semibold text-center"
            >
              Google Maps
            </a>
            <Link
              to={`/tambon/${selectedTambon.id}`}
              className="py-2 px-3 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold"
            >
              ดูตำบล{selectedSpot.tambon}
            </Link>
          </div>
        </div>
      </section>

      {/* ── 3. CLEAN 4-METRIC STRIP (matching Brickwise stats row) ── */}
      <section className="border-y border-slate-100 bg-white">
        <div className="max-w-5xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-3">
            <span className="text-2xl sm:text-3xl font-bold text-[#223528]">6</span>
            <span className="text-[11px] uppercase tracking-wider text-slate-400 leading-tight">
              ตำบล
              <br />
              ริมคลองร้อยสาย
            </span>
          </div>
          <div className="flex items-center justify-center md:justify-start gap-3">
            <span className="text-2xl sm:text-3xl font-bold text-[#223528]">{spots.length}</span>
            <span className="text-[11px] uppercase tracking-wider text-slate-400 leading-tight">
              จุดเช็กอิน
              <br />
              แหล่งเรียนรู้
            </span>
          </div>
          <div className="flex items-center justify-center md:justify-start gap-3">
            <span className="text-2xl sm:text-3xl font-bold text-[#223528]">36</span>
            <span className="text-[11px] uppercase tracking-wider text-slate-400 leading-tight">
              ตอน
              <br />
              สารคดีชุมชน
            </span>
          </div>
          <div className="flex items-center justify-center md:justify-start gap-3">
            <span className="text-2xl sm:text-3xl font-bold text-[#223528]">10</span>
            <span className="text-[11px] uppercase tracking-wider text-slate-400 leading-tight">
              ผลิตภัณฑ์
              <br />
              ของฝากในบาง
            </span>
          </div>
        </div>
      </section>

      {/* ── 4. LOWER EDITORIAL SPLIT + FULL 36-SPOT DIRECTORY ── */}
      <section className="max-w-6xl mx-auto px-6 py-14 sm:py-16 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold text-[#D9A58B]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D9A58B]" />
              <span>เหตุผลที่ต้องมาเยือน</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#223528] leading-snug">
              เปิดประสบการณ์ท่องเที่ยวเชิงนิเวศครบ 6 ตำบล
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              เลือกจุดเช็กอินจากทำเนียบด้านล่างเพื่อปักหมุดบนแผนที่ ดูเส้นทางนำทาง และรับชมสารคดีเรื่องเล่าจากชุมชน
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#223528] hover:bg-[#3A5F44] text-white text-xs font-semibold transition-colors"
            >
              <span>ชมของฝากในบาง</span>
              <i className="fa-solid fa-chevron-right text-[10px]" />
            </Link>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-slate-50 border border-slate-100 p-5 space-y-2">
              <div className="w-9 h-9 rounded-xl bg-[#223528] text-white flex items-center justify-center text-xs">
                <i className="fa-solid fa-route" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">นำทางแม่นยำด้วย Google Maps</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                กดปุ่มนำทางจากการ์ดสถานที่เพื่อเปิดพิกัดจริงสู่ชุมชนและปราชญ์ชาวบ้าน
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 border border-slate-100 p-5 space-y-2">
              <div className="w-9 h-9 rounded-xl bg-[#D9A58B] text-white flex items-center justify-center text-xs">
                <i className="fa-brands fa-youtube" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">ครบ 36 ตอนสารคดีชุมชน</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                รับชมเรื่องเล่าประวัติศาสตร์และภูมิปัญญาประจำแต่ละตำบลได้ทันที
              </p>
            </div>
          </div>
        </div>

        {/* Clickable Directory of Spots */}
        <div className="pt-8 border-t border-slate-100">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <h3 className="text-lg font-bold text-[#223528]">
              ทำเนียบ {filteredSpots.length} จุดเช็กอิน
            </h3>
            <span className="text-xs text-slate-400">คลิกเพื่อเลื่อนไปดูหมุดบนแผนที่</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5">
            {filteredSpots.map((spot) => {
              const isSelected = spot.id === selectedId;
              const badgeColor = (TAMBON_CONFIG[spot.tambon] || TAMBON_CONFIG['บางใบไม้']).color;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => handleSelectSpot(spot.id, true)}
                  className={`text-left p-2.5 rounded-xl border transition-all flex items-center gap-2.5 cursor-pointer ${
                    isSelected
                      ? 'bg-[#F4F6F1] border-[#3A5F44] ring-1 ring-[#3A5F44]'
                      : 'bg-white border-slate-200/80 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <span
                    style={{ backgroundColor: isSelected ? '#223528' : badgeColor }}
                    className="w-6 h-6 rounded-full text-white text-xs font-bold flex items-center justify-center shrink-0"
                  >
                    {spot.id}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold text-slate-800 truncate">{spot.name}</div>
                    <div className="text-[10px] text-slate-400">ต.{spot.tambon}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

export default MapView;
