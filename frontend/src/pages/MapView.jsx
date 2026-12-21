import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { TAMBON_CONFIG } from '../data/tambonSpots.js';
import { fetchPlaces, loadPlacesSync } from '../services/dataStore.js';

const OSM_RASTER_STYLE = {
  version: 8,
  sources: {
    osm: {
      type: 'raster',
      tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
      tileSize: 256,
      attribution: '© OpenStreetMap contributors',
    },
  },
  layers: [
    {
      id: 'osm-tiles',
      type: 'raster',
      source: 'osm',
      paint: {
        'raster-saturation': -0.25,
        'raster-brightness-min': 0.05,
        'raster-contrast': -0.05,
      },
    },
  ],
};

const CARTO_CLEAN_STYLE = {
  version: 8,
  sources: {
    carto: {
      type: 'raster',
      tiles: ['https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png'],
      tileSize: 256,
      attribution: '© CARTO © OpenStreetMap',
    },
  },
  layers: [
    {
      id: 'carto-tiles',
      type: 'raster',
      source: 'carto',
    },
  ],
};

const MAP_STYLES = {
  roads: OSM_RASTER_STYLE,
  clean: CARTO_CLEAN_STYLE,
};

// พิกัดศูนย์กลางจริงของทั้ง 6 ตำบล ใน อ.เมืองสุราษฎร์ธานี
const TAMBON_REAL_CENTERS = {
  บางใบไม้: [99.308, 9.152],
  บางไทร: [99.316, 9.166],
  บางโพธิ์: [99.293, 9.169],
  บางชนะ: [99.289, 9.146],
  คลองน้อย: [99.276, 9.126],
  คลองฉนาก: [99.342, 9.182],
};

// แปลงพิกัดจริง [lng, lat] ในพื้นที่ 6 ตำบล จ.สุราษฎร์ธานี
function getSpotLngLat(spot) {
  if (typeof spot.lng === 'number' && typeof spot.lat === 'number') {
    return [spot.lng, spot.lat];
  }
  const base = TAMBON_REAL_CENTERS[spot.tambon] || [99.308, 9.152];
  const offsetLng = ((Number(spot.x || 50) - 50) / 100) * 0.016;
  const offsetLat = ((50 - Number(spot.y || 50)) / 100) * 0.014;
  return [Number((base[0] + offsetLng).toFixed(5)), Number((base[1] + offsetLat).toFixed(5))];
}

function getSpotThumb(spot) {
  if (spot.image) return spot.image;
  if (Array.isArray(spot.images) && spot.images.length > 0) return spot.images[0];
  return '/images/spots/bangbaimai-umong_jak-1.jpg';
}

