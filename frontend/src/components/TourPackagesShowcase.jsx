import React from 'react';

const packages = [
  {
    id: 1,
    tag: 'Low Impact',
    location: 'เกาะลำพู & คลองร้อยสาย',
    title: 'Green Trails Adventure',
    desc: 'ล่องเรือชมธรรมชาติ สัมผัสความสงบและระบบนิเวศอันอุดมสมบูรณ์',
    duration: '7 Days',
    group: 'Small Groups',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCZY1xXJZLI33JYBSu-6VCKMCKqKBFkU0NxDXUIxEdkfOcAXCv6y_6nixBgHkwEPZss2z5T_gUeclubdp4GcYNjesuiMYSE-8UZGyfJmZzx4UctLLmhF1msAAMg0s0Aqy0gVcFnuy1vUG7ivmOesqOxGxLnaEN-PF72O5EfJHgB5t_cP2Kq5eZvlzp5xwzW2dd4rmE1jKoHzqWG--q36yA9qrNtOIZFHJaBnL80ULA',
  },
  {
    id: 2,
    tag: 'Supports Local',
    location: 'อ่าวบ้านดอน & ชุมชนในบาง',
    title: 'Island Life, Responsibly',
    desc: 'พักโฮมสเตย์ริมน้ำ สัมผัสวิถีชีวิตชาวเกาะและชุมชนท้องถิ่นอย่างแท้จริง',
    duration: '5 Days',
    group: 'Eco Stays',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDc8c-Wd-7dFzJtM0Dc-aOMYNw6HqI2PnsysjB23lOctO4G5aIz0qEWkqsvalC_F0EKCAR3sYx5lzs_KYN52zZ7xUy1-YFogVUieBkqtKAVeZ1ItmwKavbrSflJIxFSXSuHIRZHGUG0_oqyqfEUwwKfpFP40tmZ0gJA-MD52J8I4M0hrXQ0wvxGeQL_eRdEgCwuREr-x-bkXAeQD1v-gEOwMy3Pa5RoJ6lt0ui0G3Q',
  },
  {
    id: 3,
    tag: 'Community Focused',
    location: 'คลองร้อยสาย สุราษฎร์ธานี',
    title: 'Culture & Nature Journey',
    desc: 'เรียนรู้ภูมิปัญญาชาวบ้าน ทำขนมโบราณ และล่องเรือชมหิ่งห้อยยามค่ำคืน',
    duration: '8 Days',
    group: 'Local Guides',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBdDsDo5WQT06DgT1sp7eogd25fioWFKWXPIsSyJ_dBY9y5xXdPdvmpa47y0M9lhFVb-JviKdp49myBxA47LCtex57VIMwterpoVD7zODNnpdAj6BpA_eH9wmqK10umL9oJsKdEhfqh5jXS2tIkjJQLi0TC0hW5naFyBgqIvKQ55PyeS9rqzxtsaxmpaNzkBS02cIJQ4s5ov9J4UtpcoWehR62JKZEPTPZQchlC_Is',
  },
];

function TourPackagesShowcase() {
  return (
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-6">
      {/* Outer Card with Jastrip Style Split Layout */}
      <div className="bg-[#FAF7F2] rounded-[36px] shadow-2xl border border-[#E5D7C4] overflow-hidden flex flex-col lg:flex-row">
        
        {/* Left Side: Editorial Typography & CTA */}
        <div className="w-full lg:w-5/12 p-8 sm:p-12 lg:p-16 flex flex-col justify-between bg-white relative z-10">
          <div>
            {/* Header branding pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#889063]/15 text-[#354024] text-[11px] font-bold uppercase tracking-wider mb-8 border border-[#889063]/30">
              <i className="fa-solid fa-compass text-[#889063]"></i>
              <span>SRU TOURISM PACKAGES</span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-extrabold text-[#354024] tracking-tight leading-[1.15]">
              Let’s Enjoy <br />
              <span className="text-[#889063]">Your Trips</span>
            </h2>

            <p className="mt-6 text-sm sm:text-base text-[#4C3D19]/80 leading-relaxed font-light max-w-sm">
              Unforgettable travel experience with best destination. ล่องเรือสัมผัสธรรมชาติและวิถีชุมชนคลองร้อยสาย สุราษฎร์ธานี
            </p>
          </div>

          <div className="mt-10 pt-6">
            <a
              href="#book"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#354024] hover:bg-[#C88D1E] text-[#FAF7F2] font-semibold text-sm shadow-xl hover:shadow-2xl transition-all duration-300 group transform hover:-translate-y-0.5"
            >
              <span>เริ่มต้นสำรวจ (Get Started)</span>
              <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                <i className="fa-solid fa-arrow-right text-xs"></i>
              </span>
            </a>
          </div>
        </div>

        {/* Right Side: Frosted Canvas with Floating High-Aspect Vertical Cards */}
        <div className="w-full lg:w-7/12 p-6 sm:p-10 lg:p-12 bg-gradient-to-br from-[#E5D7C4]/30 via-[#FAF7F2] to-[#CFBB99]/20 relative flex items-center justify-center">
          
          {/* Subtle Dot Matrix Background Decoration */}
          <div className="absolute right-6 top-8 w-24 h-48 opacity-25 pointer-events-none hidden sm:block">
            <svg width="100%" height="100%">
              <pattern id="dot-pattern" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.5" fill="#354024" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#dot-pattern)" />
            </svg>
          </div>

          {/* Cards Grid: High-aspect Vertical Cards with Bottom Gradient */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 w-full relative z-10">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className="group relative h-[380px] sm:h-[420px] rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-white/60 cursor-pointer flex flex-col justify-between"
              >
                {/* Background Image */}
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />

                {/* Gradient Overlays: Top soft shadow and bottom dark vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                <div className="absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-black/50 to-transparent"></div>

                {/* Top Location / Tag */}
                <div className="relative z-10 p-4 flex items-center justify-between">
                  <span className="text-[11px] font-medium text-white/90 bg-black/30 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-white/20">
                    {pkg.location}
                  </span>
                  <span className="text-[10px] font-bold text-emerald-300 bg-[#354024]/80 backdrop-blur-md px-2 py-0.5 rounded-full">
                    {pkg.tag}
                  </span>
                </div>

                {/* Bottom Content Area */}
                <div className="relative z-10 p-5 text-white">
                  <h3 className="font-bold text-base sm:text-lg text-white leading-snug group-hover:text-amber-200 transition-colors">
                    {pkg.title}
                  </h3>
                  <p className="text-[11px] text-white/80 line-clamp-2 mt-1.5 font-light leading-relaxed">
                    {pkg.desc}
                  </p>

                  {/* Duration and Group Meta */}
                  <div className="mt-3 pt-3 border-t border-white/20 flex items-center justify-between text-[11px] text-white/90">
                    <span className="flex items-center gap-1">
                      <i className="fa-regular fa-clock text-[#889063]"></i>
                      {pkg.duration}
                    </span>
                    <span className="flex items-center gap-1 font-semibold text-amber-200">
                      <i className="fa-solid fa-users text-[10px]"></i>
                      {pkg.group}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
}

export default TourPackagesShowcase;
