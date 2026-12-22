import React from 'react';

const ONLINE_CHANNELS = [
  {
    id: 'facebook',
    name: 'Facebook',
    title: 'Facebook เพลินใจ ในบาง',
    desc: 'ติดตามข่าวสาร ภาพบรรยากาศ และกิจกรรมชุมชนในบาง',
    url: 'https://www.facebook.com/NaiBangSRU',
    qr: '/images/qr/qr-facebook.png',
    icon: 'fa-brands fa-facebook-f',
    badgeBg: 'bg-[#1877F2]/10 text-[#1877F2] border-[#1877F2]/20',
    iconBg: 'bg-[#1877F2] text-white',
    cta: 'เปิดหน้า Facebook',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    title: 'YouTube เพลินใจ ในบาง',
    desc: 'รับชมสารคดีชุมชน 6 ตำบล 36 จุดเช็คอินฉบับเต็ม',
    url: 'https://youtube.com/channel/UC4K53RYACwpfTqJfp07SHAw?si=jnwuhor4Z-NBHJ6_',
    qr: '/images/qr/qr-youtube.png',
    icon: 'fa-brands fa-youtube',
    badgeBg: 'bg-[#FF0000]/10 text-[#DC2626] border-[#FF0000]/20',
    iconBg: 'bg-[#FF0000] text-white',
    cta: 'เปิดช่อง YouTube',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    title: 'TikTok เพลินใจ ในบาง',
    desc: 'คลิปสั้นเล่าเรื่องเสน่ห์วิถีคลองร้อยสายและของดีท้องถิ่น',
    url: 'https://www.tiktok.com/@ploenjai.naibang',
    qr: '/images/qr/qr-tiktok.png',
    icon: 'fa-brands fa-tiktok',
    badgeBg: 'bg-neutral-900/10 text-neutral-900 border-neutral-900/20',
    iconBg: 'bg-neutral-900 text-white',
    cta: 'เปิดช่อง TikTok',
  },
  {
    id: 'shopee',
    name: 'Shopee',
    title: 'Shopee เพลินใจ ในบาง',
    desc: 'อุดหนุนสินค้าชุมชนและผลิตภัณฑ์ภูมิปัญญาท้องถิ่น',
    url: 'https://th.shp.ee/efyRf2rf',
    qr: '/images/qr/qr-shopee.png',
    icon: 'fa-solid fa-bag-shopping',
    badgeBg: 'bg-[#EE4D2D]/10 text-[#EE4D2D] border-[#EE4D2D]/20',
    iconBg: 'bg-[#EE4D2D] text-white',
    cta: 'เปิดร้านค้า Shopee',
  },
];

function OnlineChannelsSection() {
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
            <span className="w-8 h-[2px] bg-[#D9A58B] rounded-full" />
            <span className="text-[11px] font-bold tracking-[0.22em] text-[#6E8E77] uppercase">
              CONNECT WITH US
            </span>
            <span className="w-8 h-[2px] bg-[#D9A58B] rounded-full" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-serif font-bold text-[#3A5F44] leading-tight">
            ช่องทางออนไลน์
          </h2>
          <div className="text-[11px] font-bold tracking-[0.25em] text-[#D9A58B] uppercase mt-2">
            เพลินใจ ในบาง
          </div>
          <p className="text-sm sm:text-base text-[#3D3A34] mt-3 leading-relaxed">
            สแกน QR Code หรือคลิกที่การ์ดเพื่อไปยังช่องทางออนไลน์และร้านค้าของชุมชนในบางโดยตรง
          </p>
        </div>

        {/* 4 QR Cards linking directly to real channels */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ONLINE_CHANNELS.map((ch) => (
            <a
              key={ch.id}
              href={ch.url}
              target="_blank"
              rel="noopener noreferrer"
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

              <span className="mt-4 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#F4F6F3] group-hover:bg-[#3A5F44] text-[11px] font-semibold text-[#3A5F44] group-hover:text-white transition-colors">
                <span>{ch.cta}</span>
                <i className="fa-solid fa-arrow-up-right-from-square text-[10px]" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default OnlineChannelsSection;
