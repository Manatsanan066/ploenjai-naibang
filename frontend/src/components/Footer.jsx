import React from 'react';
import brandLogoWhite from '../assets/brand-logo-white.png';

function Footer() {
  return (
    <footer className="bg-[#3A5F44] text-white/90 py-16 px-6 border-t border-[#6E8E77]/30" data-purpose="site-footer">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img src={brandLogoWhite} alt="เพลินใจ ในบาง" className="h-12 w-auto object-contain" />
          </div>
          <p className="text-xs text-[#E2E4D9] leading-relaxed">
            สัมผัสเสน่ห์วิถีชีวิตชุมชนริมน้ำ ค้นพบความสุขแบบเรียบง่ายและยั่งยืนไปกับ "เพลินใจ ในบาง"
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm mb-4">เมนูด่วน</h4>
          <ul className="space-y-2 text-xs">
            <li><a href="#" className="hover:text-[#D49B1A] transition-colors">หน้าแรก</a></li>
            <li><a href="#destinations" className="hover:text-[#D49B1A] transition-colors">สถานที่ท่องเที่ยว</a></li>
            <li><a href="#tours" className="hover:text-[#D49B1A] transition-colors">แพ็กเกจทัวร์</a></li>
            <li><a href="#impact" className="hover:text-[#D49B1A] transition-colors">ผลกระทบชุมชน</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm mb-4">สถานที่แนะนำ</h4>
          <ul className="space-y-2 text-xs">
            <li><a href="#" className="hover:text-[#D49B1A] transition-colors">คลองร้อยสาย สุราษฎร์ธานี</a></li>
            <li><a href="#" className="hover:text-[#D49B1A] transition-colors">ท่องเที่ยวเชิงอนุรักษ์ในบาง</a></li>
            <li><a href="#" className="hover:text-[#D49B1A] transition-colors">วิถีชุมชนริมน้ำ</a></li>
            <li><a href="#" className="hover:text-[#D49B1A] transition-colors">ชมหิ่งห้อยและป่าจาก</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm mb-4">ติดต่อเรา</h4>
          <div className="space-y-2 text-xs text-[#E2E4D9]">
            <p className="flex items-center gap-2">
              <i className="fa-solid fa-location-dot text-[#A9C7B6]"></i>
              <span>มหาวิทยาลัยราชภัฏสุราษฎร์ธานี (SRU)</span>
            </p>
            <p className="flex items-center gap-2">
              <i className="fa-solid fa-envelope text-[#A9C7B6]"></i>
              <span>tourism@sru.ac.th</span>
            </p>
            <div className="flex gap-3 pt-3 text-sm text-white">
              <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D49B1A] transition-colors"><i className="fa-brands fa-facebook-f"></i></a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D49B1A] transition-colors"><i className="fa-brands fa-instagram"></i></a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D49B1A] transition-colors"><i className="fa-brands fa-line"></i></a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-white/10 text-center text-[11px] text-[#A9C7B6]/80">
        © 2026 มหาวิทยาลัยราชภัฏสุราษฎร์ธานี — โครงการท่องเที่ยวเพลินใจ ในบาง. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;