function MapView() {
  const [spots, setSpots] = useState(() => loadPlacesSync());
  const [currentFilter, setCurrentFilter] = useState('ทั้งหมด');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [is3D, setIs3D] = useState(true);
  const [mapMode, setMapMode] = useState('roads'); // 'roads' (เห็นเส้นทางชัดเจน) | 'clean'

  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef([]);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const sync = () => setSpots(loadPlacesSync());
    fetchPlaces().then(setSpots);
    window.addEventListener('ploenjai:data-updated', sync);
    return () => window.removeEventListener('ploenjai:data-updated', sync);
  }, []);

  // ปิด custom dropdown เมื่อคลิกด้านนอก
  useEffect(() => {
    const onDocClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const selectedSpot = spots.find((s) => s.id === selectedId) || null;
  const selectedTambon = selectedSpot
    ? TAMBON_CONFIG[selectedSpot.tambon] || TAMBON_CONFIG['บางใบไม้']
    : null;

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

  // สร้างแผนที่จริง 3 มิติ (แสดงเส้นทางถนน-ลำน้ำชัดเจน)
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return undefined;

    const map = new maplibregl.Map({
      container: mapContainerRef.current,
      style: MAP_STYLES.roads,
      center: [99.308, 9.152],
      zoom: 12.2,
      pitch: 42,
      bearing: -8,
      antialias: true,
    });

    map.scrollZoom.disable();
    map.on('click', () => {
      setSelectedId(null);
    });
    mapRef.current = map;

    return () => {
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // สลับสไตล์แผนที่ (เส้นทางชัดเจน / โทนคลีน)
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    map.setStyle(MAP_STYLES[mapMode]);
  }, [mapMode]);

  // อัปเดตมุมมอง 3D / 2D
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    map.easeTo({
      pitch: is3D ? 46 : 0,
      bearing: is3D ? -10 : 0,
      duration: 600,
    });
  }, [is3D]);

  // อัปเดตหมุดรูปภาพวงกลมบนแผนที่จริง
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    spots.forEach((spot) => {
      const isSelected = spot.id === selectedId;
      const isMatch = filteredSpots.some((f) => f.id === spot.id);
      const thumb = getSpotThumb(spot);

      const el = document.createElement('button');
      el.type = 'button';
      el.title = `${spot.id}. ${spot.name}`;
      el.style.cssText = `
        width: ${isSelected ? '44px' : '34px'};
        height: ${isSelected ? '44px' : '34px'};
        border-radius: 9999px;
        border: ${isSelected ? '3px solid #1E2922' : '2.5px solid #FFFFFF'};
        box-shadow: 0 6px 16px rgba(15, 23, 42, 0.24);
        overflow: hidden;
        cursor: pointer;
        background: #F1F5F9;
        opacity: ${isMatch ? '1' : '0.25'};
        transform: scale(${isSelected ? '1.12' : '1'});
        transition: transform 0.2s ease, opacity 0.2s ease;
        position: relative;
        padding: 0;
      `;

      const img = document.createElement('img');
      img.src = thumb;
      img.alt = spot.name;
      img.style.cssText = 'width: 100%; height: 100%; object-fit: cover; display: block;';
      el.appendChild(img);

      el.addEventListener('click', (e) => {
        e.stopPropagation();
        setSelectedId(spot.id);
        map.flyTo({
          center: getSpotLngLat(spot),
          zoom: Math.max(map.getZoom(), 13.4),
          pitch: is3D ? 48 : 0,
          duration: 700,
        });
      });

      const marker = new maplibregl.Marker({ element: el, anchor: 'center' })
        .setLngLat(getSpotLngLat(spot))
        .addTo(map);

      if (isSelected) {
        el.style.zIndex = '30';
      }

      markersRef.current.push(marker);
    });
  }, [spots, filteredSpots, selectedId, is3D]);

  const handleFilterChange = (tambon) => {
    setCurrentFilter(tambon);
    setDropdownOpen(false);
    if (tambon !== 'ทั้งหมด') {
      const first = spots.find((s) => s.tambon === tambon);
      if (first) {
        mapRef.current?.flyTo({
          center: getSpotLngLat(first),
          zoom: 13.3,
          duration: 700,
        });
      }
    } else {
      mapRef.current?.flyTo({
        center: [99.312, 9.149],
        zoom: 12.6,
        duration: 700,
      });
    }
  };

  const handleSearchJump = () => {
    if (filteredSpots.length > 0) {
      const target = filteredSpots[0];
      setSelectedId(target.id);
      mapRef.current?.flyTo({
        center: getSpotLngLat(target),
        zoom: 13.8,
        duration: 700,
      });
    }
  };

  const mapQuery = selectedSpot
    ? encodeURIComponent(`${selectedSpot.name} ตำบล${selectedSpot.tambon} สุราษฎร์ธานี`)
    : '';
  const cardImgUrl = selectedSpot ? getSpotThumb(selectedSpot) : '';

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* ── 1. CENTERED HERO + ROUNDED PILL FILTER BAR (ไร้ภาพกั้นกลางหัวข้อ) ── */}
      <section className="relative pt-12 sm:pt-16 pb-2 px-4 sm:px-6 text-center max-w-4xl mx-auto z-30">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-50 border border-slate-200/80 text-[11px] font-semibold text-slate-600 mb-5">
          <span className="w-2 h-2 rounded-full bg-[#D9A58B]" />
          <span>แผนที่ 3 มิติ • คลองร้อยสาย</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#1E2922] tracking-tight leading-[1.18]">
          สำรวจ 36 จุดเช็กอิน
          <span className="block mt-1">ชุมชนในบาง สุราษฎร์ธานี</span>
        </h1>

        <p className="mt-4 text-sm sm:text-base text-[#3D3A34] max-w-lg mx-auto leading-relaxed">
          สัมผัสเส้นทางท่องเที่ยวเชิงนิเวศและวัฒนธรรมริมแม่น้ำตาปี ครบทั้ง 6 ตำบลบนแผนที่จริง
        </p>

        {/* Floating Pill Search / Custom Rounded Dropdown Bar */}
        <div className="mt-7 -mb-6 max-w-xl mx-auto bg-white rounded-full border border-slate-200/90 shadow-[0_14px_40px_rgba(15,23,42,0.09)] p-1.5 pl-5 flex items-center gap-2 relative z-30">
          {/* Custom Rounded Tambon Dropdown */}
          <div ref={dropdownRef} className="relative flex-1 min-w-[130px] text-left">
            <button
              type="button"
              onClick={() => setDropdownOpen((o) => !o)}
              className="w-full text-left py-1 pr-2 flex items-center justify-between gap-2 cursor-pointer"
            >
              <div>
                <span className="block text-[10px] font-semibold text-slate-400 leading-none mb-0.5">
                  พื้นที่ตำบล
                </span>
                <span className="block text-xs sm:text-sm font-semibold text-slate-800 truncate">
                  {currentFilter === 'ทั้งหมด' ? `ทุกตำบล (${spots.length})` : `ต.${currentFilter}`}
                </span>
              </div>
              <i
                className={`fa-solid fa-chevron-down text-[10px] text-slate-400 transition-transform ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {dropdownOpen && (
              <div className="absolute left-0 top-full mt-3 w-52 bg-white rounded-2xl shadow-[0_16px_40px_rgba(15,23,42,0.14)] border border-slate-100 p-1.5 z-50">
                <button
                  type="button"
                  onClick={() => handleFilterChange('ทั้งหมด')}
                  className={`w-full text-left px-3.5 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                    currentFilter === 'ทั้งหมด'
                      ? 'bg-[#1E2922] text-white'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  ทุกตำบล ({spots.length})
                </button>
                {Object.keys(TAMBON_CONFIG).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => handleFilterChange(t)}
                    className={`w-full text-left px-3.5 py-2 rounded-xl text-xs font-medium transition-colors flex items-center gap-2 cursor-pointer ${
                      currentFilter === t
                        ? 'bg-[#1E2922] text-white'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: currentFilter === t ? '#FFFFFF' : TAMBON_CONFIG[t].color }}
                    />
                    <span>ต.{t}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="w-px h-7 bg-slate-200 shrink-0" />

          {/* Rounded Search Input */}
          <div className="flex-[1.35] min-w-[120px] text-left pl-2">
            <span className="block text-[10px] font-semibold text-slate-400 leading-none mb-0.5">
              ค้นหาจุดเช็กอิน
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearchJump()}
              placeholder="ชื่อสถานที่ หรือเลขหมุด..."
              className="w-full text-xs sm:text-sm font-medium text-slate-800 placeholder:text-slate-400 bg-transparent focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={handleSearchJump}
            aria-label="ค้นหาบนแผนที่"
            className="w-10 h-10 rounded-full bg-[#1E2922] hover:bg-[#3A5F44] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <i className="fa-solid fa-magnifying-glass text-xs" />
          </button>
        </div>
      </section>

      {/* ── 2. REAL 3D MAP STAGE (Feathered edges blending seamlessly into white like reference) ── */}
      <section className="relative w-full max-w-7xl mx-auto px-2 sm:px-6 pb-4">
        <div className="relative overflow-hidden bg-[#F7F8F9]">
          {/* Soft Feathered Edges on all 4 sides */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-20 z-10"
            style={{ background: 'linear-gradient(to bottom, rgba(255,255,255,1), transparent)' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 z-10"
            style={{ background: 'linear-gradient(to top, rgba(255,255,255,1), transparent)' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 z-10"
            style={{ background: 'linear-gradient(to right, rgba(255,255,255,0.95), transparent)' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 z-10"
            style={{ background: 'linear-gradient(to left, rgba(255,255,255,0.95), transparent)' }}
          />

          {/* Top-Right Controls: เส้นทาง / คลีน + 3D + Zoom */}
          <div className="absolute top-10 right-4 sm:right-8 z-20 flex flex-col gap-1.5 bg-white/95 backdrop-blur-sm p-1.5 rounded-2xl shadow-md border border-slate-200">
            <button
              type="button"
              onClick={() => setMapMode((m) => (m === 'roads' ? 'clean' : 'roads'))}
              title={mapMode === 'roads' ? 'สลับเป็นโทนคลีน' : 'แสดงเส้นทางชัดเจน'}
              className="w-8 h-8 rounded-xl text-[9px] font-bold text-slate-700 hover:bg-slate-100 transition cursor-pointer flex items-center justify-center"
            >
              <i className={`fa-solid ${mapMode === 'roads' ? 'fa-road' : 'fa-map'} text-xs`} />
            </button>
            <button
              type="button"
              onClick={() => setIs3D((v) => !v)}
              title="สลับมุมมอง 3D / 2D"
              className={`w-8 h-8 rounded-xl text-[10px] font-bold transition cursor-pointer ${
                is3D ? 'bg-[#1E2922] text-white' : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              3D
            </button>
            <button
              type="button"
              onClick={() => mapRef.current?.zoomIn({ duration: 300 })}
              title="ซูมเข้า"
              className="w-8 h-8 rounded-xl hover:bg-slate-100 flex items-center justify-center font-bold text-base text-slate-700 transition cursor-pointer"
            >
              +
            </button>
            <button
              type="button"
              onClick={() => mapRef.current?.zoomOut({ duration: 300 })}
              title="ซูมออก"
              className="w-8 h-8 rounded-xl hover:bg-slate-100 flex items-center justify-center font-bold text-base text-slate-700 transition cursor-pointer"
            >
              −
            </button>
          </div>

          {/* MapLibre 3D Container */}
          <div ref={mapContainerRef} className="w-full h-[460px] sm:h-[540px] lg:h-[600px]" />

          {/* Floating Centered White Spot Card — แสดงเฉพาะเมื่อผู้ใช้คลิกเลือกหมุดหรือเลขจุดเท่านั้น */}
          {selectedSpot && selectedTambon && (
            <div className="hidden md:flex flex-col items-center absolute left-1/2 -translate-x-1/2 bottom-8 z-20 pointer-events-none">
              <div className="pointer-events-auto w-[280px] bg-white rounded-2xl p-3 shadow-[0_20px_50px_rgba(15,23,42,0.16)] border border-slate-100">
                <div className="relative aspect-[16/10] rounded-xl overflow-hidden mb-2.5 bg-slate-100">
                  <img
                    key={selectedSpot.id}
                    src={cardImgUrl}
                    alt={selectedSpot.name}
                    className="w-full h-full object-cover"
                  />
                  <span
                    style={{ backgroundColor: selectedTambon.color }}
                    className="absolute top-2 right-2 text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-full shadow"
                  >
                    ต.{selectedSpot.tambon}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedId(null)}
                    aria-label="ปิดการ์ด"
                    className="absolute top-2 left-2 w-6 h-6 rounded-full bg-white/90 text-slate-600 hover:text-slate-900 flex items-center justify-center text-[10px] cursor-pointer"
                  >
                    <i className="fa-solid fa-xmark" />
                  </button>
                </div>

                <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-1">
                  {selectedSpot.name}
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5 flex items-center gap-1">
                  <i className="fa-solid fa-location-dot text-[10px]" />
                  <span>ตำบล{selectedSpot.tambon}, สุราษฎร์ธานี</span>
                </p>

                <div className="mt-2.5 pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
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
                    className="px-4 py-1.5 rounded-full bg-[#1E2922] hover:bg-[#3A5F44] text-white text-[11px] font-semibold transition-colors"
                  >
                    นำทางตอนนี้
                  </a>
                </div>
              </div>

              <div className="mt-2.5 w-9 h-9 rounded-full bg-[#1E2922] text-white text-xs font-bold flex items-center justify-center shadow-lg border-2 border-white">
                {selectedSpot.id}
              </div>
            </div>
          )}
        </div>

        {/* Mobile Spot Card (แสดงเฉพาะเมื่อกดเลือกหมุด) */}
        {selectedSpot && selectedTambon && (
          <div className="md:hidden mt-4 bg-white rounded-2xl p-4 border border-slate-200 shadow-sm relative">
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              aria-label="ปิด"
              className="absolute top-3 right-3 w-6 h-6 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center text-[10px]"
            >
              <i className="fa-solid fa-xmark" />
            </button>
            <div className="flex items-start gap-3.5 pr-6">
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
            <div className="mt-3 pt-3 border-t border-slate-100 flex gap-2">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 px-3 rounded-full bg-[#1E2922] text-white text-xs font-semibold text-center"
              >
                นำทาง Google Maps
              </a>
              <Link
                to={`/tambon/${selectedTambon.id}`}
                className="py-2 px-4 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold"
              >
                ดูตำบล
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* ── 3. CLEAN 4-METRIC STRIP (matching reference) ── */}
      <section className="border-y border-slate-100 bg-white">
        <div className="max-w-5xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-3">
            <span className="text-2xl sm:text-3xl font-bold text-[#1E2922]">6</span>
            <span className="text-[11px] uppercase tracking-wider text-slate-400 leading-tight">
              ตำบล
              <br />
              ริมคลองร้อยสาย
            </span>
          </div>
          <div className="flex items-center justify-center md:justify-start gap-3">
            <span className="text-2xl sm:text-3xl font-bold text-[#1E2922]">{spots.length}</span>
            <span className="text-[11px] uppercase tracking-wider text-slate-400 leading-tight">
              จุดเช็กอิน
              <br />
              แหล่งเรียนรู้
            </span>
          </div>
          <div className="flex items-center justify-center md:justify-start gap-3">
            <span className="text-2xl sm:text-3xl font-bold text-[#1E2922]">36</span>
            <span className="text-[11px] uppercase tracking-wider text-slate-400 leading-tight">
              ตอน
              <br />
              สารคดีชุมชน
            </span>
          </div>
          <div className="flex items-center justify-center md:justify-start gap-3">
            <span className="text-2xl sm:text-3xl font-bold text-[#1E2922]">10</span>
            <span className="text-[11px] uppercase tracking-wider text-slate-400 leading-tight">
              ผลิตภัณฑ์
              <br />
              ของฝากในบาง
            </span>
          </div>
        </div>
      </section>

      {/* ── 4. LOWER EDITORIAL SPLIT (matching bottom half of reference) ── */}
      <section className="max-w-6xl mx-auto px-6 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold text-[#D9A58B]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D9A58B]" />
              <span>เหตุผลที่ต้องมาเยือน</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1E2922] leading-[1.18]">
              เปิดประสบการณ์
              <br />
              วิถีคลองร้อยสาย 6 ตำบล
            </h2>
            <p className="text-sm sm:text-base text-[#3D3A34] leading-relaxed max-w-sm">
              รวบรวมพิกัดจริงของแหล่งเรียนรู้ ปราชญ์ชาวบ้าน ตลาดน้ำ และวัดเก่าแก่ริมแม่น้ำตาปีไว้ในแผนที่เดียว
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1E2922] hover:bg-[#3A5F44] text-white text-xs font-semibold transition-colors"
            >
              <span>ชมของฝากในบาง</span>
              <i className="fa-solid fa-chevron-right text-[10px]" />
            </Link>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-slate-50 border border-slate-100 p-5 space-y-3">
                <div className="px-3 py-2 rounded-full bg-white border border-slate-200/80 text-[11px] text-slate-400 flex items-center gap-2">
                  <i className="fa-solid fa-magnifying-glass text-[10px]" />
                  <span>ค้นหาจุดเช็กอินในบาง...</span>
                </div>
                <h3 className="text-sm font-bold text-slate-900">นำทางแม่นยำสู่พื้นที่จริง</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  เชื่อมต่อเส้นทาง Google Maps ไปยังชุมชนและแหล่งเรียนรู้ได้ทันที
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 border border-slate-100 p-5 space-y-3">
                <div className="w-9 h-9 rounded-xl bg-[#1E2922] text-white flex items-center justify-center text-xs">
                  <i className="fa-solid fa-shield-halved" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">ครบ 36 ตอนสารคดีชุมชน</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  รับชมเรื่องเล่าประวัติศาสตร์และภูมิปัญญาประจำแต่ละตำบล
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-slate-50 border border-slate-100 p-6 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center overflow-hidden">
              <div className="sm:col-span-7 space-y-2">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#D9A58B] text-white text-[10px] font-bold">
                  6 ตำบล • 36 จุด
                </span>
                <h3 className="text-base font-bold text-slate-900">เที่ยวในบางอย่างยั่งยืน</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  กดที่หมุดรูปภาพบนแผนที่ 3 มิติ เพื่อสำรวจเสน่ห์ของแต่ละตำบลและสนับสนุนเศรษฐกิจชุมชน
                </p>
              </div>
              <div className="sm:col-span-5">
                <div className="bg-white rounded-xl p-2.5 border border-slate-200 shadow-sm rotate-2">
                  <img
                    src="/images/spots/bangbaimai-talad_nam-1.jpg"
                    alt="ตลาดน้ำประชารัฐบางใบไม้"
                    className="w-full aspect-[16/10] object-cover rounded-lg mb-2"
                  />
                  <div className="text-[11px] font-bold text-slate-800 truncate">
                    ตลาดน้ำประชารัฐบางใบไม้
                  </div>
                  <div className="text-[10px] text-slate-400">ต.บางใบไม้, สุราษฎร์ธานี</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default MapView;
