import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCT_CATEGORIES } from '../data/productsData.js';
import { fetchProducts, loadProductsSync } from '../services/dataStore.js';
import bg from '../assets/bg2.jpg';

const FAQS = [
  {
    q: 'ทำไมสินค้าบางรายการขึ้นสถานะ Sold Out?',
    a: 'สินค้าต้นแบบจะแสดงสถานะ Sold Out จนกว่าเจ้าหน้าที่จะเพิ่มจำนวนสต็อกในระบบหลังบ้าน (/admin) เมื่อมีสต็อกแล้วปุ่มเพิ่มลงตะกร้าจะเปิดใช้งานอัตโนมัติ',
  },
  {
    q: 'สามารถสั่งซื้อของฝากในบางผ่านช่องทางไหนได้บ้าง?',
    a: 'สามารถคลิกปุ่ม "เปิดร้าน Shopee เพลินใจ ในบาง" เพื่อสั่งซื้อโดยตรงผ่าน Shopee Official หรือติดต่อประสานงานกับกลุ่มชุมชนในพื้นที่ได้ครับ',
  },
  {
    q: 'ผลิตภัณฑ์ทั้งหมดพัฒนาจากวัตถุดิบที่ไหน?',
    a: 'พัฒนาจากวัตถุดิบท้องถิ่นในลุ่มน้ำคลองร้อยสาย จังหวัดสุราษฎร์ธานี ร่วมกับศูนย์ปฏิบัติการนวัตกรรมอาหาร มหาวิทยาลัยราชภัฏสุราษฎร์ธานี',
  },
  {
    q: 'ข้อมูลสินค้าและสต็อกอัปเดตอย่างไร?',
    a: 'หน้าเว็บไซต์เชื่อมต่อกับระบบจัดการหลังบ้านของเจ้าหน้าที่ ทุกครั้งที่มีการแก้ไขชื่อ ราคา รูปภาพ หรือจำนวนสต็อก หน้านี้จะอัปเดตตามทันที',
  },
];

