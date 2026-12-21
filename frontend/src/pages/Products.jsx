import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCT_CATEGORIES } from '../data/productsData.js';
import { fetchProducts, loadProductsSync } from '../services/dataStore.js';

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

const GALLERY_PHOTOS = [
  '/images/products/product-12.jpg',
  '/images/products/product-1.jpg',
  '/images/products/product-4.jpg',
  '/images/products/product-6.jpg',
  '/images/products/product-7.jpg',
  '/images/products/product-10.jpg',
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
  const [featuredIdx, setFeaturedIdx] = useState(0);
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
  const featuredProduct = products.length > 0 ? products[featuredIdx % products.length] : null;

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
    <div className="min-h-screen bg-[#FCFAF7] text-[#354037]">
      {/* ── 1. LIGHT MINIMAL HERO CARD (จากแบบแรก แต่เอาแถบเขียวทึบรอบนอกออกให้โปร่งสบายตา) ── */}
      <section className="max-w-7xl mx-auto px-6 pt-8 sm:pt-10 pb-6">
        <div className="rounded-2xl overflow-hidden bg-[#F5F2EB] border border-[#EAE5DA] grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[300px] sm:min-h-[380px]">
          <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-center gap-4">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] uppercase text-[#6E8E77]">
              <span className="w-5 h-[2px] bg-[#D9A58B] rounded-full" />
              <span>ของฝากในบาง • SRU</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-serif font-bold text-[#3A5F44] leading-[1.18]">
              ผลิตภัณฑ์ชุมชน
              <span className="block font-normal text-[#6E8E77] mt-1">
                10 ต้นแบบจากในบาง
              </span>
            </h1>

            <p className="text-sm sm:text-base text-[#3D3A34] leading-relaxed max-w-sm">
              คัดสรรจากวัตถุดิบท้องถิ่นลุ่มน้ำคลองร้อยสาย พัฒนาร่วมกับศูนย์ปฏิบัติการนวัตกรรมอาหาร มหาวิทยาลัยราชภัฏสุราษฎร์ธานี
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#product-catalog"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#3A5F44] hover:bg-[#D9A58B] text-white text-xs font-semibold transition-colors shadow-xs"
              >
                <span>เลือกชมสินค้า</span>
                <i className="fa-solid fa-arrow-right text-[10px]" />
              </a>

              {totalCartItems > 0 && (
                <button
                  type="button"
                  onClick={() => setIsCartOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#DCE3DA] text-[#3A5F44] text-xs font-semibold hover:border-[#3A5F44] transition-colors cursor-pointer"
                >
                  <i className="fa-solid fa-cart-shopping text-[11px]" />
                  <span>ตะกร้า ({totalCartItems})</span>
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 relative min-h-[220px] sm:min-h-[300px] bg-[#ECE8DF]">
            <img
              src="/images/products/product-12.jpg"
              alt="รวมผลิตภัณฑ์ต้นแบบ ของฝากในบาง"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-xs px-3.5 py-1.5 rounded-full border border-[#E5E0D5] text-[11px] font-semibold text-[#3A5F44] shadow-xs flex items-center gap-1.5">
              <i className="fa-solid fa-award text-[#D9A58B]" />
              <span>มาตรฐาน มรส.</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. SHOP BY CATEGORY (จากแบบแรก: ภาพสี่เหลี่ยม + ป้ายขาวลอยกลางล่าง) ── */}
      <section className="max-w-7xl mx-auto px-6 py-10 sm:py-12">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#9A9083] block mb-1">
              SHOP BY CATEGORY
            </span>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#3A5F44]">
              หมวดหมู่ผลิตภัณฑ์
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className="text-xs font-medium text-[#6E8E77] hover:text-[#3A5F44] transition-colors cursor-pointer"
          >
            ดูทั้งหมด →
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {PRODUCT_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`group relative aspect-square overflow-hidden rounded-lg bg-[#F2EFE9] transition-all cursor-pointer ${
                  isActive
                    ? 'ring-2 ring-[#3A5F44] ring-offset-2 ring-offset-[#FCFAF7]'
                    : 'hover:shadow-sm'
                }`}
              >
                <img
                  src={cat.image}
                  alt={cat.label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/15 transition-colors" />
                <span
                  className={`absolute left-2.5 right-2.5 bottom-3 px-2.5 py-1.5 rounded-full text-[11px] font-semibold text-center shadow-xs transition-colors ${
                    isActive
                      ? 'bg-[#3A5F44] text-white'
                      : 'bg-white/95 text-[#3A5F44] group-hover:bg-[#3A5F44] group-hover:text-white'
                  }`}
                >
                  {cat.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ── 3. PRODUCT CATALOG (จากแบบที่สอง: ขาวสะอาด 4 คอลัมน์ + ค้นหา + Sold Out & Admin Sync) ── */}
      <section id="product-catalog" className="max-w-7xl mx-auto px-6 py-10 sm:py-14 scroll-mt-10">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#EAE5DA] pb-4 mb-8">
          <div className="flex flex-wrap items-center gap-5">
            {PRODUCT_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={`tab-${cat.id}`}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`text-xs sm:text-sm pb-1 -mb-[17px] border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'border-[#3A5F44] text-[#3A5F44] font-bold'
                      : 'border-transparent text-[#8E8475] hover:text-[#3A5F44] font-medium'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-52">
              <i className="fa-solid fa-magnifying-glass text-[11px] text-[#A2998C] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ค้นหาสินค้า..."
                className="w-full pl-8 pr-3 py-1.5 rounded-full bg-white border border-[#E5E0D5] text-xs text-[#2E2E2A] placeholder:text-[#A2998C] focus:outline-none focus:border-[#3A5F44]"
              />
            </div>
            <span className="text-[11px] text-[#8E8475] whitespace-nowrap">
              {filteredProducts.length} รายการ
            </span>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center border border-[#ECE8E0]">
            <p className="text-sm text-[#8A8276]">ไม่พบสินค้าที่ค้นหา</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredProducts.map((product) => {
              const isSoldOut = product.stock <= 0;
              return (
                <article
                  key={product.id}
                  className="group bg-white border border-[#F0ECE4] hover:border-[#D6DFD4] hover:shadow-sm transition-all flex flex-col justify-between p-3 rounded-lg"
                >
                  <div>
                    <Link
                      to={`/products/${product.id}`}
                      className="block relative aspect-square overflow-hidden bg-[#F5F3EE] mb-3.5 rounded"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                          isSoldOut ? 'opacity-80 grayscale-[15%]' : ''
                        }`}
                      />
                      {isSoldOut ? (
                        <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-sm bg-[#2A2A27]/85 text-white text-[10px] font-semibold tracking-wider uppercase">
                          Sold Out
                        </span>
                      ) : (
                        <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-sm bg-[#3A5F44] text-white text-[10px] font-semibold">
                          คงเหลือ {product.stock} ชิ้น
                        </span>
                      )}
                    </Link>

                    <div className="text-center px-1">
                      <span className="text-[10px] text-[#9A9083] uppercase tracking-wider block">
                        {product.categoryLabel} • {product.weight}
                      </span>
                      <Link
                        to={`/products/${product.id}`}
                        className="block text-base font-bold text-[#1F2E24] hover:text-[#3A5F44] transition-colors mt-1 leading-snug line-clamp-1"
                      >
                        {product.name}
                      </Link>
                      <div className="mt-1.5 text-base font-bold text-[#3A5F44]">
                        ฿{product.price}
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-[#F3F0EA] text-center">
                    {isSoldOut ? (
                      <button
                        type="button"
                        disabled
                        className="w-full py-2 rounded-full bg-[#F1EFEA] text-[#9A9083] text-[11px] font-medium cursor-not-allowed"
                      >
                        Sold Out • สินค้าหมด
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleAddToCart(product)}
                        className="w-full py-2 rounded-full bg-[#3A5F44] hover:bg-[#D9A58B] text-white text-[11px] font-semibold transition-colors cursor-pointer"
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

      {/* ── 4. STORY SPLIT (จากแบบที่สอง: ภาพเอียงซ้อนกัน 2 ภาพ + ข้อความโปร่งๆ) ── */}
      <section className="max-w-6xl mx-auto px-6 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="relative w-full max-w-md h-[250px] sm:h-[300px]">
              <div className="w-[56%] aspect-[4/4.2] overflow-hidden rounded-lg shadow-md border-4 border-white absolute left-0 top-6 -rotate-3 bg-[#F2EFE9]">
                <img
                  src="/images/products/product-10.jpg"
                  alt="ผลิตภัณฑ์ชุมชนในบาง"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-[60%] aspect-[4/4.3] overflow-hidden rounded-lg shadow-lg border-4 border-white absolute right-0 top-0 rotate-2 bg-[#F2EFE9]">
                <img
                  src="/images/products/product-12.jpg"
                  alt="รวมผลิตภัณฑ์ต้นแบบ มาตรฐาน มรส."
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4 text-center lg:text-left">
            <span className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.22em] uppercase text-[#6E8E77]">
              <i className="fa-solid fa-seedling text-[#D9A58B]" />
              <span>SRU Food Innovation</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#3A5F44]">
              คัดสรรของฝากในบาง
              <br />
              จากภูมิปัญญาท้องถิ่น
            </h2>
            <p className="text-sm sm:text-base text-[#3D3A34] leading-relaxed max-w-md mx-auto lg:mx-0">
              ทุกผลิตภัณฑ์พัฒนาต่อยอดจากทรัพยากรธรรมชาติในลุ่มน้ำคลองร้อยสาย เพื่อสร้างรายได้กลับคืนสู่ชุมชนอย่างยั่งยืน
            </p>
          </div>
        </div>
      </section>

      {/* ── 5. SEASONAL SELECTIONS (จากแบบที่สอง: ภาพใหญ่ซ้าย + สไลด์สินค้าเดี่ยวขวา) ── */}
      {featuredProduct && (
        <section className="max-w-7xl mx-auto px-6 py-10 sm:py-14">
          <div className="mb-6">
            <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#9A9083] block mb-1">
              SEASONAL SELECTIONS
            </span>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#3A5F44]">
              สินค้าแนะนำประจำฤดูกาล
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#F2EFE9] border border-[#ECE8E0]">
                <img
                  src="/images/products/product-12.jpg"
                  alt="สินค้าแนะนำของฝากในบาง"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="flex items-center gap-3 w-full max-w-xs">
                <button
                  type="button"
                  aria-label="สินค้าก่อนหน้า"
                  onClick={() =>
                    setFeaturedIdx((i) => (i - 1 + products.length) % products.length)
                  }
                  className="w-8 h-8 rounded-full border border-[#E5E0D5] bg-white hover:border-[#3A5F44] text-[#6B645A] flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <i className="fa-solid fa-chevron-left text-[10px]" />
                </button>

                <Link
                  to={`/products/${featuredProduct.id}`}
                  className="flex-1 bg-white border border-[#EFECE4] rounded-lg p-3 text-center hover:shadow-sm transition-shadow"
                >
                  <div className="aspect-square bg-[#F5F3EE] overflow-hidden rounded mb-3 relative">
                    <img
                      src={featuredProduct.image}
                      alt={featuredProduct.name}
                      className="w-full h-full object-cover"
                    />
                    {featuredProduct.stock <= 0 && (
                      <span className="absolute top-2 left-2 px-2 py-0.5 bg-[#2A2A27]/85 text-white text-[9px] font-semibold uppercase">
                        Sold Out
                      </span>
                    )}
                  </div>
                  <div className="text-xs font-semibold text-[#2E3A30] line-clamp-1">
                    {featuredProduct.name}
                  </div>
                  <div className="text-xs font-bold text-[#3A5F44] mt-1">
                    ฿{featuredProduct.price}
                  </div>
                </Link>

                <button
                  type="button"
                  aria-label="สินค้าถัดไป"
                  onClick={() => setFeaturedIdx((i) => (i + 1) % products.length)}
                  className="w-8 h-8 rounded-full border border-[#E5E0D5] bg-white hover:border-[#3A5F44] text-[#6B645A] flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <i className="fa-solid fa-chevron-right text-[10px]" />
                </button>
              </div>

              <div className="flex items-center gap-1.5 mt-4">
                {products.slice(0, 6).map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-label={`ดูสินค้าที่ ${idx + 1}`}
                    onClick={() => setFeaturedIdx(idx)}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      featuredIdx % products.length === idx
                        ? 'w-5 bg-[#3A5F44]'
                        : 'w-1.5 bg-[#D8D2C6]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── 6. COMPACT SHOPEE BANNER (สีเขียวเอกลักษณ์เว็บ แบบแถบบางพอดี ไม่หนักตา) ── */}
      <section className="max-w-7xl mx-auto px-6 py-8">
        <div className="rounded-xl bg-[#3A5F44] text-white px-6 sm:px-10 py-6 flex flex-wrap items-center justify-between gap-6">
          <div className="space-y-0.5 max-w-md">
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#C7D7CA] block">
              Shopee Official
            </span>
            <h3 className="text-lg sm:text-xl font-serif font-bold">
              สั่งซื้อผ่านช่องทาง Shopee เพลินใจ ในบาง
            </h3>
          </div>

          <div className="flex items-center gap-4">
            <img
              src="/images/products/product-1.jpg"
              alt="กุ้งกรอบสามรส"
              className="hidden sm:block w-14 h-14 rounded-full object-cover border-2 border-white/80"
            />
            <a
              href="https://th.shp.ee/efyRf2rf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white text-[#3A5F44] hover:bg-[#FAF7F2] text-xs font-bold transition-colors whitespace-nowrap"
            >
              <span>เปิดร้าน Shopee</span>
              <i className="fa-solid fa-arrow-up-right-from-square text-[10px]" />
            </a>
          </div>
        </div>
      </section>

      {/* ── 7. HELP & SUPPORT BOX (จากแบบที่สอง: คำถามที่พบบ่อยแบบสะอาดตา) ── */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="bg-white border border-[#EFECE4] rounded-xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="w-9 h-9 rounded-full bg-[#F5F3EE] text-[#3A5F44] flex items-center justify-center">
              <i className="fa-regular fa-comments text-sm" />
            </div>
            <h2 className="text-2xl font-serif font-bold text-[#3A5F44]">
              สอบถามและสั่งซื้อ
            </h2>
            <p className="text-xs sm:text-sm text-[#7A7267] leading-relaxed">
              หากต้องการสอบถามรายละเอียดผลิตภัณฑ์ต้นแบบ ราคาส่ง หรือสถานะสต็อก สามารถดูคำถามที่พบบ่อยหรือทักผ่านร้าน Shopee ได้เลยครับ
            </p>
          </div>

          <div className="lg:col-span-7 space-y-2.5">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="bg-[#F8F6F1] rounded-lg border border-[#ECE8E0] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 text-xs sm:text-sm font-medium text-[#2E3A30] cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <i
                      className={`fa-solid fa-chevron-right text-[10px] text-[#8A8276] transition-transform ${
                        isOpen ? 'rotate-90' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-3.5 text-xs text-[#6B645A] leading-relaxed border-t border-[#ECE8E0]/80 pt-2.5">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 8. 6-PHOTO GALLERY STRIP + 4 TRUST ICONS ── */}
      <section className="max-w-7xl mx-auto px-6 pt-8 pb-20">
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
          {GALLERY_PHOTOS.map((src, i) => (
            <div key={src + i} className="aspect-square overflow-hidden rounded bg-[#F2EFE9]">
              <img
                src={src}
                alt={`ภาพสินค้าชุมชน ${i + 1}`}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>

        <div className="mt-10 pt-8 border-t border-[#ECE8E0] grid grid-cols-2 lg:grid-cols-4 gap-6 text-center text-xs text-[#5C564D]">
          <div className="flex items-center justify-center gap-2">
            <i className="fa-solid fa-leaf text-[#3A5F44]" />
            <span>วัตถุดิบท้องถิ่นในบางแท้</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <i className="fa-solid fa-award text-[#3A5F44]" />
            <span>มาตรฐานศูนย์นวัตกรรมอาหาร มรส.</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <i className="fa-solid fa-rotate text-[#3A5F44]" />
            <span>อัปเดตสต็อกเรียลไทม์</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <i className="fa-solid fa-bag-shopping text-[#3A5F44]" />
            <span>สั่งซื้อง่ายผ่าน Shopee Official</span>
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
              <div className="flex items-center justify-between pb-4 border-b border-[#ECE8E0]">
                <h3 className="text-lg font-serif font-bold text-[#3A5F44] flex items-center gap-2">
                  <i className="fa-solid fa-cart-shopping text-sm" />
                  <span>ตะกร้าสินค้า ({totalCartItems})</span>
                </h3>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  aria-label="ปิดตะกร้า"
                  className="w-8 h-8 rounded-full bg-[#F5F3EE] hover:bg-[#3A5F44] text-[#3A5F44] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <i className="fa-solid fa-xmark text-sm" />
                </button>
              </div>

              {cart.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <div className="w-14 h-14 rounded-full bg-[#F5F3EE] text-[#3A5F44] flex items-center justify-center mx-auto text-xl">
                    <i className="fa-solid fa-basket-shopping" />
                  </div>
                  <p className="text-sm font-semibold text-[#3A5F44]">ยังไม่มีสินค้าในตะกร้า</p>
                  <p className="text-xs text-[#7A7267] max-w-xs mx-auto leading-relaxed">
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
                        className="w-14 h-14 rounded object-cover border border-[#ECE8E0] shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-[#3A5F44] truncate">{item.name}</h4>
                        <p className="text-[11px] text-[#7A7267]">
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
                        className="text-xs text-[#9A9083] hover:text-red-600 p-1 cursor-pointer"
                        aria-label="ลบสินค้า"
                      >
                        <i className="fa-regular fa-trash-can" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-[#ECE8E0] space-y-3">
              <div className="flex items-center justify-between text-sm font-bold text-[#3A5F44]">
                <span>ยอดรวมทั้งหมด</span>
                <span>฿{totalCartPrice.toLocaleString()}</span>
              </div>
              <a
                href="https://th.shp.ee/efyRf2rf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-full bg-[#3A5F44] hover:bg-[#D9A58B] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <span>สั่งซื้อผ่าน Shopee เพลินใจ ในบาง</span>
                <i className="fa-solid fa-arrow-up-right-from-square text-[11px]" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Products;
