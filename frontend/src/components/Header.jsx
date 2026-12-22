import React from "react";
import { Link, useLocation } from "react-router-dom";
import brandLogo from "../assets/brand-logo.png";

function Header() {
  const { pathname } = useLocation();
  const isAbout = pathname === "/about";
  const isMap = pathname === "/map";
  const isProducts = pathname === "/products";
  const isHome = pathname === "/";

  return (
    <header className="sticky top-0 z-50 bg-[#E2E4D9]/95 backdrop-blur-md transition-all duration-300 border-b border-[#A9C7B6]" data-purpose="site-header">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Brand Logo with "เพลินใจ ในบาง" image */}
        <Link className="flex items-center gap-3 group py-1" to="/">
          <img 
            src={brandLogo} 
            alt="เพลินใจ ในบาง" 
            className="h-12 md:h-14 w-auto object-contain transition-transform group-hover:scale-105 duration-300" 
          />
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center space-x-7 text-sm font-medium tracking-wide">
          <Link
            className={
              isHome
                ? "text-[#3A5F44] hover:text-[#C88D1E] font-semibold border-b-2 border-[#C88D1E] pb-1 transition-colors"
                : "text-[#3A5F44]/85 hover:text-[#C88D1E] transition-colors"
            }
            to="/"
          >
            หน้าแรก
          </Link>

          {/* สถานที่ท่องเที่ยว Dropdown */}
          <div className="relative group">
            <a 
              className="text-[#3A5F44]/85 group-hover:text-[#C88D1E] transition-colors flex items-center gap-1.5 py-2 cursor-pointer" 
              href="#destinations"
            >
              <span>สถานที่ท่องเที่ยว</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180 text-[#6E8E77] group-hover:text-[#C88D1E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </a>

            {/* Dropdown Menu */}
            <div className="absolute left-0 top-full hidden group-hover:block w-48 bg-white border border-[#A9C7B6] rounded-2xl shadow-xl py-2 z-50 animate-fadeIn backdrop-blur-md">
              <div className="px-3 py-1.5 text-[10px] font-bold text-[#6E8E77] uppercase tracking-wider border-b border-[#A9C7B6]/40">
                ชุมชนในบาง
              </div>
              <Link to="/tambon/bangbaimai" className="flex items-center gap-2 px-4 py-2 text-xs text-[#3A5F44] hover:bg-[#6E8E77]/15 hover:text-[#3A5F44] font-medium transition-colors">
                <i className="fa-solid fa-location-dot text-[#6E8E77] text-[10px]"></i>
                <span>บางใบไม้</span>
              </Link>
              <Link to="/tambon/bangsai" className="flex items-center gap-2 px-4 py-2 text-xs text-[#3A5F44] hover:bg-[#6E8E77]/15 hover:text-[#3A5F44] font-medium transition-colors">
                <i className="fa-solid fa-location-dot text-[#6E8E77] text-[10px]"></i>
                <span>บางไทร</span>
              </Link>
              <Link to="/tambon/bangpho" className="flex items-center gap-2 px-4 py-2 text-xs text-[#3A5F44] hover:bg-[#6E8E77]/15 hover:text-[#3A5F44] font-medium transition-colors">
                <i className="fa-solid fa-location-dot text-[#6E8E77] text-[10px]"></i>
                <span>บางโพธิ์</span>
              </Link>
              <Link to="/tambon/bangchana" className="flex items-center gap-2 px-4 py-2 text-xs text-[#3A5F44] hover:bg-[#6E8E77]/15 hover:text-[#3A5F44] font-medium transition-colors">
                <i className="fa-solid fa-location-dot text-[#6E8E77] text-[10px]"></i>
                <span>บางชนะ</span>
              </Link>
              <Link to="/tambon/khlongnoi" className="flex items-center gap-2 px-4 py-2 text-xs text-[#3A5F44] hover:bg-[#6E8E77]/15 hover:text-[#3A5F44] font-medium transition-colors">
                <i className="fa-solid fa-location-dot text-[#6E8E77] text-[10px]"></i>
                <span>คลองน้อย</span>
              </Link>
              <Link to="/tambon/khlongchanak" className="flex items-center gap-2 px-4 py-2 text-xs text-[#3A5F44] hover:bg-[#6E8E77]/15 hover:text-[#3A5F44] font-medium transition-colors">
                <i className="fa-solid fa-location-dot text-[#6E8E77] text-[10px]"></i>
                <span>คลองฉนาก</span>
              </Link>
              <Link to="/tambon/watpradu" className="flex items-center gap-2 px-4 py-2 text-xs text-[#3A5F44] hover:bg-[#6E8E77]/15 hover:text-[#3A5F44] font-medium transition-colors">
                <i className="fa-solid fa-location-dot text-[#6E8E77] text-[10px]"></i>
                <span>วัดประดู่</span>
              </Link>
            </div>
          </div>

          <a className="text-[#3A5F44]/85 hover:text-[#C88D1E] transition-colors" href="#tours">แพ็กเกจทัวร์</a>
          <a 
            className="text-[#3A5F44]/85 hover:text-[#C88D1E] transition-colors flex items-center gap-1.5" 
            href="https://youtu.be/AbXEjbiJ-n8?si=_a28uRdqYf8u76zG"
            target="_blank" 
            rel="noopener noreferrer"
          >
            <span>วิดีโอแนะนำ</span>
            <i className="fa-brands fa-youtube text-red-600 text-xs"></i>
          </a>
          <Link
            className={
              isMap
                ? "text-[#3A5F44] hover:text-[#C88D1E] font-semibold border-b-2 border-[#C88D1E] pb-1 transition-colors"
                : "text-[#3A5F44]/85 hover:text-[#C88D1E] transition-colors"
            }
            to="/map"
          >
            แผนที่ชุมชน
          </Link>
          <Link
            className={
              isProducts
                ? "text-[#3A5F44] hover:text-[#C88D1E] font-semibold border-b-2 border-[#C88D1E] pb-1 transition-colors"
                : "text-[#3A5F44]/85 hover:text-[#C88D1E] transition-colors"
            }
            to="/products"
          >
            ผลิตภัณฑ์
          </Link>
          <Link
            className={
              isAbout
                ? "text-[#3A5F44] hover:text-[#C88D1E] font-semibold border-b-2 border-[#C88D1E] pb-1 transition-colors"
                : "text-[#3A5F44]/85 hover:text-[#C88D1E] transition-colors"
            }
            to="/about"
          >
            เกี่ยวกับเรา
          </Link>
        </nav>

        {/* Right side CTAs */}
        <div className="flex items-center gap-4">
          <button aria-label="Search" className="p-2 text-[#3A5F44]/70 hover:text-[#6E8E77] transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/></svg>
          </button>
          <button aria-label="Menu" className="p-2 text-[#3A5F44]/70 hover:text-[#6E8E77] md:hidden transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h16"/><path d="M4 18h16"/><path d="M4 6h16"/></svg>
          </button>
          <Link className="hidden sm:inline-flex items-center gap-2 bg-[#3A5F44] hover:bg-[#C88D1E] text-white px-5 py-2.5 rounded-full font-semibold text-xs shadow-md transition duration-200 transform hover:-translate-y-0.5" to="/admin">
            <i className="fa-solid fa-user-shield text-[11px]" />
            <span>สำหรับเจ้าหน้าที่</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;