function Products() {
  const [products, setProducts] = useState(() =>
    loadProductsSync().filter((p) => p.is_visible !== false)
  );

  useEffect(() => {
    const sync = () => setProducts(loadProductsSync().filter((p) => p.is_visible !== false));
    fetchProducts().then((list) => setProducts(list.filter((p) => p.is_visible !== false)));
    window.addEventListener('ploenjai:data-updated', sync);
    return () => window.removeEventListener('ploenjai:data-updated', sync);
  }, []);

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      const matchCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const eng = (item.engName || item.nameEn || '').toLowerCase();
      const desc = (item.desc || item.description || '').toLowerCase();
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        eng.includes(q) ||
        desc.includes(q);
      return matchCategory && matchSearch;
    });
  }, [products, selectedCategory, searchQuery]);

  const totalCartItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalCartPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const inStockCount = products.filter((p) => Number(p.stock) > 0).length;

  const handleAddToCart = (product) => {
    if (product.stock <= 0) return;
    setCart((prev) => {
      const existing = prev.find((c) => c.id === product.id);
      if (existing) {
        if (existing.qty >= product.stock) return prev;
        return prev.map((c) => (c.id === product.id ? { ...c, qty: c.qty + 1 } : c));
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id !== id) return item;
          const nextQty = item.qty + delta;
          if (nextQty <= 0) return null;
          if (nextQty > item.stock) return item;
          return { ...item, qty: nextQty };
        })
        .filter(Boolean)
    );
  };

  const handleRemoveFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-white text-[#223528]">
      {/* ── 1. HERO SECTION (Same atmospheric background & header scale as Home) ── */}
      <section className="relative w-full bg-gradient-to-br from-[#EDF2EB] via-[#F7F6F0] to-[#FAF7F2] overflow-hidden">
        <img
          src={bg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-[0.14] grayscale pointer-events-none select-none"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-white/55 via-transparent to-white pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-10 sm:pt-14 pb-12">
          {/* Centered Header matching Home */}
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-8 h-[2px] bg-[#C88D1E] rounded-full" />
              <span className="text-[11px] font-bold tracking-[0.25em] text-[#6E8E77] uppercase">
                PLOENJAI IN NAI BANG • 10 PROTOTYPES
              </span>
              <span className="w-8 h-[2px] bg-[#C88D1E] rounded-full" />
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-serif font-bold text-[#3A5F44] tracking-normal leading-tight">
              ผลิตภัณฑ์ชุมชน
            </h1>
            <div className="text-[11px] font-bold tracking-[0.25em] text-[#C88D1E] uppercase mt-3.5">
              ของฝากในบาง
            </div>
          </div>

          {/* 3-Column Hero Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Description + CTA + Quick Links */}
          <div className="lg:col-span-4 space-y-5 text-center lg:text-left order-2 lg:order-1">
            <p className="text-base text-[#33302A] leading-relaxed">
              คัดสรร 10 ผลิตภัณฑ์ต้นแบบจากวัตถุดิบท้องถิ่นลุ่มน้ำคลองร้อยสาย พัฒนาร่วมกับศูนย์ปฏิบัติการนวัตกรรมอาหาร มหาวิทยาลัยราชภัฏสุราษฎร์ธานี
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <a
                href="#product-catalog"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#3A5F44] hover:bg-[#C88D1E] text-white text-sm font-semibold shadow-sm transition-colors"
              >
                <span>เลือกชมสินค้า</span>
                <i className="fa-solid fa-arrow-right text-xs" />
              </a>
              <a
                href="https://th.shp.ee/efyRf2rf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-[#DCE3DA] hover:bg-[#C88D1E] hover:border-[#C88D1E] text-[#3A5F44] hover:text-white text-sm font-semibold transition-colors"
              >
                <i className="fa-solid fa-bag-shopping text-xs text-[#EE4D2D]" />
                <span>Shopee</span>
              </a>
            </div>
          </div>

          {/* Center: Featured Showcase Card */}
          <div className="lg:col-span-5 order-1 lg:order-2">
            <div className="relative rounded-3xl overflow-hidden bg-white border border-[#DCE3DA] shadow-md aspect-[4/3.4]">
              <img
                src="/images/products/product-12.jpg"
                alt="รวมผลิตภัณฑ์ต้นแบบ ของฝากในบาง"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-4 bottom-4 bg-white/95 backdrop-blur-xs rounded-2xl px-4 py-2.5 border border-[#DCE3DA] shadow-sm flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-[#3A5F44]">10 ผลิตภัณฑ์ต้นแบบ</span>
                <span className="text-xs font-semibold text-[#C88D1E]">มาตรฐาน มรส.</span>
              </div>
            </div>
          </div>

          {/* Right: 3 Clean Stacked Metric Cards */}
          <div className="lg:col-span-3 grid grid-cols-3 lg:grid-cols-1 gap-3.5 order-3">
            <div className="bg-white rounded-2xl p-4 border border-[#DCE3DA] shadow-2xs text-center lg:text-left">
              <div className="text-2xl sm:text-3xl font-sans font-bold text-[#3A5F44]">
                {products.length}+
              </div>
              <p className="text-xs sm:text-sm font-medium text-[#33302A] mt-0.5">
                ผลิตภัณฑ์ต้นแบบ
              </p>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-[#DCE3DA] shadow-2xs text-center lg:text-left">
              <div className="text-2xl sm:text-3xl font-sans font-bold text-[#3A5F44]">
                {inStockCount}
              </div>
              <p className="text-xs sm:text-sm font-medium text-[#33302A] mt-0.5">
                พร้อมจำหน่ายตอนนี้
              </p>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-[#DCE3DA] shadow-2xs text-center lg:text-left">
              <div className="text-2xl sm:text-3xl font-sans font-bold text-[#3A5F44]">
                100%
              </div>
              <p className="text-xs sm:text-sm font-medium text-[#33302A] mt-0.5">
                วัตถุดิบท้องถิ่นในบาง
              </p>
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* ── 2. SOFT LIGHT SEARCH & FILTER BAR ── */}
      <section className="max-w-5xl mx-auto px-6 pb-8">
        <div className="bg-[#F2F5F0] border border-[#DCE3DA] rounded-2xl p-3 sm:p-4 shadow-2xs flex flex-wrap md:flex-nowrap items-center gap-3">
          <div className="flex-1 min-w-[200px] relative">
            <i className="fa-solid fa-magnifying-glass text-xs text-[#6E8E77] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ค้นหาชื่อสินค้า หรือรายละเอียด..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#DCE3DA] text-sm text-[#3A5F44] placeholder:text-[#7A7267] focus:outline-none focus:border-[#3A5F44]"
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2.5 rounded-xl bg-white border border-[#DCE3DA] text-sm font-medium text-[#3A5F44] focus:outline-none focus:border-[#3A5F44] cursor-pointer"
          >
            {PRODUCT_CATEGORIES.map((c) => (
              <option key={c.id} value={c.id} className="text-[#3A5F44] bg-white">
                {c.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setSearchQuery('');
            }}
            className="px-5 py-2.5 rounded-xl bg-[#3A5F44] hover:bg-[#C88D1E] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            ดูทั้งหมด
          </button>

          {totalCartItems > 0 && (
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="px-5 py-2.5 rounded-xl bg-[#C88D1E] hover:bg-[#3A5F44] text-white text-sm font-semibold transition-colors cursor-pointer flex items-center gap-2"
            >
              <i className="fa-solid fa-cart-shopping text-xs" />
              <span>ตะกร้า ({totalCartItems})</span>
            </button>
          )}
        </div>
      </section>

      {/* ── 3. 3-COLUMN SERVICE / HIGHLIGHT CARDS ── */}
      <section className="max-w-7xl mx-auto px-6 pb-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white rounded-2xl p-6 border border-[#DCE3DA] shadow-2xs flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#F4F6F1] text-[#3A5F44] flex items-center justify-center">
                <i className="fa-solid fa-flask text-sm" />
              </div>
              <h3 className="text-lg font-bold text-[#3A5F44]">มาตรฐานศูนย์นวัตกรรม มรส.</h3>
              <p className="text-sm text-[#33302A] leading-relaxed">
                พัฒนาสูตรและบรรจุภัณฑ์ร่วมกับศูนย์ปฏิบัติการนวัตกรรมอาหาร มหาวิทยาลัยราชภัฏสุราษฎร์ธานี
              </p>
            </div>
            <a
              href="#product-catalog"
              className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#3A5F44] hover:bg-[#C88D1E] text-white text-xs font-semibold transition-colors"
            >
              <span>ดูรายละเอียดสินค้า</span>
              <i className="fa-solid fa-arrow-right text-[10px]" />
            </a>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#DCE3DA] shadow-2xs flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#FAF7F2] border border-[#DCE3DA] text-[#C88D1E] flex items-center justify-center">
                <i className="fa-solid fa-rotate text-sm" />
              </div>
              <h3 className="text-lg font-bold text-[#3A5F44]">อัปเดตสต็อกเรียลไทม์</h3>
              <p className="text-sm text-[#33302A] leading-relaxed">
                สินค้าที่หมดชั่วคราวจะแสดงป้าย Sold Out และเปิดให้กดสั่งซื้อทันทีเมื่อเจ้าหน้าที่เติมสต็อก
              </p>
            </div>
            <Link
              to="/admin"
              className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#F4F6F1] hover:bg-[#C88D1E] text-[#3A5F44] hover:text-white text-xs font-semibold transition-colors"
            >
              <span>ระบบจัดการสำหรับเจ้าหน้าที่</span>
              <i className="fa-solid fa-arrow-right text-[10px]" />
            </Link>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#DCE3DA] shadow-2xs flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#FAF7F2] border border-[#DCE3DA] text-[#C88D1E] flex items-center justify-center">
                <i className="fa-solid fa-bag-shopping text-sm" />
              </div>
              <h3 className="text-lg font-bold text-[#3A5F44]">สั่งซื้อผ่าน Shopee Official</h3>
              <p className="text-sm text-[#33302A] leading-relaxed">
                อุดหนุนสินค้าชุมชนและของฝากในบางได้สะดวก รวดเร็ว ส่งตรงจากจังหวัดสุราษฎร์ธานี
              </p>
            </div>
            <a
              href="https://th.shp.ee/efyRf2rf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#3A5F44] hover:bg-[#C88D1E] text-white text-xs font-semibold transition-colors"
            >
              <span>เปิดร้าน Shopee</span>
              <i className="fa-solid fa-arrow-up-right-from-square text-[10px]" />
            </a>
          </div>
        </div>
      </section>

      {/* ── 4. PRODUCT CATALOG ("Our Department" Tabs + 4-Col Cards with Dark Pill Footer) ── */}
      <section id="product-catalog" className="max-w-7xl mx-auto px-6 py-10 sm:py-14 scroll-mt-10">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#3A5F44]">
            รายการผลิตภัณฑ์ชุมชน
          </h2>
          <p className="text-sm sm:text-base text-[#33302A] mt-2">
            เลือกชมสินค้าตามหมวดหมู่ คลิกที่ภาพเพื่อดูรายละเอียด โภชนาการ และช่องทางสั่งซื้อ
          </p>
        </div>

        {/* Centered Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 border-b border-[#DCE3DA] pb-4 mb-10">
          {PRODUCT_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={`tab-${cat.id}`}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`text-sm pb-2 -mb-[17px] border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'border-[#C88D1E] text-[#3A5F44] font-bold'
                    : 'border-transparent text-[#6B645A] hover:text-[#C88D1E] font-medium'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* 4-Column Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-[#DCE3DA]">
            <p className="text-base text-[#33302A]">ไม่พบสินค้าที่ค้นหา</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredProducts.map((product) => {
              const isSoldOut = product.stock <= 0;
              return (
                <article
                  key={product.id}
                  className="group bg-white border border-[#DCE3DA] hover:border-[#3A5F44]/40 hover:shadow-md transition-all flex flex-col justify-between p-3.5 rounded-2xl"
                >
                  <div>
                    <Link
                      to={`/products/${product.id}`}
                      className="block relative aspect-square overflow-hidden bg-[#F5F3EE] mb-3.5 rounded-xl"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                          isSoldOut ? 'opacity-80 grayscale-[15%]' : ''
                        }`}
                      />
                      {isSoldOut ? (
                        <span className="absolute top-2.5 left-2.5 px-3 py-1 rounded-full bg-[#1F2421]/90 text-white text-[11px] font-bold tracking-wider uppercase">
                          Sold Out
                        </span>
                      ) : (
                        <span className="absolute top-2.5 left-2.5 px-3 py-1 rounded-full bg-[#3A5F44] text-white text-[11px] font-bold">
                          คงเหลือ {product.stock} ชิ้น
                        </span>
                      )}
                    </Link>

                    <div className="px-1">
                      <span className="text-[11px] font-semibold text-[#6E8E77] block">
                        {product.categoryLabel} • {product.weight}
                      </span>
                      <Link
                        to={`/products/${product.id}`}
                        className="block text-base font-bold text-[#3A5F44] hover:text-[#C88D1E] transition-colors mt-1 leading-snug line-clamp-1"
                      >
                        {product.name}
                      </Link>
                      <div className="mt-1 text-base font-bold text-[#C88D1E]">
                        ฿{product.price}
                      </div>
                    </div>
                  </div>

                  {/* Dark Pill Action Footer (matching wireframe card bottom) */}
                  <div className="mt-3.5">
                    {isSoldOut ? (
                      <button
                        type="button"
                        disabled
                        className="w-full py-2.5 rounded-xl bg-[#EAE6DC] text-[#5C564D] text-xs font-bold cursor-not-allowed"
                      >
                        Sold Out • สินค้าหมด
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleAddToCart(product)}
                        className="w-full py-2.5 rounded-xl bg-[#3A5F44] hover:bg-[#C88D1E] text-white text-xs font-bold transition-colors cursor-pointer"
                      >
                        เพิ่มลงตะกร้า
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* ── 5. WHY CHOOSE US (Soft Light Container with 4 White Cards inside) ── */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="bg-gradient-to-br from-[#EDF2EB] via-[#F7F6F0] to-[#FAF7F2] border border-[#DCE3DA] rounded-3xl p-7 sm:p-12 text-[#3A5F44]">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#3A5F44]">
              จุดเด่นของฝากในบาง
            </h2>
            <p className="text-sm sm:text-base text-[#33302A] mt-2 leading-relaxed">
              ยกระดับภูมิปัญญาท้องถิ่นลุ่มน้ำคลองร้อยสายสู่งานออกแบบและมาตรฐานอาหารปลอดภัย
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: 'fa-leaf',
                title: 'วัตถุดิบท้องถิ่นแท้',
                desc: 'คัดสรรจากสวนเกษตรและชุมชนประมงริมคลองร้อยสายทั้ง 6 ตำบล',
              },
              {
                icon: 'fa-award',
                title: 'มาตรฐาน มรส.',
                desc: 'พัฒนาสูตรและบรรจุภัณฑ์โดยศูนย์ปฏิบัติการนวัตกรรมอาหาร',
              },
              {
                icon: 'fa-hand-holding-heart',
                title: 'รายได้คืนสู่ชุมชน',
                desc: 'สร้างอาชีพและหมุนเวียนเศรษฐกิจฐานรากให้ชาวบ้านในบาง',
              },
              {
                icon: 'fa-truck-fast',
                title: 'สั่งซื้อง่ายออนไลน์',
                desc: 'เช็กสต็อกเรียลไทม์และกดสั่งผ่านร้าน Shopee Official ได้ทันที',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white text-[#3A5F44] rounded-2xl p-5 space-y-2.5 shadow-sm"
              >
                <div className="w-9 h-9 rounded-xl bg-[#F4F6F1] text-[#3A5F44] flex items-center justify-center">
                  <i className={`fa-solid ${item.icon} text-sm`} />
                </div>
                <h3 className="text-base font-bold">{item.title}</h3>
                <p className="text-sm text-[#33302A] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. JOURNEY SHOWCASE (3-Col: Left Photo | Center 2 Stat Cards | Right Photo) ── */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#3A5F44]">
            เส้นทางจากชุมชนสู่มือคุณ
          </h2>
          <p className="text-sm sm:text-base text-[#33302A] mt-2">
            ทุกผลิตภัณฑ์สะท้อนเรื่องราวและภูมิปัญญาของชาวลุ่มน้ำตาปี จังหวัดสุราษฎร์ธานี
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 relative rounded-3xl overflow-hidden bg-[#F2EFE9] min-h-[260px] border border-[#DCE3DA]">
            <img
              src="/images/products/product-10.jpg"
              alt="กล้วยอบคลุกโกโก้นิบส์"
              className="w-full h-full object-cover"
            />
            <span className="absolute bottom-4 left-4 right-4 py-2.5 px-4 rounded-xl bg-[#3A5F44]/95 text-white text-center text-xs font-bold">
              แปรรูปผลผลิตทางการเกษตรในชุมชน
            </span>
          </div>

          <div className="lg:col-span-2 flex flex-row lg:flex-col justify-center gap-4">
            <div className="flex-1 bg-white rounded-2xl p-5 border border-[#DCE3DA] shadow-2xs flex flex-col items-center justify-center text-center">
              <div className="text-2xl sm:text-3xl font-sans font-bold text-[#3A5F44]">+10</div>
              <div className="text-xs font-semibold text-[#33302A] mt-1">ผลิตภัณฑ์ต้นแบบ</div>
            </div>
            <div className="flex-1 bg-white rounded-2xl p-5 border border-[#DCE3DA] shadow-2xs flex flex-col items-center justify-center text-center">
              <div className="text-2xl sm:text-3xl font-sans font-bold text-[#3A5F44]">6 ตำบล</div>
              <div className="text-xs font-semibold text-[#33302A] mt-1">เครือข่ายคลองร้อยสาย</div>
            </div>
          </div>

          <div className="lg:col-span-5 relative rounded-3xl overflow-hidden bg-[#F2EFE9] min-h-[260px] border border-[#DCE3DA]">
            <img
              src="/images/products/product-1.jpg"
              alt="กุ้งกรอบสามรส"
              className="w-full h-full object-cover"
            />
            <span className="absolute bottom-4 left-4 right-4 py-2.5 px-4 rounded-xl bg-[#3A5F44]/95 text-white text-center text-xs font-bold">
              ยกระดับสู่ของฝากออนไลน์คุณภาพ
            </span>
          </div>
        </div>
      </section>

      {/* ── 7. HELP & FAQ BOX + BOTTOM DARK SHOPEE CTA BANNER ── */}
      <section className="max-w-7xl mx-auto px-6 pb-20 space-y-10">
        {/* FAQ Accordion */}
        <div className="bg-white border border-[#DCE3DA] rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-3">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#3A5F44]">
              สอบถามและสั่งซื้อ
            </h2>
            <p className="text-sm sm:text-base text-[#33302A] leading-relaxed">
              หากต้องการสอบถามรายละเอียดผลิตภัณฑ์ต้นแบบ ราคาส่ง หรือสถานะสต็อก สามารถดูคำถามที่พบบ่อยได้ที่นี่ครับ
            </p>
          </div>

          <div className="lg:col-span-7 space-y-2.5">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="bg-[#FAF7F2] rounded-xl border border-[#DCE3DA] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 text-sm font-semibold text-[#3A5F44] cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <i
                      className={`fa-solid fa-chevron-right text-xs text-[#6E8E77] transition-transform ${
                        isOpen ? 'rotate-90' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 text-sm text-[#33302A] leading-relaxed border-t border-[#DCE3DA]/80 pt-2.5">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Soft Light CTA Banner */}
        <div className="bg-gradient-to-br from-[#EDF2EB] via-[#F7F6F0] to-[#FAF7F2] border border-[#DCE3DA] rounded-3xl p-7 sm:p-12 text-[#3A5F44] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-2xl sm:text-4xl font-serif font-bold leading-snug text-[#3A5F44]">
              สั่งซื้อของฝากในบาง
              <span className="block text-[#C88D1E] mt-1">ส่งตรงจากชุมชนสุราษฎร์ธานี</span>
            </h2>
            <p className="text-sm sm:text-base text-[#33302A] max-w-lg leading-relaxed">
              ร่วมสนับสนุนผลิตภัณฑ์ต้นแบบจากภูมิปัญญาท้องถิ่น ผ่านร้านค้าออนไลน์ Shopee Official เพลินใจ ในบาง
            </p>
            <a
              href="https://th.shp.ee/efyRf2rf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#3A5F44] hover:bg-[#C88D1E] text-white text-sm font-bold transition-colors shadow-xs"
            >
              <span>เปิดร้าน Shopee ตอนนี้</span>
              <i className="fa-solid fa-arrow-up-right-from-square text-xs" />
            </a>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#DCE3DA] shadow-md">
              <img
                src="/images/products/product-12.jpg"
                alt="ของฝากในบาง Shopee Official"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Slide-over Cart Drawer ── */}
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end"
          onClick={() => setIsCartOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#DCE3DA]">
                <h3 className="text-lg font-serif font-bold text-[#3A5F44] flex items-center gap-2">
                  <i className="fa-solid fa-cart-shopping text-sm" />
                  <span>ตะกร้าสินค้า ({totalCartItems})</span>
                </h3>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  aria-label="ปิดตะกร้า"
                  className="w-8 h-8 rounded-full bg-[#F5F3EE] hover:bg-[#C88D1E] text-[#3A5F44] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <i className="fa-solid fa-xmark text-sm" />
                </button>
              </div>

              {cart.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <div className="w-14 h-14 rounded-full bg-[#F5F3EE] text-[#3A5F44] flex items-center justify-center mx-auto text-xl">
                    <i className="fa-solid fa-basket-shopping" />
                  </div>
                  <p className="text-base font-semibold text-[#3A5F44]">ยังไม่มีสินค้าในตะกร้า</p>
                  <p className="text-sm text-[#33302A] max-w-xs mx-auto leading-relaxed">
                    ขณะนี้สินค้าทั้งหมดแสดงสถานะ Sold Out (รอเชื่อมต่อการเพิ่มสต็อกจากระบบแอดมิน)
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-[#F0ECE4] max-h-[60vh] overflow-y-auto mt-2">
                  {cart.map((item) => (
                    <div key={item.id} className="py-3.5 flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-14 rounded-lg object-cover border border-[#DCE3DA] shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-bold text-[#3A5F44] truncate">{item.name}</h4>
                        <p className="text-xs text-[#33302A]">
                          ฿{item.price} / {item.weight}
                        </p>
                        <div className="flex items-center gap-2 mt-1.5">
                          <button
                            type="button"
                            onClick={() => handleUpdateQty(item.id, -1)}
                            className="w-6 h-6 rounded-full border border-[#E0DBD0] text-xs flex items-center justify-center hover:bg-[#F5F3EE] cursor-pointer"
                          >
                            -
                          </button>
                          <span className="text-xs font-semibold w-5 text-center">{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => handleUpdateQty(item.id, 1)}
                            className="w-6 h-6 rounded-full border border-[#E0DBD0] text-xs flex items-center justify-center hover:bg-[#F5F3EE] cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveFromCart(item.id)}
                        className="text-xs text-[#6B645A] hover:text-red-600 p-1 cursor-pointer"
                        aria-label="ลบสินค้า"
                      >
                        <i className="fa-regular fa-trash-can" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-[#DCE3DA] space-y-3">
              <div className="flex items-center justify-between text-base font-bold text-[#3A5F44]">
                <span>ยอดรวมทั้งหมด</span>
                <span>฿{totalCartPrice.toLocaleString()}</span>
              </div>
              <a
                href="https://th.shp.ee/efyRf2rf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-full bg-[#3A5F44] hover:bg-[#C88D1E] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <span>สั่งซื้อผ่าน Shopee เพลินใจ ในบาง</span>
                <i className="fa-solid fa-arrow-up-right-from-square text-xs" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Products;
