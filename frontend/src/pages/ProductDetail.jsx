import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchProducts, loadProductsSync } from '../services/dataStore.js';

function ProductDetail() {
  const { id } = useParams();

  const [products, setProducts] = useState(() => loadProductsSync());

  useEffect(() => {
    const sync = () => setProducts(loadProductsSync());
    fetchProducts().then(setProducts);
    window.addEventListener('ploenjai:data-updated', sync);
    return () => window.removeEventListener('ploenjai:data-updated', sync);
  }, []);

  const product = products.find((p) => p.id === id) || products[0];
  const gallery = product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [relatedOffset, setRelatedOffset] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setSelectedImageIdx(0);
    setQty(1);
    setActiveTab('description');
  }, [id]);

  const isSoldOut = product.stock <= 0;
  const otherProducts = products.filter((p) => p.id !== product.id);
  const visibleRelated = Array.from({ length: 4 }, (_, i) => otherProducts[(relatedOffset + i) % otherProducts.length]);

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-white text-[#3A5F44]">
      {/* ── Breadcrumb ── */}
      <div className="border-b border-[#E2E4D9] bg-[#FAF7F2]/60 py-3.5 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center gap-2 text-xs text-[#8B7C6A]">
          <Link to="/" className="hover:text-[#C88D1E] transition-colors">
            หน้าแรก
          </Link>
          <span>/</span>
          <Link to="/products" className="hover:text-[#C88D1E] transition-colors">
            ผลิตภัณฑ์
          </Link>
          <span>/</span>
          <span className="text-[#3A5F44] font-semibold truncate">{product.name}</span>
        </div>
      </div>

      {/* ── Main Product Showcase (Left Thumbnails + Big Image | Right Details) ── */}
      <section className="max-w-7xl mx-auto px-6 py-10 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Vertical Thumbnails + Main Image (7 cols) */}
          <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
            {/* Thumbnails */}
            <div className="flex sm:flex-col gap-3 shrink-0 overflow-x-auto sm:overflow-visible pb-1 sm:pb-0">
              {gallery.map((imgSrc, idx) => (
                <button
                  key={`${product.id}-thumb-${idx}`}
                  type="button"
                  onClick={() => setSelectedImageIdx(idx)}
                  className={`w-20 h-20 rounded-2xl overflow-hidden border-2 bg-[#FAF7F2] shrink-0 cursor-pointer transition-all ${
                    selectedImageIdx === idx
                      ? 'border-[#3A5F44] shadow-sm'
                      : 'border-[#DCE3DA] opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={imgSrc}
                    alt={`${product.name} ภาพที่ ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>

            {/* Main Large Product Image */}
            <div className="flex-1 min-w-0 w-full">
              <div className="w-full aspect-square rounded-3xl overflow-hidden bg-[#FAF7F2] border border-[#DCE3DA] shadow-sm relative">
                <img
                  src={gallery[selectedImageIdx] || product.image}
                  alt={product.name}
                  className={`w-full h-full object-cover object-center ${isSoldOut ? 'opacity-85' : ''}`}
                />
                {isSoldOut ? (
                  <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-neutral-900/85 text-white text-xs font-bold tracking-wider uppercase shadow-sm">
                    Sold Out • สินค้าหมด
                  </span>
                ) : (
                  <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-[#3A5F44] text-white text-xs font-bold shadow-sm">
                    มีสินค้า ({product.stock} ชิ้น)
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Right: Product Info & Actions (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#6E8E77] block">
                {product.categoryLabel}
              </span>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#3A5F44] mt-1 leading-snug">
                {product.name}
              </h1>
              <p className="text-xs text-[#8B7C6A] mt-0.5">{product.engName}</p>

              {/* Star Rating */}
              <div className="flex items-center gap-2 mt-2.5">
                <div className="flex items-center gap-0.5 text-amber-400 text-xs">
                  <i className="fa-solid fa-star" />
                  <i className="fa-solid fa-star" />
                  <i className="fa-solid fa-star" />
                  <i className="fa-solid fa-star" />
                  <i className="fa-solid fa-star" />
                </div>
                <span className="text-xs text-[#8B7C6A]">ผลิตภัณฑ์ต้นแบบ มรส.</span>
              </div>
            </div>

            {/* Price */}
            <div className="text-3xl font-bold text-[#3A5F44] pt-1">
              ฿{product.price}
            </div>

            {/* Spec Table Lines matching wireframe */}
            <div className="divide-y divide-[#ECEAE4] border-y border-[#ECEAE4] text-xs sm:text-sm">
              <div className="py-3 flex items-center justify-between gap-4">
                <span className="text-[#8B7C6A]">ปริมาณ / น้ำหนักสุทธิ</span>
                <span className="font-semibold text-[#3A5F44]">{product.weight}</span>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <span className="text-[#8B7C6A]">สถานะสินค้า</span>
                {isSoldOut ? (
                  <span className="font-bold text-red-600">Sold Out (สินค้าหมดชั่วคราว)</span>
                ) : (
                  <span className="font-semibold text-[#3A5F44]">พร้อมส่ง {product.stock} ชิ้น</span>
                )}
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <span className="text-[#8B7C6A]">รหัสสินค้า (SKU)</span>
                <span className="font-mono text-xs text-[#3A5F44]">{product.sku}</span>
              </div>
            </div>

            {/* Quantity & Add to Cart Row */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="inline-flex items-center border border-[#DCE3DA] rounded-full bg-[#FAF7F2] px-2 py-1">
                <button
                  type="button"
                  disabled={isSoldOut}
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[#3A5F44] hover:bg-white disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  −
                </button>
                <span className="w-8 text-center text-sm font-bold text-[#3A5F44]">
                  {qty}
                </span>
                <button
                  type="button"
                  disabled={isSoldOut}
                  onClick={() => setQty((q) => Math.min(Math.max(product.stock, 1), q + 1))}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[#3A5F44] hover:bg-white disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  +
                </button>
              </div>

              {isSoldOut ? (
                <button
                  type="button"
                  disabled
                  className="flex-1 min-w-[180px] py-3.5 px-6 rounded-full bg-[#E2E4D9] text-[#8B7C6A] text-xs sm:text-sm font-semibold cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <i className="fa-solid fa-ban text-xs" />
                  <span>Sold Out • สินค้าหมด</span>
                </button>
              ) : (
                <button
                  type="button"
                  className="flex-1 min-w-[180px] py-3.5 px-6 rounded-full bg-[#3A5F44] hover:bg-[#C88D1E] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-md"
                >
                  <i className="fa-solid fa-cart-plus text-xs" />
                  <span>เพิ่มลงตะกร้า</span>
                </button>
              )}
            </div>

            <a
              href="https://th.shp.ee/efyRf2rf"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-6 rounded-full border border-[#EE4D2D]/30 bg-[#EE4D2D]/5 hover:bg-[#C88D1E] hover:border-[#C88D1E] text-[#EE4D2D] hover:text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <i className="fa-solid fa-bag-shopping" />
              <span>สั่งซื้อผ่านร้าน Shopee เพลินใจ ในบาง</span>
            </a>

            {/* Share Row */}
            <div className="flex items-center gap-3 pt-2 text-xs text-[#8B7C6A]">
              <span className="font-semibold uppercase tracking-wider text-[11px]">SHARE ON:</span>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="แชร์ไป Facebook"
                className="w-8 h-8 rounded-full bg-[#FAF7F2] hover:bg-[#C88D1E] hover:border-[#C88D1E] text-[#3A5F44] hover:text-white border border-[#DCE3DA] flex items-center justify-center transition-colors"
              >
                <i className="fa-brands fa-facebook-f text-xs" />
              </a>
              <button
                type="button"
                onClick={handleCopyLink}
                className="px-3 py-1.5 rounded-full bg-[#FAF7F2] hover:bg-[#C88D1E] hover:border-[#C88D1E] text-[#3A5F44] hover:text-white border border-[#DCE3DA] text-[11px] font-medium transition-colors cursor-pointer"
              >
                {copied ? 'คัดลอกลิงก์แล้ว ✓' : 'คัดลอกลิงก์'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Description Tabs + Additional Information ── */}
      <section className="max-w-7xl mx-auto px-6 py-10 border-t border-[#E2E4D9]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Tabs (8 cols) */}
          <div className="lg:col-span-8">
            <div className="flex items-center gap-6 border-b border-[#E2E4D9] mb-6">
              <button
                type="button"
                onClick={() => setActiveTab('description')}
                className={`pb-3 text-sm font-bold border-b-2 transition-colors cursor-pointer ${
                  activeTab === 'description'
                    ? 'border-[#3A5F44] text-[#3A5F44]'
                    : 'border-transparent text-[#8B7C6A] hover:text-[#C88D1E]'
                }`}
              >
                รายละเอียดสินค้า
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('reviews')}
                className={`pb-3 text-sm font-bold border-b-2 transition-colors cursor-pointer ${
                  activeTab === 'reviews'
                    ? 'border-[#3A5F44] text-[#3A5F44]'
                    : 'border-transparent text-[#8B7C6A] hover:text-[#C88D1E]'
                }`}
              >
                จุดเด่นผลิตภัณฑ์
              </button>
            </div>

            {activeTab === 'description' ? (
              <div className="space-y-4 text-sm text-[#8B7C6A] leading-relaxed">
                <p>{product.desc}</p>
                <p className="font-semibold text-[#3A5F44] pt-2">รายละเอียดผลิตภัณฑ์:</p>
                <ul className="list-disc pl-5 space-y-1.5">
                  {product.highlights.map((hl) => (
                    <li key={hl}>{hl}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="space-y-3 text-sm text-[#8B7C6A] leading-relaxed bg-[#FAF7F2] p-5 rounded-2xl border border-[#E2E4D9]">
                <p className="font-semibold text-[#3A5F44]">
                  ผลิตภัณฑ์ต้นแบบภายใต้โครงการ “เพลินใจ ในบาง”
                </p>
                <p>
                  พัฒนาและยกระดับมาตรฐานอาหารปลอดภัยร่วมกับ {product.producer} เพื่อสร้างรายได้หมุนเวียนให้แก่ชุมชนริมคลองร้อยสาย จังหวัดสุราษฎร์ธานี
                </p>
              </div>
            )}
          </div>

          {/* Right: Additional Information (4 cols) */}
          <div className="lg:col-span-4 bg-[#FAF7F2] rounded-3xl p-6 border border-[#DCE3DA] h-fit">
            <h3 className="text-base font-serif font-bold text-[#3A5F44] mb-4">
              ข้อมูลเพิ่มเติม
            </h3>
            <div className="space-y-3.5 text-xs">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#6E8E77] block">
                  ปริมาณสุทธิ
                </span>
                <span className="text-sm font-semibold text-[#3A5F44]">{product.weight}</span>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#6E8E77] block">
                  การเก็บรักษา
                </span>
                <span className="text-sm text-[#8B7C6A]">{product.storage}</span>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#6E8E77] block">
                  แหล่งผลิต
                </span>
                <span className="text-sm text-[#8B7C6A]">{product.producer}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── You may also like (Related Products Carousel) ── */}
      <section className="bg-[#FAF7F2]/70 border-t border-[#E2E4D9] py-14 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between gap-4 mb-8">
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#3A5F44]">
              สินค้าแนะนำอื่น ๆ
            </h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setRelatedOffset((prev) => (prev - 1 + otherProducts.length) % otherProducts.length)}
                aria-label="สินค้าก่อนหน้า"
                className="w-9 h-9 rounded-full border border-[#DCE3DA] bg-white hover:bg-[#C88D1E] text-[#3A5F44] hover:text-white hover:border-[#C88D1E] flex items-center justify-center transition-colors cursor-pointer"
              >
                <i className="fa-solid fa-chevron-left text-xs" />
              </button>
              <button
                type="button"
                onClick={() => setRelatedOffset((prev) => (prev + 1) % otherProducts.length)}
                aria-label="สินค้าถัดไป"
                className="w-9 h-9 rounded-full border border-[#DCE3DA] bg-white hover:bg-[#C88D1E] text-[#3A5F44] hover:text-white hover:border-[#C88D1E] flex items-center justify-center transition-colors cursor-pointer"
              >
                <i className="fa-solid fa-chevron-right text-xs" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {visibleRelated.map((item) => (
              <Link
                key={item.id}
                to={`/products/${item.id}`}
                className="bg-white rounded-3xl p-4 border border-[#DCE3DA] shadow-xs hover:shadow-md transition-all group block"
              >
                <div className="aspect-square rounded-2xl overflow-hidden bg-[#FAF7F2] mb-3 border border-[#EAECE8]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#3A5F44] leading-snug group-hover:text-[#C88D1E] transition-colors">
                    {item.name}
                  </h3>
                  <span className="text-sm font-bold text-[#3A5F44] shrink-0">
                    ฿{item.price}
                  </span>
                </div>
                <p className="text-[11px] text-[#8B7C6A] mt-1">{item.weight}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default ProductDetail;
