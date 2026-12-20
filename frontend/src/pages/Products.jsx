import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCT_CATEGORIES } from '../data/productsData.js';
import { fetchProducts, loadProductsSync } from '../services/dataStore.js';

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
    <div className="min-h-screen bg-[#FBFAF7] text-[#354539]">
      {/* ── 1. HERO BAND (Dark muted sage frame + clean cream showcase card) ── */}
      <section className="w-full bg-[#4A5D4E] py-8 sm:py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto rounded-xl sm:rounded-2xl overflow-hidden bg-[#F4F1EA] shadow-xl grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[340px] sm:min-h-[420px]">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-5 p-8 sm:p-12 lg:p-14 flex flex-col justify-center gap-5">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] uppercase text-[#6E7F71]">
              <i className="fa-solid fa-leaf text-[#8A9A8C]" />
              <span>ของฝากในบาง • SRU</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-serif font-bold text-[#2F3E33] leading-[1.18]">
              ผลิตภัณฑ์ชุมชน
              <span className="block font-normal text-[#5E6E61] mt-1">
                10 ต้นแบบจากในบาง
              </span>
            </h1>

            <p className="text-xs sm:text-sm text-[#766D61] leading-relaxed max-w-sm">
              คัดสรรจากวัตถุดิบท้องถิ่นลุ่มน้ำคลองร้อยสาย พัฒนาร่วมกับศูนย์ปฏิบัติการนวัตกรรมอาหาร มหาวิทยาลัยราชภัฏสุราษฎร์ธานี
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#product-catalog"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#4A5D4E] hover:bg-[#354539] text-white text-xs font-semibold tracking-wide transition-colors shadow-sm"
              >
                <span>เลือกชมสินค้า</span>
                <i className="fa-solid fa-arrow-right text-[10px]" />
              </a>

              {totalCartItems > 0 && (
                <button
                  type="button"
                  onClick={() => setIsCartOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#DCD7CC] text-[#354539] text-xs font-semibold hover:border-[#4A5D4E] transition-colors cursor-pointer"
                >
                  <i className="fa-solid fa-cart-shopping text-[11px]" />
                  <span>ตะกร้า ({totalCartItems})</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Full-bleed Product Showcase Photo */}
          <div className="lg:col-span-7 relative min-h-[240px] sm:min-h-[320px] bg-[#E8E4DA]">
            <img
              src="/images/products/product-12.jpg"
              alt="รวมผลิตภัณฑ์ต้นแบบ ของฝากในบาง"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute top-4 right-4 sm:top-6 sm:right-6 bg-white/95 backdrop-blur-xs px-4 py-1.5 rounded-full border border-[#DCD7CC] text-[11px] font-semibold text-[#354539] shadow-sm flex items-center gap-1.5">
              <i className="fa-solid fa-award text-[#B8924E]" />
              <span>มาตรฐาน มรส.</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. SHOP BY CATEGORY (Square image tiles + centered floating white pill) ── */}
      <section className="max-w-7xl mx-auto px-6 py-14 sm:py-16">
        <div className="flex items-end justify-between gap-4 mb-7">
          <div>
            <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#8E8475] block mb-1">
              SHOP BY CATEGORY
            </span>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#2F3E33]">
              หมวดหมู่ผลิตภัณฑ์
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className="text-xs font-semibold text-[#5E6E61] hover:text-[#2F3E33] transition-colors cursor-pointer"
          >
            ดูทั้งหมด →
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {PRODUCT_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`group relative aspect-square overflow-hidden bg-[#F1EEE7] transition-all cursor-pointer rounded-md ${
                  isActive ? 'ring-2 ring-[#4A5D4E] ring-offset-2 ring-offset-[#FBFAF7]' : 'hover:shadow-md'
                }`}
              >
                <img
                  src={cat.image}
                  alt={cat.label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
                <span
                  className={`absolute left-3 right-3 bottom-4 px-3 py-2 rounded-full text-[11px] font-semibold text-center shadow-sm transition-colors ${
                    isActive
                      ? 'bg-[#4A5D4E] text-white'
                      : 'bg-white/95 text-[#2F3E33] group-hover:bg-[#2F3E33] group-hover:text-white'
                  }`}
                >
                  {cat.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ── 3. PRODUCT CATALOG (Minimalist Artisan Cards — keeps Sold Out & live Admin sync) ── */}
      <section id="product-catalog" className="max-w-7xl mx-auto px-6 pb-16 scroll-mt-10">
        {/* Inline Category Tabs + Search */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5E0D5] pb-4 mb-10">
          <div className="flex flex-wrap items-center gap-5 sm:gap-6">
            {PRODUCT_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={`tab-${cat.id}`}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`text-xs sm:text-sm pb-1 -mb-[17px] border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'border-[#4A5D4E] text-[#2F3E33] font-bold'
                      : 'border-transparent text-[#8E8475] hover:text-[#2F3E33] font-medium'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-52">
              <i className="fa-solid fa-magnifying-glass text-[11px] text-[#9A9184] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ค้นหาสินค้า..."
                className="w-full pl-8 pr-3 py-1.5 rounded-full bg-white border border-[#E0DBD0] text-xs text-[#2F3E33] placeholder:text-[#9A9184] focus:outline-none focus:border-[#4A5D4E]"
              />
            </div>
            <span className="text-[11px] text-[#8E8475] whitespace-nowrap">
              {filteredProducts.length} รายการ
            </span>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center border border-[#E5E0D5]">
            <p className="text-sm text-[#8E8475]">ไม่พบสินค้าที่ค้นหา</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {filteredProducts.map((product) => {
              const isSoldOut = product.stock <= 0;
              return (
                <article key={product.id} className="group flex flex-col justify-between text-center">
                  <div>
                    <Link
                      to={`/products/${product.id}`}
                      className="block relative aspect-[4/4.3] overflow-hidden bg-[#F2EFE9] mb-4 rounded-md"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                          isSoldOut ? 'opacity-80 grayscale-[15%]' : ''
                        }`}
                      />

                      {/* Sold Out / Stock Badge */}
                      {isSoldOut ? (
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-sm bg-[#232323]/85 text-white text-[10px] font-semibold tracking-wider uppercase">
                          Sold Out
                        </span>
                      ) : (
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-sm bg-[#4A5D4E] text-white text-[10px] font-semibold">
                          คงเหลือ {product.stock} ชิ้น
                        </span>
                      )}
                    </Link>

                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8E8475] block">
                      {product.categoryLabel} • {product.weight}
                    </span>

                    <Link
                      to={`/products/${product.id}`}
                      className="block text-sm sm:text-[15px] font-semibold text-[#2F3E33] hover:text-[#5E6E61] transition-colors mt-1 leading-snug"
                    >
                      {product.name}
                    </Link>

                    <p className="text-[11px] text-[#8E8475] mt-1 line-clamp-1 max-w-xs mx-auto">
                      {product.desc}
                    </p>

                    <div className="mt-2 text-sm font-bold text-[#2F3E33]">
                      ฿{product.price}
                    </div>
                  </div>

                  <div className="mt-3.5">
                    {isSoldOut ? (
                      <button
                        type="button"
                        disabled
                        className="inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-full bg-[#EAE6DC] text-[#8E8475] text-[11px] font-semibold cursor-not-allowed"
                      >
                        <i className="fa-solid fa-ban text-[10px]" />
                        <span>Sold Out • สินค้าหมด</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleAddToCart(product)}
                        className="inline-flex items-center justify-center gap-1.5 px-6 py-2 rounded-full bg-[#4A5D4E] hover:bg-[#6E4C3A] text-white text-[11px] font-semibold transition-colors cursor-pointer"
                      >
                        <i className="fa-solid fa-cart-plus text-[10px]" />
                        <span>เพิ่มลงตะกร้า</span>
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* ── 4. CENTERED EDITORIAL STATEMENT ── */}
      <section className="max-w-3xl mx-auto px-6 py-12 text-center">
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#2F3E33]">
          คัดสรร<span className="border-b-2 border-[#B8924E]/60 pb-0.5 mx-1.5">ของฝากในบาง</span>จากภูมิปัญญาท้องถิ่น
        </h2>
        <p className="text-xs sm:text-sm text-[#766D61] leading-relaxed mt-4">
          ทุกผลิตภัณฑ์ถูกออกแบบและพัฒนาต่อยอดจากทรัพยากรธรรมชาติในลุ่มน้ำคลองร้อยสาย เพื่อสร้างรายได้กลับคืนสู่ชุมชนอย่างยั่งยืน
        </p>
      </section>

      {/* ── 5. FULL-WIDTH SPLIT BANNER (Warm dark brown left + photo right) ── */}
      <section className="w-full grid grid-cols-1 lg:grid-cols-2 mt-4">
        <div className="bg-[#5C4030] text-white p-10 sm:p-16 lg:p-20 flex flex-col justify-center items-start gap-4">
          <span className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase text-[#E6C7A8]">
            <i className="fa-solid fa-seedling" />
            <span>SRU Food Innovation</span>
          </span>
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold leading-snug">
            วัตถุดิบท้องถิ่น
            <br />
            ปลอดภัยได้มาตรฐาน
          </h3>
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed max-w-md">
            พัฒนาสูตร บรรจุภัณฑ์ และกระบวนการผลิตที่ได้มาตรฐานร่วมกับศูนย์ปฏิบัติการนวัตกรรมอาหาร มหาวิทยาลัยราชภัฏสุราษฎร์ธานี
          </p>
          <a
            href="#product-catalog"
            className="mt-2 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white text-[#5C4030] hover:bg-[#F4F1EA] text-xs font-bold transition-colors"
          >
            <span>ดูรายการสินค้า</span>
            <i className="fa-solid fa-arrow-right text-[10px]" />
          </a>
        </div>

        <div className="relative min-h-[260px] sm:min-h-[340px] bg-[#E8E4DA]">
          <img
            src="/images/products/product-10.jpg"
            alt="กล้วยอบคลุกโกโก้นิบส์"
            className="w-full h-full object-cover"
          />
          <span className="absolute bottom-5 right-6 font-serif italic text-3xl sm:text-4xl text-white/95 drop-shadow-md">
            Handmade
          </span>
        </div>
      </section>

      {/* ── 6. HORIZONTAL DARK SAGE BANNER (Shopee Official) ── */}
      <section className="max-w-7xl mx-auto px-6 py-14 sm:py-16">
        <div className="rounded-xl bg-[#4A5D4E] text-white px-6 sm:px-10 py-6 sm:py-7 flex flex-wrap items-center justify-between gap-6 shadow-md">
          <div className="space-y-1 max-w-md">
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#C9D6CB] block">
              Shopee Official
            </span>
            <h3 className="text-lg sm:text-2xl font-serif font-bold">
              สั่งซื้อผ่านช่องทาง Shopee เพลินใจ ในบาง
            </h3>
          </div>

          <div className="flex items-center gap-5">
            <img
              src="/images/products/product-1.jpg"
              alt="กุ้งกรอบสามรส"
              className="hidden sm:block w-16 h-16 rounded-full object-cover border-2 border-white/80 shadow-sm"
            />
            <a
              href="https://th.shp.ee/efyRf2rf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white text-[#2F3E33] hover:bg-[#F4F1EA] text-xs font-bold transition-colors whitespace-nowrap"
            >
              <span>เปิดร้าน Shopee</span>
              <i className="fa-solid fa-arrow-up-right-from-square text-[10px]" />
            </a>
          </div>
        </div>
      </section>

      {/* ── 7. EDITORIAL STATS BAND (Clean big numbers matching reference) ── */}
      <section className="max-w-4xl mx-auto px-6 pb-20 text-center">
        <div className="grid grid-cols-3 gap-6 border-t border-[#E5E0D5] pt-12">
          <div>
            <div className="text-3xl sm:text-5xl font-serif font-normal text-[#4A5D4E]">
              {products.length}
            </div>
            <p className="text-[11px] sm:text-xs text-[#766D61] mt-2">
              ผลิตภัณฑ์ต้นแบบ
            </p>
          </div>
          <div>
            <div className="text-3xl sm:text-5xl font-serif font-normal text-[#4A5D4E]">
              {inStockCount}
            </div>
            <p className="text-[11px] sm:text-xs text-[#766D61] mt-2">
              รายการพร้อมจำหน่าย
            </p>
          </div>
          <div>
            <div className="text-3xl sm:text-5xl font-serif font-normal text-[#4A5D4E]">
              100%
            </div>
            <p className="text-[11px] sm:text-xs text-[#766D61] mt-2">
              วัตถุดิบท้องถิ่นในบาง
            </p>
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
              <div className="flex items-center justify-between pb-4 border-b border-[#E5E0D5]">
                <h3 className="text-lg font-serif font-bold text-[#2F3E33] flex items-center gap-2">
                  <i className="fa-solid fa-cart-shopping text-sm" />
                  <span>ตะกร้าสินค้า ({totalCartItems})</span>
                </h3>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  aria-label="ปิดตะกร้า"
                  className="w-8 h-8 rounded-full bg-[#F4F1EA] hover:bg-[#4A5D4E] text-[#2F3E33] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <i className="fa-solid fa-xmark text-sm" />
                </button>
              </div>

              {cart.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <div className="w-14 h-14 rounded-full bg-[#F4F1EA] text-[#5E6E61] flex items-center justify-center mx-auto text-xl">
                    <i className="fa-solid fa-basket-shopping" />
                  </div>
                  <p className="text-sm font-semibold text-[#2F3E33]">
                    ยังไม่มีสินค้าในตะกร้า
                  </p>
                  <p className="text-xs text-[#766D61] max-w-xs mx-auto leading-relaxed">
                    ขณะนี้สินค้าทั้งหมดแสดงสถานะ Sold Out (รอเชื่อมต่อการเพิ่มสต็อกจากระบบแอดมิน)
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-[#ECEAE4] max-h-[60vh] overflow-y-auto mt-2">
                  {cart.map((item) => (
                    <div key={item.id} className="py-3.5 flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-14 rounded-lg object-cover border border-[#E0DBD0] shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-[#2F3E33] truncate">
                          {item.name}
                        </h4>
                        <p className="text-[11px] text-[#766D61]">
                          ฿{item.price} / {item.weight}
                        </p>
                        <div className="flex items-center gap-2 mt-1.5">
                          <button
                            type="button"
                            onClick={() => handleUpdateQty(item.id, -1)}
                            className="w-6 h-6 rounded-full border border-[#E0DBD0] text-xs flex items-center justify-center hover:bg-[#F4F1EA] cursor-pointer"
                          >
                            -
                          </button>
                          <span className="text-xs font-semibold w-5 text-center">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleUpdateQty(item.id, 1)}
                            className="w-6 h-6 rounded-full border border-[#E0DBD0] text-xs flex items-center justify-center hover:bg-[#F4F1EA] cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveFromCart(item.id)}
                        className="text-xs text-[#8E8475] hover:text-red-600 p-1 cursor-pointer"
                        aria-label="ลบสินค้า"
                      >
                        <i className="fa-regular fa-trash-can" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-[#E5E0D5] space-y-3">
              <div className="flex items-center justify-between text-sm font-bold text-[#2F3E33]">
                <span>ยอดรวมทั้งหมด</span>
                <span>฿{totalCartPrice.toLocaleString()}</span>
              </div>
              <a
                href="https://th.shp.ee/efyRf2rf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-full bg-[#4A5D4E] hover:bg-[#6E4C3A] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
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
