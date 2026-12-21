import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const CONTACT_INFO = [
  {
    icon: 'fa-regular fa-envelope',
    title: 'อีเมลติดต่อ',
    line1: 'contact@ploenjainai-bang.th',
    line2: 'tourism@sru.ac.th',
  },
  {
    icon: 'fa-solid fa-phone',
    title: 'เบอร์โทรศัพท์',
    line1: '077-913-333',
    line2: '089-123-4567',
  },
  {
    icon: 'fa-solid fa-location-dot',
    title: 'ที่ตั้งโครงการ',
    line1: 'มหาวิทยาลัยราชภัฏสุราษฎร์ธานี',
    line2: 'พื้นที่คลองร้อยสาย 6 ตำบล สุราษฎร์ธานี',
  },
  {
    icon: 'fa-regular fa-clock',
    title: 'เวลาทำการ',
    line1: 'จันทร์ - ศุกร์ : 09:00 - 17:00',
    line2: 'เสาร์ - อาทิตย์ : 09:00 - 15:00',
  },
];

function About() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <div className="bg-white font-sans antialiased selection:bg-[#3A5F44] selection:text-white">
      {/* ── Top Soft Banner ── */}
      <section className="relative bg-gradient-to-b from-[#E2E4D9]/80 via-[#E2E4D9]/35 to-white py-20 sm:py-24 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#3A5F44] tracking-normal">
            เกี่ยวกับเรา
          </h1>
          <p className="mt-4 text-xs sm:text-sm text-[#8B7C6A] leading-relaxed max-w-lg mx-auto">
            เพลินใจ ในบาง — โครงการพัฒนาการท่องเที่ยวเชิงนิเวศและวัฒนธรรมชุมชนลุ่มน้ำคลองร้อยสาย
            เพื่อส่งต่อคุณค่าภูมิปัญญาและวิถีชีวิตชาวในบางอย่างยั่งยืน
          </p>
        </div>
      </section>

      {/* ── 4 Contact Info Cards ── */}
      <section className="py-10 px-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {CONTACT_INFO.map((item) => (
            <div key={item.title} className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-[#E2E4D9] border border-[#A9C7B6]/60 text-[#3A5F44] flex items-center justify-center text-base shadow-sm mb-4">
                <i className={item.icon} />
              </div>
              <h3 className="text-sm font-bold text-[#3A5F44] mb-1.5">{item.title}</h3>
              <p className="text-xs text-[#8B7C6A] leading-relaxed">{item.line1}</p>
              <p className="text-xs text-[#8B7C6A] leading-relaxed">{item.line2}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Split Contact Form + Image ── */}
      <section className="py-16 sm:py-20 px-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-16">
          {/* Left: Form */}
          <div className="lg:col-span-6">
            <span className="text-[11px] font-bold tracking-[0.22em] text-[#6E8E77] uppercase">
              CONTACT
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#3A5F44] mt-2 leading-tight">
              ติดต่อสอบถามข้อมูล
            </h2>
            <p className="text-xs sm:text-sm text-[#8B7C6A] mt-3 leading-relaxed">
              หากคุณสนใจแพ็กเกจท่องเที่ยวเชิงอนุรักษ์ เส้นทางล่องเรือคลองร้อยสาย หรือต้องการสอบถามข้อมูลเพิ่มเติม
              สามารถส่งข้อความถึงทีมงานของเราได้ทันที
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="ชื่อ - นามสกุล"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-[#E2E4D9]/55 border border-[#A9C7B6]/50 text-xs text-[#3A5F44] placeholder-[#8B7C6A] focus:outline-none focus:ring-2 focus:ring-[#6E8E77] transition"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="อีเมล"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-[#E2E4D9]/55 border border-[#A9C7B6]/50 text-xs text-[#3A5F44] placeholder-[#8B7C6A] focus:outline-none focus:ring-2 focus:ring-[#6E8E77] transition"
                />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="เบอร์โทรศัพท์"
                  className="w-full px-4 py-3 rounded-lg bg-[#E2E4D9]/55 border border-[#A9C7B6]/50 text-xs text-[#3A5F44] placeholder-[#8B7C6A] focus:outline-none focus:ring-2 focus:ring-[#6E8E77] transition"
                />
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="หัวข้อที่ต้องการติดต่อ"
                  className="w-full px-4 py-3 rounded-lg bg-[#E2E4D9]/55 border border-[#A9C7B6]/50 text-xs text-[#3A5F44] placeholder-[#8B7C6A] focus:outline-none focus:ring-2 focus:ring-[#6E8E77] transition"
                />
              </div>

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                placeholder="รายละเอียดข้อความ..."
                required
                className="w-full px-4 py-3 rounded-lg bg-[#E2E4D9]/55 border border-[#A9C7B6]/50 text-xs text-[#3A5F44] placeholder-[#8B7C6A] focus:outline-none focus:ring-2 focus:ring-[#6E8E77] transition resize-none"
              />

              <button
                type="submit"
                className="w-full py-3.5 rounded-lg bg-[#3A5F44] hover:bg-[#D49B1A] text-white text-xs font-bold tracking-wider uppercase shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer"
              >
                ส่งข้อความ
              </button>

              {submitted && (
                <div className="p-3 rounded-lg bg-[#E2E4D9] border border-[#6E8E77]/40 text-xs text-[#3A5F44] font-medium">
                  ขอบคุณสำหรับข้อความ ทีมงานจะติดต่อกลับหาคุณโดยเร็วที่สุด
                </div>
              )}
            </form>
          </div>

          {/* Right: Rounded Photo with decorative dots & diagonal stripes */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Top-right decorative diagonal lines */}
              <div
                aria-hidden="true"
                className="absolute -top-4 -right-4 w-24 h-24 opacity-45 pointer-events-none"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(45deg, #6E8E77, #6E8E77 2px, transparent 2px, transparent 8px)',
                }}
              />

              {/* Bottom-left decorative dot grid */}
              <div
                aria-hidden="true"
                className="absolute -bottom-5 -left-5 w-28 h-28 opacity-60 pointer-events-none"
                style={{
                  backgroundImage: 'radial-gradient(#3A5F44 2px, transparent 2px)',
                  backgroundSize: '12px 12px',
                }}
              />

              <div className="relative z-10 rounded-[28px] overflow-hidden shadow-xl border border-[#A9C7B6]/60 aspect-[4/3] bg-[#E2E4D9]">
                <iframe
                  title="แผนที่มหาวิทยาลัยราชภัฏสุราษฎร์ธานี"
                  src="https://maps.google.com/maps?q=%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%A5%E0%B8%B1%E0%B8%A2%E0%B8%A3%E0%B8%B2%E0%B8%8A%E0%B8%A0%E0%B8%B1%E0%B8%8F%E0%B8%AA%E0%B8%B8%E0%B8%A3%E0%B8%B2%E0%B8%A9%E0%B8%8E%E0%B8%A3%E0%B9%8C%E0%B8%98%E0%B8%B2%E0%B8%99%E0%B8%B5&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Bottom Soft CTA Card ── */}
      <section className="pb-20 pt-6 px-6 max-w-6xl mx-auto">
        <div className="bg-[#E2E4D9] rounded-2xl py-14 px-6 sm:px-12 text-center border border-[#A9C7B6]/50 shadow-sm">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#3A5F44] leading-snug max-w-xl mx-auto">
            ร่วมสัมผัสวิถีคลองร้อยสาย
            <br />
            และสร้างความทรงจำที่ยั่งยืนไปกับเรา
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-[#8B7C6A] max-w-md mx-auto leading-relaxed">
            ออกเดินทางสำรวจ 6 ตำบล 36 แหล่งเรียนรู้ และ 10 ผลิตภัณฑ์ต้นแบบชุมชนในบาง สุราษฎร์ธานี
          </p>
          <div className="mt-7">
            <Link
              to="/#destinations"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#3A5F44] hover:bg-[#D49B1A] text-white text-xs font-semibold shadow-md hover:shadow-lg transition-all duration-300"
            >
              <span>ดูเส้นทางท่องเที่ยว</span>
              <i className="fa-solid fa-arrow-right text-[11px]" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
