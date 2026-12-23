import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SPOT_GALLERIES } from '../data/spotGalleries.js';
import tunnel1 from '../assets/tunnel1.jpg';
import market1 from '../assets/market1.jpg';
import bangsaiImg from '../assets/bangsai.jpg';

const PROJECT_CHAPTERS = [
  {
    id: 'roots',
    badge: 'บทที่ 01 • รากเหง้าชุมชน',
    subtitle: 'มหาวิทยาลัยราชภัฏสุราษฎร์ธานี × ชุมชนในบาง',
    title: 'สืบสานวิถีคลองร้อยสายกว่า 200 ปี',
    desc: 'โครงการ “เพลินใจ ในบาง” เกิดขึ้นจากความตั้งใจในการบันทึกและอนุรักษ์มรดกทางวัฒนธรรมของชุมชนริมลุ่มน้ำตาปี จังหวัดสุราษฎร์ธานี ครอบคลุมพื้นที่ 6 ตำบลสำคัญ ได้แก่ บางใบไม้ บางไทร บางโพธิ์ บางชนะ คลองน้อย และคลองฉนาก รวมถึงตำบลวัดประดู่ ที่ผูกพันกับสายน้ำและภูมิปัญญาท้องถิ่นมาตั้งแต่อดีต',
    mainImage: tunnel1,
    sideImage: market1,
    sideLabel: 'รับชมสารคดีชุมชน 36 ตอน • เพลินใจ ในบาง',
    sideLink: 'https://youtube.com/channel/UC4K53RYACwpfTqJfp07SHAw?si=jnwuhor4Z-NBHJ6_',
    isExternalSide: true,
    ctaLabel: 'อ่านที่มาโครงการเพิ่มเติม',
    to: '/about',
  },
  {
    id: 'documentary',
    badge: 'บทที่ 02 • สารคดีและแหล่งเรียนรู้',
    subtitle: '36 จุดเช็กอิน • 36 ตอนเรื่องเล่าชุมชน',
    title: 'เชื่อมโยงภูมิปัญญาและปราชญ์ชาวบ้าน',
    desc: 'รวบรวมองค์ความรู้จากพื้นที่จริง ทั้งการทำน้ำส้มจากและน้ำหวานจาก การสานหมาน้ำ อู่ต่อเรือไม้โบราณ ผ้าพิมพ์ลายจากธรรมชาติ และตลาดน้ำประชารัฐ ถ่ายทอดเป็นแผนที่ท่องเที่ยวเชิงวัฒนธรรมและสารคดีชุมชน 36 ตอน เพื่อให้นักท่องเที่ยวและคนรุ่นหลังได้เรียนรู้และเข้าถึงง่าย',
    mainImage: bangsaiImg,
    sideImage: SPOT_GALLERIES.bangsai.utor[0],
    sideLabel: 'สำรวจแผนที่ 36 จุดเช็กอิน 6 ตำบล',
    sideLink: '/map',
    isExternalSide: false,
    ctaLabel: 'ดูแผนที่ชุมชน',
    to: '/map',
  },
  {
    id: 'products',
    badge: 'บทที่ 03 • ของฝากในบาง',
    subtitle: '10 ผลิตภัณฑ์ต้นแบบสู่ตลาดออนไลน์',
    title: 'สร้างเศรษฐกิจชุมชนอย่างยั่งยืน',
    desc: 'ต่อยอดวัตถุดิบและภูมิปัญญาท้องถิ่น เช่น น้ำมันมะพร้าวสกัดเย็น น้ำส้มจาก และงานจักสานใบจาก สู่ 10 ผลิตภัณฑ์ต้นแบบ “ของฝากในบาง” พร้อมช่องทางออนไลน์ทั้ง Facebook, YouTube, TikTok และ Shopee เพื่อให้ชุมชนมีรายได้หมุนเวียนและเติบโตอย่างยั่งยืน',
    mainImage: SPOT_GALLERIES.bangbaimai.suan_lungsong[0],
    sideImage: SPOT_GALLERIES.bangchana.plakachang[0],
    sideLabel: 'อุดหนุนผลิตภัณฑ์ชุมชนบน Shopee',
    sideLink: 'https://th.shp.ee/efyRf2rf',
    isExternalSide: true,
    ctaLabel: 'รู้จักโครงการทั้งหมด',
    to: '/about',
  },
];

function TravelerHighlightsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = PROJECT_CHAPTERS[activeIdx];

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + PROJECT_CHAPTERS.length) % PROJECT_CHAPTERS.length);
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % PROJECT_CHAPTERS.length);
  };

  // Swap column positions per slide on desktop (lg:):
  // Slide 0: Text | Photo | Card
  // Slide 1: Photo | Text | Card
  // Slide 2: Photo | Card | Text
  const textOrder = activeIdx === 0 ? 'lg:order-1' : activeIdx === 1 ? 'lg:order-2' : 'lg:order-3';
  const photoOrder = activeIdx === 0 ? 'lg:order-2' : 'lg:order-1';
  const cardOrder = activeIdx === 2 ? 'lg:order-2' : 'lg:order-3';

  return (
    <section
      className="relative w-full bg-[#FAF7F2] py-20 sm:py-24 px-6 overflow-hidden"
      data-purpose="project-origin"
      id="origin"
    >
      {/* Top feathered white mist */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-24 pointer-events-none z-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(255,255,255,1) 0%, rgba(255,255,255,0.65) 50%, transparent 100%)',
        }}
      />
      {/* Bottom feathered white mist */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-24 pointer-events-none z-0"
        style={{
          background:
            'linear-gradient(to top, rgba(255,255,255,1) 0%, rgba(255,255,255,0.65) 50%, transparent 100%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
      {/* Centered Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <div className="flex items-center justify-center gap-3 mb-4">
          <span className="w-8 h-[2px] bg-[#C88D1E] rounded-full" />
          <span className="text-[11px] font-bold tracking-[0.25em] text-[#6E8E77] uppercase">
            PROJECT ORIGIN • KHLONG ROI SAI
          </span>
          <span className="w-8 h-[2px] bg-[#C88D1E] rounded-full" />
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-serif font-bold text-[#3A5F44] tracking-normal leading-tight">
          ที่มาของโครงการ
        </h2>
        <div className="text-[11px] font-bold tracking-[0.25em] text-[#C88D1E] uppercase mt-3.5">
          Ploenjai in Nai Bang • 6 Tambons
        </div>
      </div>

      {/* 3-Column Rotating Layout with Left & Right Edge Arrows */}
      <div className="relative flex items-center gap-3 sm:gap-5">
        {/* Left Arrow Button */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="เรื่องราวก่อนหน้า"
          className="hidden sm:flex w-11 h-11 rounded-full border border-[#DCE3DA] bg-white hover:bg-[#C88D1E] text-[#3A5F44] hover:text-white hover:border-[#C88D1E] items-center justify-center shadow-sm hover:shadow-md transition-all cursor-pointer shrink-0 z-10"
        >
          <i className="fa-solid fa-chevron-left text-sm" />
        </button>

        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Story Text + Chapter Switcher */}
        <div className={`lg:col-span-4 space-y-6 ${textOrder}`}>
          <div className="space-y-4">
            <h3 className="text-2xl sm:text-[28px] font-serif font-bold text-[#1F3B2C] leading-snug">
              {current.title}
            </h3>
            <p className="text-base sm:text-lg text-[#33302A] leading-[1.85]">
              {current.desc}
            </p>
          </div>

          {/* Chapter Switcher Dots (+ mobile arrows) */}
          <div className="flex items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-2">
              {PROJECT_CHAPTERS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={item.badge}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    idx === activeIdx
                      ? 'w-8 bg-[#3A5F44]'
                      : 'w-2.5 bg-[#DCE3DA] hover:bg-[#C88D1E]'
                  }`}
                />
              ))}
              <span className="ml-2 text-[11px] font-medium text-[#8B7C6A]">
                {activeIdx + 1} / {PROJECT_CHAPTERS.length}
              </span>
            </div>

            <div className="flex sm:hidden items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="เรื่องราวก่อนหน้า"
                className="w-9 h-9 rounded-full border border-[#DCE3DA] bg-white hover:bg-[#C88D1E] text-[#3A5F44] hover:text-white hover:border-[#C88D1E] flex items-center justify-center shadow-xs transition-colors cursor-pointer"
              >
                <i className="fa-solid fa-chevron-left text-xs" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="เรื่องราวถัดไป"
                className="w-9 h-9 rounded-full border border-[#DCE3DA] bg-white hover:bg-[#C88D1E] text-[#3A5F44] hover:text-white hover:border-[#C88D1E] flex items-center justify-center shadow-xs transition-colors cursor-pointer"
              >
                <i className="fa-solid fa-chevron-right text-xs" />
              </button>
            </div>
          </div>
        </div>

        {/* Tall Project Photo */}
        <div className={`lg:col-span-4 ${photoOrder}`}>
          <div className="aspect-[4/4.6] w-full rounded-3xl overflow-hidden border border-[#DCE3DA] shadow-md bg-[#EAECE8]">
            <img
              key={current.mainImage}
              src={current.mainImage}
              alt={current.title}
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>

        {/* Secondary Action Card + Button */}
        <div className={`lg:col-span-4 flex flex-col justify-between gap-4 ${cardOrder}`}>
          {current.isExternalSide ? (
            <a
              href={current.sideLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-[4/3.4] w-full rounded-3xl overflow-hidden border border-[#DCE3DA] shadow-md bg-[#EAECE8] block"
            >
              <img
                key={current.sideImage}
                src={current.sideImage}
                alt={current.sideLabel}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="w-12 h-12 rounded-full bg-white/95 text-[#3A5F44] shadow-lg flex items-center justify-center pl-0.5 group-hover:scale-110 transition-transform">
                  <i className="fa-solid fa-play text-sm" />
                </span>
              </div>
              <div className="absolute bottom-3.5 left-4 right-4 text-white">
                <p className="text-xs font-semibold leading-snug drop-shadow-xs">
                  {current.sideLabel}
                </p>
              </div>
            </a>
          ) : (
            <Link
              to={current.sideLink}
              className="group relative aspect-[4/3.4] w-full rounded-3xl overflow-hidden border border-[#DCE3DA] shadow-md bg-[#EAECE8] block"
            >
              <img
                key={current.sideImage}
                src={current.sideImage}
                alt={current.sideLabel}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="w-12 h-12 rounded-full bg-white/95 text-[#3A5F44] shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  <i className="fa-solid fa-map-location-dot text-sm" />
                </span>
              </div>
              <div className="absolute bottom-3.5 left-4 right-4 text-white">
                <p className="text-xs font-semibold leading-snug drop-shadow-xs">
                  {current.sideLabel}
                </p>
              </div>
            </Link>
          )}

          <div className="flex items-center justify-between gap-3 px-1">
            <span className="text-xs text-[#8B7C6A]">
              โครงการพัฒนาการท่องเที่ยวชุมชน
            </span>
            <Link
              to={current.to}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#DCE3DA] bg-white hover:bg-[#C88D1E] text-[#3A5F44] hover:text-white hover:border-[#C88D1E] text-xs font-semibold transition-colors shadow-xs shrink-0"
            >
              <span>{current.ctaLabel}</span>
              <i className="fa-solid fa-arrow-right text-[11px]" />
            </Link>
          </div>
        </div>
        </div>

        {/* Right Arrow Button */}
        <button
          type="button"
          onClick={handleNext}
          aria-label="เรื่องราวถัดไป"
          className="hidden sm:flex w-11 h-11 rounded-full border border-[#DCE3DA] bg-white hover:bg-[#C88D1E] text-[#3A5F44] hover:text-white hover:border-[#C88D1E] items-center justify-center shadow-sm hover:shadow-md transition-all cursor-pointer shrink-0 z-10"
        >
          <i className="fa-solid fa-chevron-right text-sm" />
        </button>
      </div>
      </div>
    </section>
  );
}

export default TravelerHighlightsSection;
