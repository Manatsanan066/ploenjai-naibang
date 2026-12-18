import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCT_CATEGORIES } from '../data/productsData.js';
import { fetchProducts, loadProductsSync } from '../services/dataStore.js';

function Products() {
  const [products, setProducts] = useState(() => loadProductsSync().filter((p) => p.is_visible !== false));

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
    <div className="min-h-screen bg-white text-[#3A5F44]">
      {/* ── Full-Width Product Showcase Banner at Top ── */}
      <section className="w-full relative mb-10">
        <div className="w-full h-[280px] sm:h-[380px] lg:h-[460px] overflow-hidden bg-[#FAF7F2] relative">
          <img
            src="/images/products/product-12.jpg"
            alt="รวมผลิตภัณฑ์ต้นแบบ ของฝากในบาง"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute bottom-4 left-6 bg-white/95 px-4 py-1.5 rounded-full border border-[#DCE3DA] text-xs font-semibold text-[#3A5F44] shadow-sm">
            10 ผลิตภัณฑ์ต้นแบบ • มาตรฐาน มรส.
          </div>
        </div>
      </section>

      {/* ── Featured Categories Row ── */}
      <section className="max-w-7xl mx-auto px-6 pb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#3A5F44]">
            หมวดหมู่ผลิตภัณฑ์
          </h2>
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className="text-xs font-semibold text-[#6E8E77] hover:text-[#3A5F44] transition-colors cursor-pointer"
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
                className={`rounded-2xl p-3.5 border text-left transition-all cursor-pointer flex flex-col items-center text-center gap-2.5 ${
                  isActive
                    ? 'bg-[#3A5F44] text-white border-[#3A5F44] shadow-md'
                    : 'bg-[#FAF7F2] hover:bg-white text-[#3A5F44] border-[#DCE3DA] hover:shadow-sm'
                }`}
              >
                <div className="w-16 h-16 rounded-2xl overflow-hidden bg-white border border-[#DCE3DA] shrink-0">
                  <img
                    src={cat.image}
                    alt={cat.label}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-xs font-semibold leading-snug">{cat.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ── 2 Highlight Promo Cards matching Wireframe ── */}
      <section className="max-w-7xl mx-auto px-6 pb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-[#F4F6F1] border border-[#DCE3DA] p-6 sm:p-8 flex items-center justify-between gap-4 overflow-hidden">
            <div className="space-y-3 max-w-xs">
              <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white text-[#6E8E77] border border-[#DCE3DA]">
                SRU Food Innovation
              </span>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#3A5F44] leading-snug">
                วัตถุดิบท้องถิ่น
                <br />
                ปลอดภัยได้มาตรฐาน
              </h3>
              <a
                href="#product-catalog"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#3A5F44] text-white text-xs font-semibold hover:bg-[#2D4732] transition-colors"
              >
                <span>ดูรายการสินค้า</span>
                <i className="fa-solid fa-arrow-right text-[10px]" />
              </a>
            </div>
            <img
              src="/images/products/product-10.jpg"
              alt="กล้วยอบคลุกโกโก้นิบส์"
              className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl object-cover border-2 border-white shadow-sm shrink-0"
            />
          </div>

          <div className="rounded-3xl bg-[#FAF7F2] border border-[#DCE3DA] p-6 sm:p-8 flex items-center justify-between gap-4 overflow-hidden">
            <div className="space-y-3 max-w-xs">
              <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#EE4D2D]/10 text-[#EE4D2D] border border-[#EE4D2D]/20">
                Shopee Official
              </span>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#3A5F44] leading-snug">
                สั่งซื้อผ่านช่องทาง
                <br />
                Shopee เพลินใจ ในบาง
              </h3>
              <a
                href="https://th.shp.ee/efyRf2rf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#EE4D2D] text-white text-xs font-semibold hover:opacity-90 transition-opacity"
              >
                <span>เปิดร้าน Shopee</span>
                <i className="fa-solid fa-arrow-up-right-from-square text-[10px]" />
              </a>
            </div>
            <img
              src="/images/products/product-1.jpg"
              alt="กุ้งกรอบสามรส"
              className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl object-cover border-2 border-white shadow-sm shrink-0"
            />
          </div>
        </div>
      </section>

      {/* ── Featured Products Grid (3 columns: 3-3-3-1, Sold Out state until Admin adds stock) ── */}
      <section id="product-catalog" className="bg-[#F4F6F1] py-16 px-6 border-t border-[#E2E4D9]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-[11px] font-bold tracking-[0.2em] text-[#6E8E77] uppercase block mb-1">
                PRODUCTS • 10 ITEMS
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#3A5F44]">
                ผลิตภัณฑ์ต้นแบบทั้งหมด
              </h2>
            </div>
            <span className="text-xs text-[#8B7C6A]">
              แสดง {filteredProducts.length} รายการ
            </span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-[#DCE3DA]">
              <p className="text-sm text-[#8B7C6A]">ไม่พบสินค้าที่ค้นหา</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => {
                const isSoldOut = product.stock <= 0;
                return (
                  <article
                    key={product.id}
                    className="bg-white rounded-3xl p-4 border border-[#DCE3DA] shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      <Link
                        to={`/products/${product.id}`}
                        className="block relative aspect-square rounded-2xl overflow-hidden bg-[#FAF7F2] mb-3.5 border border-[#EAECE8] group"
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
                          <span className="absolute top-2.5 left-2.5 px-3 py-1 rounded-full bg-neutral-900/85 text-white text-[10px] font-bold tracking-wider uppercase shadow-sm">
                            Sold Out • สินค้าหมด
                          </span>
                        ) : (
                          <span className="absolute top-2.5 left-2.5 px-3 py-1 rounded-full bg-[#3A5F44] text-white text-[10px] font-bold shadow-sm">
                            คงเหลือ {product.stock} ชิ้น
                          </span>
                        )}
                      </Link>

                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#6E8E77] block">
                        {product.categoryLabel} • {product.weight}
                      </span>
                      <Link
                        to={`/products/${product.id}`}
                        className="block text-sm sm:text-base font-bold text-[#3A5F44] hover:text-[#6E8E77] transition-colors mt-1 leading-snug"
                      >
                        {product.name}
                      </Link>
                      <p className="text-[11px] text-[#8B7C6A] mt-1 leading-relaxed line-clamp-2">
                        {product.desc}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#ECEAE4] flex items-center justify-between gap-2">
                      <div>
                        <span className="text-base font-bold text-[#3A5F44]">
                          ฿{product.price}
                        </span>
                      </div>

                      {isSoldOut ? (
                        <button
                          type="button"
                          disabled
                          className="px-3.5 py-2 rounded-full bg-[#E2E4D9] text-[#8B7C6A] text-[11px] font-semibold cursor-not-allowed flex items-center gap-1.5"
                        >
                          <i className="fa-solid fa-ban text-[10px]" />
                          <span>Sold Out</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleAddToCart(product)}
                          className="px-4 py-2 rounded-full bg-[#3A5F44] hover:bg-[#D9A58B] text-white text-[11px] font-semibold transition-colors cursor-pointer flex items-center gap-1.5 shadow-xs"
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
              <div className="flex items-center justify-between pb-4 border-b border-[#E2E4D9]">
                <h3 className="text-lg font-serif font-bold text-[#3A5F44] flex items-center gap-2">
                  <i className="fa-solid fa-cart-shopping text-sm" />
                  <span>ตะกร้าสินค้า ({totalCartItems})</span>
                </h3>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  aria-label="ปิดตะกร้า"
                  className="w-8 h-8 rounded-full bg-[#FAF7F2] hover:bg-[#3A5F44] text-[#3A5F44] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <i className="fa-solid fa-xmark text-sm" />
                </button>
              </div>

              {cart.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <div className="w-14 h-14 rounded-full bg-[#FAF7F2] text-[#6E8E77] flex items-center justify-center mx-auto text-xl">
                    <i className="fa-solid fa-basket-shopping" />
                  </div>
                  <p className="text-sm font-semibold text-[#3A5F44]">
                    ยังไม่มีสินค้าในตะกร้า
                  </p>
                  <p className="text-xs text-[#8B7C6A] max-w-xs mx-auto leading-relaxed">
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
                        className="w-14 h-14 rounded-xl object-cover border border-[#DCE3DA] shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-[#3A5F44] truncate">
                          {item.name}
                        </h4>
                        <p className="text-[11px] text-[#8B7C6A]">
                          ฿{item.price} / {item.weight}
                        </p>
                        <div className="flex items-center gap-2 mt-1.5">
                          <button
                            type="button"
                            onClick={() => handleUpdateQty(item.id, -1)}
                            className="w-6 h-6 rounded-full border border-[#DCE3DA] text-xs flex items-center justify-center hover:bg-[#FAF7F2] cursor-pointer"
                          >
                            -
                          </button>
                          <span className="text-xs font-semibold w-5 text-center">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleUpdateQty(item.id, 1)}
                            className="w-6 h-6 rounded-full border border-[#DCE3DA] text-xs flex items-center justify-center hover:bg-[#FAF7F2] cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveFromCart(item.id)}
                        className="text-xs text-[#8B7C6A] hover:text-red-600 p-1 cursor-pointer"
                        aria-label="ลบสินค้า"
                      >
                        <i className="fa-regular fa-trash-can" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-[#E2E4D9] space-y-3">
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
