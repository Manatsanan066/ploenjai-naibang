import React, { useState } from 'react';

const ONLINE_CHANNELS = [
  {
    id: 'facebook',
    name: 'Facebook',
    title: 'Facebook เพลินใจ ในบาง',
    desc: 'ติดตามข่าวสาร ภาพบรรยากาศ และกิจกรรมชุมชนในบาง',
    qr: '/images/qr/qr-facebook.png',
    icon: 'fa-brands fa-facebook-f',
    badgeBg: 'bg-[#1877F2]/10 text-[#1877F2] border-[#1877F2]/20',
    iconBg: 'bg-[#1877F2] text-white',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    title: 'YouTube เพลินใจ ในบาง',
    desc: 'รับชมสารคดีชุมชน 6 ตำบล 36 จุดเช็คอินฉบับเต็ม',
    qr: '/images/qr/qr-youtube.png',
    icon: 'fa-brands fa-youtube',
    badgeBg: 'bg-[#FF0000]/10 text-[#DC2626] border-[#FF0000]/20',
    iconBg: 'bg-[#FF0000] text-white',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    title: 'TikTok เพลินใจ ในบาง',
    desc: 'คลิปสั้นเล่าเรื่องเสน่ห์วิถีคลองร้อยสายและของดีท้องถิ่น',
    qr: '/images/qr/qr-tiktok.png',
    icon: 'fa-brands fa-tiktok',
    badgeBg: 'bg-neutral-900/10 text-neutral-900 border-neutral-900/20',
    iconBg: 'bg-neutral-900 text-white',
  },
  {
    id: 'shopee',
    name: 'Shopee',
    title: 'Shopee เพลินใจ ในบาง',
    desc: 'อุดหนุนสินค้าชุมชนและผลิตภัณฑ์ภูมิปัญญาท้องถิ่น',
    qr: '/images/qr/qr-shopee.png',
    icon: 'fa-solid fa-bag-shopping',
    badgeBg: 'bg-[#EE4D2D]/10 text-[#EE4D2D] border-[#EE4D2D]/20',
    iconBg: 'bg-[#EE4D2D] text-white',
  },
];

function OnlineChannelsSection() {
  const [zoomedChannel, setZoomedChannel] = useState(null);

  return (
    <section
      id="online-channels"
      className="relative w-full bg-[#FAF7F2] py-20 sm:py-24 px-6 overflow-hidden"
      data-purpose="online-channels"
    >
      {/* Top feathered white mist */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-20 pointer-events-none z-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(255,255,255,1) 0%, rgba(255,255,255,0.6) 50%, transparent 100%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="w-8 h-[1px] bg-[#6E8E77]" />
            <span className="text-[11px] font-bold tracking-[0.22em] text-[#6E8E77] uppercase">
              CONNECT WITH US
            </span>
            <span className="w-8 h-[1px] bg-[#6E8E77]" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-serif font-bold text-[#3A5F44] leading-tight">
            ช่องทางออนไลน์
          </h2>
          <div className="font-handwriting text-3xl sm:text-4xl text-[#6E8E77] italic font-semibold mt-1">
            เพลินใจ ในบาง
          </div>
          <p className="text-xs sm:text-sm text-[#8B7C6A] mt-3 leading-relaxed">
            สแกน QR Code เพื่อติดตามสารคดีชุมชน กิจกรรมท่องเที่ยว และสั่งซื้อสินค้าจากชุมชนในบางโดยตรง (คลิกที่ QR Code เพื่อขยายใหญ่)
          </p>
        </div>

        {/* 4 QR Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ONLINE_CHANNELS.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => setZoomedChannel(ch)}
              className="bg-white rounded-3xl p-5 border border-[#DCE3DA] shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center group cursor-pointer"
            >
              {/* Platform badge */}
              <div
                className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border mb-4 ${ch.badgeBg}`}
              >
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${ch.iconBg}`}>
                  <i className={ch.icon} />
                </span>
                <span>{ch.name}</span>
              </div>

              {/* QR Code Box */}
              <div className="w-full max-w-[190px] aspect-square rounded-2xl bg-[#FAF7F2] p-3 border border-[#EAECE8] flex items-center justify-center overflow-hidden shadow-inner group-hover:scale-[1.03] transition-transform duration-300">
                <img
                  src={ch.qr}
                  alt={ch.title}
                  className="w-full h-full object-contain rounded-lg"
                />
              </div>

              {/* Label & Description */}
              <h3 className="mt-4 text-sm font-bold text-[#3A5F44] leading-snug">
                {ch.title}
              </h3>
              <p className="mt-1.5 text-[12px] text-[#8B7C6A] leading-relaxed line-clamp-2">
                {ch.desc}
              </p>

              <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#6E8E77] group-hover:text-[#3A5F44] transition-colors">
                <i className="fa-solid fa-qrcode text-xs" />
                <span>แตะเพื่อขยาย QR Code</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal when clicking a QR card */}
      {zoomedChannel && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setZoomedChannel(null)}
        >
          <div
            className="bg-white rounded-3xl p-6 sm:p-8 max-w-sm w-full text-center shadow-2xl border border-[#DCE3DA] relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomedChannel(null)}
              aria-label="ปิดหน้าต่าง"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#F4F6F3] hover:bg-[#3A5F44] text-[#3A5F44] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <i className="fa-solid fa-xmark text-sm" />
            </button>

            <div
              className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold border mb-4 ${zoomedChannel.badgeBg}`}
            >
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${zoomedChannel.iconBg}`}>
                <i className={zoomedChannel.icon} />
              </span>
              <span>{zoomedChannel.name}</span>
            </div>

            <div className="w-64 h-64 mx-auto rounded-2xl bg-[#FAF7F2] p-3 border border-[#EAECE8] flex items-center justify-center">
              <img
                src={zoomedChannel.qr}
                alt={zoomedChannel.title}
                className="w-full h-full object-contain rounded-lg"
              />
            </div>

            <h3 className="mt-4 text-base font-bold text-[#3A5F44]">
              {zoomedChannel.title}
            </h3>
            <p className="mt-1 text-xs text-[#8B7C6A]">
              {zoomedChannel.desc}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

export default OnlineChannelsSection;
