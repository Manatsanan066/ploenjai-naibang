import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCT_CATEGORIES } from '../data/productsData';
import {
  adminLogin,
  adminLogout,
  changeAdminPassword,
  createPlace,
  createProduct,
  deletePlace,
  deleteProduct,
  fetchPlaces,
  fetchProducts,
  fetchTambons,
  getAdminSession,
  loadPlacesSync,
  loadProductsSync,
  loadTambonsSync,
  updatePlace,
  updateProduct,
  updateTambon,
  uploadImageFile,
} from '../services/dataStore';

const TAMBON_OPTIONS = [
  { id: 'all', name: 'ทุกตำบล / ส่วนกลาง' },
  { id: 'bangbaimai', name: 'ตำบลบางใบไม้' },
  { id: 'bangsai', name: 'ตำบลบางไทร' },
  { id: 'bangpho', name: 'ตำบลบางโพธิ์' },
  { id: 'bangchana', name: 'ตำบลบางชนะ' },
  { id: 'khlongnoi', name: 'ตำบลคลองน้อย' },
  { id: 'khlongchanak', name: 'ตำบลคลองฉนาก' },
  { id: 'watpradu', name: 'ตำบลวัดประดู่' },
];

const EMPTY_PRODUCT = {
  name: '',
  engName: '',
  nameEn: '',
  category: 'snack',
  categoryLabel: 'ขนมและของว่าง',
  tambon_id: 'bangbaimai',
  price: 100,
  weight: '50 กรัม',
  stock: 10,
  shopUrl: 'https://shopee.co.th',
  desc: '',
  description: '',
  image: '/images/products/pd-01-main.jpg',
  is_visible: true,
};

const EMPTY_PLACE = {
  spot_number: '',
  tambon_id: 'bangbaimai',
  name: '',
  description: '',
  x: 50,
  y: 50,
  image: '',
  youtube_url: '',
};

function Toast({ toast, onClose }) {
  if (!toast) return null;
  const isErr = toast.type === 'error';
  return (
    <div
      className={`fixed bottom-5 right-5 z-[100] flex items-center gap-3 px-4 py-3 rounded-2xl shadow-xl border text-sm font-medium transition-all ${
        isErr
          ? 'bg-rose-50 border-rose-200 text-rose-700'
          : 'bg-[#3A5F44] border-[#2D4732] text-white'
      }`}
    >
      <i className={`fa-solid ${isErr ? 'fa-circle-exclamation' : 'fa-circle-check'}`} />
      <span>{toast.message}</span>
      <button type="button" onClick={onClose} className="opacity-70 hover:opacity-100 ml-1 cursor-pointer">
        <i className="fa-solid fa-xmark" />
      </button>
    </div>
  );
}

function ConfirmDeleteModal({ target, onCancel, onConfirm, busy }) {
  if (!target) return null;
  return (
    <div className="fixed inset-0 z-[90] bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100">
        <div className="w-11 h-11 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center mb-4">
          <i className="fa-solid fa-triangle-exclamation text-lg" />
        </div>
        <h3 className="text-base font-bold text-slate-800">ยืนยันการลบข้อมูล</h3>
        <p className="text-sm text-slate-500 mt-1.5 leading-relaxed">
          คุณต้องการลบ <span className="font-semibold text-slate-800">"{target.label}"</span> ออกจากระบบใช่หรือไม่?
          การดำเนินการนี้ไม่สามารถย้อนกลับได้
        </p>
        <div className="mt-6 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            disabled={busy}
            className="px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            ยกเลิก
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={busy}
            className="px-5 py-2 rounded-xl text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white shadow-sm disabled:opacity-50 cursor-pointer"
          >
            {busy ? 'กำลังลบ...' : 'ยืนยันลบ'}
          </button>
        </div>
      </div>
    </div>
  );
}

function ChangePasswordModal({ open, onClose, onNotify }) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [busy, setBusy] = useState(false);

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      onNotify('รหัสผ่านใหม่ทั้งสองช่องไม่ตรงกัน', 'error');
      return;
    }
    setBusy(true);
    try {
      const res = await changeAdminPassword(currentPassword, newPassword);
      onNotify(res?.message || 'เปลี่ยนรหัสผ่านเรียบร้อยแล้ว');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      onClose();
    } catch (err) {
      onNotify(err.message || 'เปลี่ยนรหัสผ่านไม่สำเร็จ', 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[90] bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-bold text-slate-800">เปลี่ยนรหัสผ่านเจ้าหน้าที่</h3>
          <button type="button" onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-400 cursor-pointer">
            <i className="fa-solid fa-xmark" />
          </button>
        </div>
        <div className="space-y-3.5 text-sm">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">รหัสผ่านปัจจุบัน</label>
            <input
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#3A5F44]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">รหัสผ่านใหม่ (อย่างน้อย 6 ตัวอักษร)</label>
            <input
              type="password"
              required
              minLength={6}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#3A5F44]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">ยืนยันรหัสผ่านใหม่</label>
            <input
              type="password"
              required
              minLength={6}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#3A5F44]"
            />
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 text-slate-600 cursor-pointer">
            ยกเลิก
          </button>
          <button
            type="submit"
            disabled={busy}
            className="px-5 py-2 rounded-xl text-xs font-semibold bg-[#3A5F44] hover:bg-[#2D4732] text-white cursor-pointer"
          >
            {busy ? 'กำลังบันทึก...' : 'บันทึกรหัสผ่านใหม่'}
          </button>
        </div>
      </form>
    </div>
  );
}

function Admin() {
  const [session, setSession] = useState(() => getAdminSession());
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginErr, setLoginErr] = useState('');
  const [loginBusy, setLoginBusy] = useState(false);

  const [tab, setTab] = useState('products');
  const [products, setProducts] = useState(() => loadProductsSync());
  const [places, setPlaces] = useState(() => loadPlacesSync());
  const [tambons, setTambons] = useState(() => loadTambonsSync());

  const [toast, setToast] = useState(null);
  const [showPwdModal, setShowPwdModal] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteBusy, setDeleteBusy] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Filters
  const [prodSearch, setProdSearch] = useState('');
  const [prodTambonFilter, setProdTambonFilter] = useState('all');
  const [placeSearch, setPlaceSearch] = useState('');
  const [placeTambonFilter, setPlaceTambonFilter] = useState('all');

  // Modals
  const [productModal, setProductModal] = useState(null);
  const [productSaving, setProductSaving] = useState(false);
  const [placeModal, setPlaceModal] = useState(null);
  const [placeSaving, setPlaceSaving] = useState(false);
  const [tambonModal, setTambonModal] = useState(null);
  const [tambonSaving, setTambonSaving] = useState(false);

  const notify = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast((cur) => (cur?.message === message ? null : cur)), 3500);
  };

  useEffect(() => {
    if (!session) return;
    fetchProducts().then(setProducts);
    fetchPlaces().then(setPlaces);
    fetchTambons().then(setTambons);
  }, [session]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginErr('');
    setLoginBusy(true);
    try {
      const s = await adminLogin(username, password);
      setSession(s);
      setPassword('');
      notify('เข้าสู่ระบบสำเร็จ');
    } catch (err) {
      setLoginErr(err.message || 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง');
    } finally {
      setLoginBusy(false);
    }
  };

  const handleLogout = async () => {
    await adminLogout();
    setSession(null);
  };

  const filteredProducts = useMemo(() => {
    const q = prodSearch.trim().toLowerCase();
    return products.filter((p) => {
      const matchTambon = prodTambonFilter === 'all' || p.tambon_id === prodTambonFilter;
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        (p.engName || p.nameEn || '').toLowerCase().includes(q) ||
        (p.sku || '').toLowerCase().includes(q);
      return matchTambon && matchQ;
    });
  }, [products, prodSearch, prodTambonFilter]);

  const filteredPlaces = useMemo(() => {
    const q = placeSearch.trim().toLowerCase();
    return places.filter((s) => {
      const matchTambon =
        placeTambonFilter === 'all' || s.tambon === placeTambonFilter || s.tambon_id === placeTambonFilter;
      const matchQ = !q || s.name.toLowerCase().includes(q) || (s.desc || '').toLowerCase().includes(q);
      return matchTambon && matchQ;
    });
  }, [places, placeSearch, placeTambonFilter]);

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    if (!productModal) return;
    setProductSaving(true);
    try {
      const d = productModal.data;
      if (productModal.mode === 'create') {
        await createProduct(d);
        notify('เพิ่มสินค้าใหม่เรียบร้อยแล้ว');
      } else {
        await updateProduct(d.id, d);
        notify('บันทึกการแก้ไขสินค้าเรียบร้อยแล้ว');
      }
      setProducts(loadProductsSync());
      setProductModal(null);
    } catch (err) {
      notify(err.message || 'บันทึกสินค้าไม่สำเร็จ', 'error');
    } finally {
      setProductSaving(false);
    }
  };

  const handleQuickStock = async (prod, delta) => {
    const nextStock = Math.max(0, Number(prod.stock || 0) + delta);
    await updateProduct(prod.id, { stock: nextStock });
    setProducts(loadProductsSync());
  };

  const handleToggleVisibility = async (prod) => {
    await updateProduct(prod.id, { is_visible: !prod.is_visible });
    setProducts(loadProductsSync());
    notify(!prod.is_visible ? 'เปิดแสดงสินค้าบนหน้าเว็บแล้ว' : 'ซ่อนสินค้าชั่วคราวแล้ว');
  };

  const handleSavePlace = async (e) => {
    e.preventDefault();
    if (!placeModal) return;
    setPlaceSaving(true);
    try {
      const d = placeModal.data;
      if (placeModal.mode === 'create') {
        await createPlace(d);
        notify('เพิ่มจุดเช็กอินใหม่เรียบร้อยแล้ว');
      } else {
        await updatePlace(d.id, d);
        notify('บันทึกข้อมูลจุดเช็กอินเรียบร้อยแล้ว');
      }
      setPlaces(loadPlacesSync());
      setPlaceModal(null);
    } catch (err) {
      notify(err.message || 'บันทึกจุดเช็กอินไม่สำเร็จ', 'error');
    } finally {
      setPlaceSaving(false);
    }
  };

  const handleSaveTambon = async (e) => {
    e.preventDefault();
    if (!tambonModal) return;
    setTambonSaving(true);
    try {
      await updateTambon(tambonModal.id, tambonModal);
      setTambons(loadTambonsSync());
      setTambonModal(null);
      notify('อัปเดตข้อมูลตำบลเรียบร้อยแล้ว');
    } catch (err) {
      notify(err.message || 'อัปเดตข้อมูลตำบลไม่สำเร็จ', 'error');
    } finally {
      setTambonSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleteBusy(true);
    try {
      if (deleteTarget.kind === 'product') {
        await deleteProduct(deleteTarget.id);
        setProducts(loadProductsSync());
        notify('ลบสินค้าเรียบร้อยแล้ว');
      } else if (deleteTarget.kind === 'place') {
        await deletePlace(deleteTarget.id);
        setPlaces(loadPlacesSync());
        notify('ลบจุดเช็กอินเรียบร้อยแล้ว');
      }
      setDeleteTarget(null);
    } catch (err) {
      notify(err.message || 'ลบข้อมูลไม่สำเร็จ', 'error');
    } finally {
      setDeleteBusy(false);
    }
  };

  const handleImageUpload = async (file, onUrl) => {
    if (!file) return;
    try {
      const url = await uploadImageFile(file);
      onUrl(url);
      notify('อัปโหลดรูปภาพเรียบร้อยแล้ว');
    } catch (err) {
      notify(err.message || 'อัปโหลดรูปภาพไม่สำเร็จ', 'error');
    }
  };

  // ── Login Screen (Clean White SaaS Style) ──
  if (!session) {
    return (
      <div className="min-h-[82vh] bg-[#F6F7F9] flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md bg-white rounded-3xl p-8 shadow-[0_12px_40px_rgba(15,23,42,0.06)] border border-slate-100">
          <div className="text-center mb-6">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-[#3A5F44] text-white flex items-center justify-center shadow-sm mb-4">
              <i className="fa-solid fa-leaf text-xl" />
            </div>
            <p className="text-[11px] font-bold tracking-[0.2em] text-slate-400 uppercase">
              SRU NAI BANG • ADMIN
            </p>
            <h1 className="text-2xl font-bold text-slate-800 mt-1">ระบบจัดการหลังบ้าน</h1>
            <p className="text-xs text-slate-400 mt-1">สำหรับเจ้าหน้าที่โครงการเพลินใจ ในบาง</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">ชื่อผู้ใช้ หรือ อีเมล</label>
              <input
                type="text"
                required
                placeholder="admin หรือ admin@sru.ac.th"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:bg-white focus:border-[#3A5F44]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">รหัสผ่าน</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:bg-white focus:border-[#3A5F44]"
              />
            </div>

            {loginErr && (
              <div className="text-xs text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5 flex items-center gap-2">
                <i className="fa-solid fa-circle-exclamation" />
                <span>{loginErr}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loginBusy}
              className="w-full py-3 rounded-xl bg-[#3A5F44] hover:bg-[#2D4732] text-white text-sm font-semibold shadow-sm transition-colors disabled:opacity-50 cursor-pointer"
            >
              {loginBusy ? 'กำลังตรวจสอบ...' : 'เข้าสู่ระบบเจ้าหน้าที่'}
            </button>
          </form>

          <div className="mt-5 pt-4 border-t border-slate-100 text-center text-[11px] text-slate-400">
            <p>
              บัญชีทดสอบเริ่มต้น:{' '}
              <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-700 font-semibold">admin</code>{' '}
              /{' '}
              <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-700 font-semibold">admin1234</code>
            </p>
          </div>
        </div>
      </div>
    );
  }

  const inStockCount = products.filter((p) => Number(p.stock) > 0 && p.is_visible).length;

  const navItems = [
    { id: 'dashboard', label: 'ภาพรวมระบบ', icon: 'fa-grip' },
    { id: 'products', label: 'ผลิตภัณฑ์ชุมชน', icon: 'fa-bag-shopping', badge: products.length },
    { id: 'places', label: 'จุดเช็กอิน', icon: 'fa-map-location-dot', badge: places.length },
    { id: 'tambons', label: 'ข้อมูลตำบล', icon: 'fa-landmark', badge: tambons.length },
  ];

  const activeSearchValue = tab === 'places' ? placeSearch : prodSearch;
  const setActiveSearchValue = (v) => {
    if (tab === 'places') setPlaceSearch(v);
    else {
      setProdSearch(v);
      if (tab !== 'products') setTab('products');
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F6F8] text-slate-800 flex">
      <Toast toast={toast} onClose={() => setToast(null)} />
      <ChangePasswordModal open={showPwdModal} onClose={() => setShowPwdModal(false)} onNotify={notify} />
      <ConfirmDeleteModal
        target={deleteTarget}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        busy={deleteBusy}
      />

      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/30 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* ── LEFT SIDEBAR (Clean White SaaS Style matching reference) ── */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 shrink-0 bg-white border-r border-slate-100 flex flex-col justify-between p-5 transition-transform duration-200 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div>
          {/* Brand */}
          <div className="flex items-center justify-between mb-8 px-2">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-[#3A5F44] text-white flex items-center justify-center shadow-sm">
                <i className="fa-solid fa-leaf text-sm" />
              </span>
              <div>
                <div className="text-sm font-bold text-slate-800 leading-tight">เพลินใจ ในบาง</div>
                <div className="text-[10px] font-medium text-slate-400">Admin Console</div>
              </div>
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden w-7 h-7 rounded-lg text-slate-400 hover:bg-slate-100"
            >
              <i className="fa-solid fa-xmark" />
            </button>
          </div>

          {/* Menu List */}
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const isActive = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[13px] font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#3A5F44] text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <i className={`fa-solid ${item.icon} w-4 text-center text-xs`} />
                    <span>{item.label}</span>
                  </span>
                  {item.badge !== undefined && (
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}

            <div className="pt-4 mt-4 border-t border-slate-100 space-y-1.5">
              <button
                type="button"
                onClick={() => {
                  setShowPwdModal(true);
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 cursor-pointer"
              >
                <i className="fa-solid fa-gear w-4 text-center text-xs" />
                <span>เปลี่ยนรหัสผ่าน</span>
              </button>
              <Link
                to="/products"
                className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              >
                <i className="fa-regular fa-circle-question w-4 text-center text-xs" />
                <span>ดูหน้าเว็บสินค้า</span>
              </Link>
            </div>
          </nav>
        </div>

        {/* Bottom Logout */}
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-medium text-slate-500 hover:bg-rose-50 hover:text-rose-600 transition-colors cursor-pointer"
        >
          <i className="fa-solid fa-right-from-bracket w-4 text-center text-xs" />
          <span>ออกจากระบบ</span>
        </button>
      </aside>

      {/* ── RIGHT WORKSPACE ── */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-sm border-b border-slate-100 px-5 sm:px-8 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 max-w-md">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden w-9 h-9 rounded-xl border border-slate-200 flex items-center justify-center text-slate-600"
            >
              <i className="fa-solid fa-bars text-sm" />
            </button>

            <div className="relative flex-1">
              <i className="fa-solid fa-magnifying-glass text-xs text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={tab === 'places' ? 'ค้นหาจุดเช็กอิน...' : 'ค้นหาสินค้า, รหัส SKU...'}
                value={activeSearchValue}
                onChange={(e) => setActiveSearchValue(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-full bg-slate-50 border border-slate-100 text-xs sm:text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#3A5F44]"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span
              className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold ${
                session.mode === 'mysql'
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-amber-50 text-amber-700'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  session.mode === 'mysql' ? 'bg-emerald-500' : 'bg-amber-500'
                }`}
              />
              {session.mode === 'mysql' ? 'MySQL Connected' : 'Local Sync Mode'}
            </span>

            <Link
              to="/"
              title="กลับหน้าแรกเว็บไซต์"
              className="w-9 h-9 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-500 flex items-center justify-center transition-colors"
            >
              <i className="fa-solid fa-globe text-xs" />
            </Link>

            <div className="flex items-center gap-2.5 pl-2 border-l border-slate-100">
              <div className="w-8 h-8 rounded-full bg-[#3A5F44]/10 text-[#3A5F44] flex items-center justify-center font-bold text-xs">
                {(session.admin?.username || 'A')[0].toUpperCase()}
              </div>
              <div className="hidden md:block leading-tight">
                <div className="text-xs font-semibold text-slate-800">
                  {session.admin?.full_name || session.admin?.username}
                </div>
                <div className="text-[10px] text-slate-400">{session.admin?.email || 'admin@sru.ac.th'}</div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Canvas */}
        <main className="p-5 sm:p-8 flex-1">
          {/* ── TAB 1: DASHBOARD ── */}
          {tab === 'dashboard' && (
            <div className="space-y-6 max-w-6xl">
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-slate-800">ภาพรวมระบบ</h1>
                <p className="text-xs text-slate-400 mt-0.5">สรุปข้อมูลทั้งหมดของโครงการเพลินใจ ในบาง</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-2xs">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
                    <i className="fa-solid fa-landmark text-sm" />
                  </div>
                  <div className="text-2xl font-bold text-slate-800">{tambons.length}</div>
                  <p className="text-xs text-slate-400 mt-0.5">ตำบลในระบบ</p>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-2xs">
                  <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center mb-3">
                    <i className="fa-solid fa-map-location-dot text-sm" />
                  </div>
                  <div className="text-2xl font-bold text-slate-800">{places.length}</div>
                  <p className="text-xs text-slate-400 mt-0.5">จุดเช็กอิน / แหล่งเรียนรู้</p>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-2xs">
                  <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-3">
                    <i className="fa-solid fa-bag-shopping text-sm" />
                  </div>
                  <div className="text-2xl font-bold text-slate-800">{products.length}</div>
                  <p className="text-xs text-slate-400 mt-0.5">ผลิตภัณฑ์ชุมชนทั้งหมด</p>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-2xs">
                  <div className="w-9 h-9 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center mb-3">
                    <i className="fa-solid fa-box-open text-sm" />
                  </div>
                  <div className="text-2xl font-bold text-slate-800">{inStockCount}</div>
                  <p className="text-xs text-slate-400 mt-0.5">สินค้าพร้อมจำหน่าย</p>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-2xs">
                <h2 className="text-sm font-bold text-slate-800 mb-4">เมนูลัดจัดการข้อมูล</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      setTab('products');
                      setProductModal({ mode: 'create', data: { ...EMPTY_PRODUCT } });
                    }}
                    className="p-4 rounded-2xl border border-slate-100 hover:border-[#3A5F44]/40 hover:bg-slate-50/70 text-left transition-all cursor-pointer"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#3A5F44] text-white flex items-center justify-center mb-3">
                      <i className="fa-solid fa-plus text-xs" />
                    </div>
                    <div className="font-bold text-sm text-slate-800">เพิ่มผลิตภัณฑ์ใหม่</div>
                    <div className="text-xs text-slate-400 mt-0.5">ราคา สต็อก รูปภาพ และลิงก์ Shopee</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setTab('places');
                      setPlaceModal({ mode: 'create', data: { ...EMPTY_PLACE, spot_number: places.length + 1 } });
                    }}
                    className="p-4 rounded-2xl border border-slate-100 hover:border-[#3A5F44]/40 hover:bg-slate-50/70 text-left transition-all cursor-pointer"
                  >
                    <div className="w-9 h-9 rounded-xl bg-sky-600 text-white flex items-center justify-center mb-3">
                      <i className="fa-solid fa-location-dot text-xs" />
                    </div>
                    <div className="font-bold text-sm text-slate-800">เพิ่มจุดเช็กอินใหม่</div>
                    <div className="text-xs text-slate-400 mt-0.5">พิกัดแผนที่ รูปภาพ และลิงก์ YouTube</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setTab('tambons')}
                    className="p-4 rounded-2xl border border-slate-100 hover:border-[#3A5F44]/40 hover:bg-slate-50/70 text-left transition-all cursor-pointer"
                  >
                    <div className="w-9 h-9 rounded-xl bg-amber-500 text-white flex items-center justify-center mb-3">
                      <i className="fa-solid fa-pen-to-square text-xs" />
                    </div>
                    <div className="font-bold text-sm text-slate-800">อัปเดตข้อมูล 7 ตำบล</div>
                    <div className="text-xs text-slate-400 mt-0.5">ประวัติ ภาพปก และเพลย์ลิสต์</div>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ── TAB 2: PRODUCTS (Clean Reference Table Style) ── */}
          {tab === 'products' && (
            <div className="space-y-5 max-w-6xl">
              {/* Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <h1 className="text-xl sm:text-2xl font-bold text-slate-800">ผลิตภัณฑ์ชุมชน</h1>
                  <span className="text-xs font-semibold text-slate-500 bg-white border border-slate-200 px-2.5 py-1 rounded-lg">
                    {filteredProducts.length} รายการ
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="relative">
                    <i className="fa-solid fa-filter text-[10px] text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      value={prodTambonFilter}
                      onChange={(e) => setProdTambonFilter(e.target.value)}
                      className="pl-8 pr-4 py-2 rounded-xl border border-slate-200 text-xs font-medium text-slate-700 bg-white focus:outline-none focus:border-[#3A5F44] cursor-pointer"
                    >
                      {TAMBON_OPTIONS.map((t) => (
                        <option key={t.id} value={t.id}>{t.name}</option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={() => setProductModal({ mode: 'create', data: { ...EMPTY_PRODUCT } })}
                    className="px-4 py-2 rounded-xl bg-[#3A5F44] hover:bg-[#2D4732] text-white text-xs font-semibold shadow-sm flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <i className="fa-solid fa-plus text-[10px]" />
                    <span>เพิ่มสินค้าใหม่</span>
                  </button>
                </div>
              </div>

              {/* Clean White Table Card */}
              <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-slate-100 bg-slate-50/60 text-[11px] font-semibold text-slate-400">
                        <th className="py-3.5 px-5">ชื่อสินค้า</th>
                        <th className="py-3.5 px-4">รหัสสินค้า</th>
                        <th className="py-3.5 px-4">ราคา</th>
                        <th className="py-3.5 px-4">สต็อก</th>
                        <th className="py-3.5 px-4">หมวดหมู่</th>
                        <th className="py-3.5 px-4">สถานะ</th>
                        <th className="py-3.5 px-5 text-right">จัดการ</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredProducts.map((p) => {
                        const isSoldOut = Number(p.stock) <= 0;
                        return (
                          <tr key={p.id} className="hover:bg-slate-50/60 transition-colors">
                            <td className="py-3.5 px-5">
                              <div className="flex items-center gap-3">
                                <img
                                  src={p.image}
                                  alt={p.name}
                                  className="w-9 h-9 rounded-full object-cover border border-slate-200 bg-slate-50 shrink-0"
                                />
                                <div>
                                  <div className="font-semibold text-slate-800 text-[13px]">{p.name}</div>
                                  <div className="text-[11px] text-slate-400">{p.weight}</div>
                                </div>
                              </div>
                            </td>
                            <td className="py-3.5 px-4 text-xs font-mono text-slate-400">
                              #{p.sku || p.id}
                            </td>
                            <td className="py-3.5 px-4 text-[13px] font-semibold text-slate-700">
                              ฿{Number(p.price).toFixed(0)}
                            </td>
                            <td className="py-3.5 px-4">
                              <div className="inline-flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-lg px-1.5 py-0.5">
                                <button
                                  type="button"
                                  onClick={() => handleQuickStock(p, -1)}
                                  className="w-5 h-5 rounded hover:bg-white text-xs font-bold text-slate-500 cursor-pointer"
                                >
                                  -
                                </button>
                                <span
                                  className={`min-w-[24px] text-center text-xs font-bold ${
                                    isSoldOut ? 'text-rose-600' : 'text-slate-700'
                                  }`}
                                >
                                  {p.stock}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleQuickStock(p, 1)}
                                  className="w-5 h-5 rounded hover:bg-white text-xs font-bold text-slate-500 cursor-pointer"
                                >
                                  +
                                </button>
                              </div>
                            </td>
                            <td className="py-3.5 px-4 text-xs text-slate-500">
                              {p.categoryLabel || p.category}
                            </td>
                            <td className="py-3.5 px-4">
                              <button
                                type="button"
                                onClick={() => handleToggleVisibility(p)}
                                title="คลิกเพื่อเปิด/ปิดการแสดงผล"
                                className={`px-3 py-1 rounded-full text-[11px] font-semibold cursor-pointer ${
                                  !p.is_visible
                                    ? 'bg-slate-100 text-slate-500'
                                    : isSoldOut
                                    ? 'bg-rose-50 text-rose-600'
                                    : 'bg-emerald-50 text-emerald-600'
                                }`}
                              >
                                {!p.is_visible ? 'ซ่อนอยู่' : isSoldOut ? 'Sold Out' : 'พร้อมขาย'}
                              </button>
                            </td>
                            <td className="py-3.5 px-5 text-right whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => setProductModal({ mode: 'edit', data: { ...p } })}
                                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#3A5F44] hover:bg-emerald-50 mr-1 cursor-pointer"
                              >
                                แก้ไข
                              </button>
                              <button
                                type="button"
                                onClick={() => setDeleteTarget({ kind: 'product', id: p.id, label: p.name })}
                                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-rose-600 hover:bg-rose-50 cursor-pointer"
                              >
                                ลบ
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                      {filteredProducts.length === 0 && (
                        <tr>
                          <td colSpan={7} className="py-12 text-center text-xs text-slate-400">
                            ไม่พบรายการสินค้าที่ตรงกับเงื่อนไข
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Footer Info */}
                <div className="px-5 py-3.5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                  <span>แสดง {filteredProducts.length} จาก {products.length} รายการ</span>
                  <Link to="/products" className="font-semibold text-[#3A5F44] hover:underline">
                    เปิดดูหน้าสินค้าจริง →
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* ── TAB 3: PLACES ── */}
          {tab === 'places' && (
            <div className="space-y-5 max-w-6xl">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <h1 className="text-xl sm:text-2xl font-bold text-slate-800">จุดเช็กอินและแหล่งเรียนรู้</h1>
                  <span className="text-xs font-semibold text-slate-500 bg-white border border-slate-200 px-2.5 py-1 rounded-lg">
                    {filteredPlaces.length} แห่ง
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <select
                    value={placeTambonFilter}
                    onChange={(e) => setPlaceTambonFilter(e.target.value)}
                    className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-medium text-slate-700 bg-white cursor-pointer"
                  >
                    <option value="all">ทุกตำบล</option>
                    {TAMBON_OPTIONS.filter((t) => t.id !== 'all').map((t) => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => setPlaceModal({ mode: 'create', data: { ...EMPTY_PLACE, spot_number: places.length + 1 } })}
                    className="px-4 py-2 rounded-xl bg-[#3A5F44] hover:bg-[#2D4732] text-white text-xs font-semibold shadow-sm flex items-center gap-2 cursor-pointer"
                  >
                    <i className="fa-solid fa-plus text-[10px]" />
                    <span>เพิ่มจุดเช็กอินใหม่</span>
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-slate-100 bg-slate-50/60 text-[11px] font-semibold text-slate-400">
                        <th className="py-3.5 px-5">ลำดับ</th>
                        <th className="py-3.5 px-4">ชื่อจุดเช็กอิน</th>
                        <th className="py-3.5 px-4">ตำบล</th>
                        <th className="py-3.5 px-4">พิกัดแผนที่ (X, Y)</th>
                        <th className="py-3.5 px-5 text-right">จัดการ</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredPlaces.map((s) => (
                        <tr key={s.id} className="hover:bg-slate-50/60 transition-colors">
                          <td className="py-3.5 px-5 text-xs font-mono text-slate-400">
                            #{s.spot_number || s.id}
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="font-semibold text-slate-800 text-[13px]">{s.name}</div>
                            <div className="text-[11px] text-slate-400 line-clamp-1 max-w-md">{s.desc}</div>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="px-2.5 py-1 rounded-full bg-sky-50 text-sky-700 text-[11px] font-medium">
                              {TAMBON_OPTIONS.find((t) => t.id === (s.tambon || s.tambon_id))?.name || s.tambon}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-xs font-mono text-slate-500">
                            {s.x}%, {s.y}%
                          </td>
                          <td className="py-3.5 px-5 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => setPlaceModal({ mode: 'edit', data: { ...s } })}
                              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#3A5F44] hover:bg-emerald-50 mr-1 cursor-pointer"
                            >
                              แก้ไข
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteTarget({ kind: 'place', id: s.id, label: s.name })}
                              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-rose-600 hover:bg-rose-50 cursor-pointer"
                            >
                              ลบ
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ── TAB 4: TAMBONS ── */}
          {tab === 'tambons' && (
            <div className="space-y-5 max-w-6xl">
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-slate-800">ข้อมูล 7 ตำบล</h1>
                <p className="text-xs text-slate-400 mt-0.5">อัปเดตประวัติ ภาพปก และเพลย์ลิสต์ YouTube ประจำตำบล</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {tambons.map((t) => (
                  <div
                    key={t.id}
                    className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-2xs flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-[16/9] bg-slate-100 overflow-hidden">
                        <img
                          src={t.cover_image || '/images/spots/bangbaimai-umong_jak-1.jpg'}
                          alt={t.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-5">
                        <h3 className="font-bold text-sm text-slate-800">{t.name}</h3>
                        <p className="text-xs font-medium text-[#3A5F44] mt-0.5">{t.tagline}</p>
                        <p className="text-xs text-slate-400 mt-2 line-clamp-3 leading-relaxed">{t.history}</p>
                      </div>
                    </div>
                    <div className="px-5 pb-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                      <Link to={`/tambon/${t.id}`} className="text-xs font-semibold text-slate-500 hover:text-[#3A5F44]">
                        ดูหน้าตำบล →
                      </Link>
                      <button
                        type="button"
                        onClick={() => setTambonModal({ ...t })}
                        className="px-3.5 py-1.5 rounded-lg bg-[#3A5F44] hover:bg-[#2D4732] text-white text-xs font-semibold cursor-pointer"
                      >
                        แก้ไขข้อมูล
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ── MODAL: PRODUCT CREATE / EDIT ── */}
      {productModal && (
        <div className="fixed inset-0 z-[80] bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <form onSubmit={handleSaveProduct} className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-7 shadow-2xl border border-slate-100 my-8">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-base font-bold text-slate-800">
                {productModal.mode === 'create' ? 'เพิ่มผลิตภัณฑ์ชุมชนใหม่' : 'แก้ไขข้อมูลสินค้า'}
              </h3>
              <button type="button" onClick={() => setProductModal(null)} className="w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-400 cursor-pointer">
                <i className="fa-solid fa-xmark" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">ชื่อสินค้า (ภาษาไทย) *</label>
                <input
                  type="text"
                  required
                  value={productModal.data.name}
                  onChange={(e) => setProductModal({ ...productModal, data: { ...productModal.data, name: e.target.value } })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-[#3A5F44]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">ชื่อภาษาอังกฤษ</label>
                <input
                  type="text"
                  value={productModal.data.engName || productModal.data.nameEn || ''}
                  onChange={(e) =>
                    setProductModal({
                      ...productModal,
                      data: { ...productModal.data, engName: e.target.value, nameEn: e.target.value, name_en: e.target.value },
                    })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-[#3A5F44]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">หมวดหมู่</label>
                <select
                  value={productModal.data.category || 'snack'}
                  onChange={(e) => {
                    const cat = PRODUCT_CATEGORIES.find((c) => c.id === e.target.value);
                    setProductModal({
                      ...productModal,
                      data: {
                        ...productModal.data,
                        category: e.target.value,
                        categoryLabel: cat ? cat.label : e.target.value,
                      },
                    });
                  }}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-[#3A5F44]"
                >
                  {PRODUCT_CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                    <option key={c.id} value={c.id}>{c.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">ตำบลที่ผลิต</label>
                <select
                  value={productModal.data.tambon_id || 'all'}
                  onChange={(e) => setProductModal({ ...productModal, data: { ...productModal.data, tambon_id: e.target.value } })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-[#3A5F44]"
                >
                  {TAMBON_OPTIONS.map((t) => (
                    <option key={t.id} value={t.id}>{t.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">ราคา (บาท)</label>
                <input
                  type="number"
                  min={0}
                  value={productModal.data.price}
                  onChange={(e) => setProductModal({ ...productModal, data: { ...productModal.data, price: Number(e.target.value) } })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-[#3A5F44]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">จำนวนสต็อก (0 = Sold Out)</label>
                <input
                  type="number"
                  min={0}
                  value={productModal.data.stock}
                  onChange={(e) => setProductModal({ ...productModal, data: { ...productModal.data, stock: Number(e.target.value) } })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-[#3A5F44]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">ปริมาณ / น้ำหนักสุทธิ</label>
                <input
                  type="text"
                  value={productModal.data.weight || ''}
                  onChange={(e) => setProductModal({ ...productModal, data: { ...productModal.data, weight: e.target.value } })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-[#3A5F44]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">ลิงก์สั่งซื้อ (เช่น Shopee)</label>
                <input
                  type="url"
                  value={productModal.data.shopUrl || ''}
                  onChange={(e) => setProductModal({ ...productModal, data: { ...productModal.data, shopUrl: e.target.value, shop_url: e.target.value } })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-[#3A5F44]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">รูปภาพสินค้า (อัปโหลดหรือใส่ URL)</label>
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    type="text"
                    value={productModal.data.image || ''}
                    onChange={(e) => setProductModal({ ...productModal, data: { ...productModal.data, image: e.target.value } })}
                    className="flex-1 min-w-[200px] px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-[#3A5F44]"
                  />
                  <label className="px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 cursor-pointer hover:bg-slate-100">
                    <i className="fa-solid fa-upload mr-1.5" />
                    อัปโหลดรูป
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleImageUpload(e.target.files?.[0], (url) =>
                          setProductModal((m) => ({ ...m, data: { ...m.data, image: url } }))
                        )
                      }
                    />
                  </label>
                </div>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">รายละเอียดสินค้า</label>
                <textarea
                  rows={3}
                  value={productModal.data.desc || productModal.data.description || ''}
                  onChange={(e) =>
                    setProductModal({
                      ...productModal,
                      data: { ...productModal.data, desc: e.target.value, description: e.target.value },
                    })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-[#3A5F44]"
                />
              </div>
              <div className="sm:col-span-2 flex items-center gap-2">
                <input
                  id="prod-visible"
                  type="checkbox"
                  checked={Boolean(productModal.data.is_visible)}
                  onChange={(e) => setProductModal({ ...productModal, data: { ...productModal.data, is_visible: e.target.checked } })}
                />
                <label htmlFor="prod-visible" className="text-xs font-medium text-slate-700">
                  แสดงสินค้านี้บนหน้าเว็บไซต์
                </label>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button type="button" onClick={() => setProductModal(null)} className="px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 text-slate-600 cursor-pointer">
                ยกเลิก
              </button>
              <button type="submit" disabled={productSaving} className="px-6 py-2 rounded-xl text-xs font-semibold bg-[#3A5F44] hover:bg-[#2D4732] text-white cursor-pointer">
                {productSaving ? 'กำลังบันทึก...' : 'บันทึกข้อมูล'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ── MODAL: PLACE CREATE / EDIT ── */}
      {placeModal && (
        <div className="fixed inset-0 z-[80] bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <form onSubmit={handleSavePlace} className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-7 shadow-2xl border border-slate-100 my-8">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-base font-bold text-slate-800">
                {placeModal.mode === 'create' ? 'เพิ่มจุดเช็กอินใหม่' : 'แก้ไขข้อมูลจุดเช็กอิน'}
              </h3>
              <button type="button" onClick={() => setPlaceModal(null)} className="w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-400 cursor-pointer">
                <i className="fa-solid fa-xmark" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">ชื่อจุดเช็กอิน *</label>
                <input
                  type="text"
                  required
                  value={placeModal.data.name}
                  onChange={(e) => setPlaceModal({ ...placeModal, data: { ...placeModal.data, name: e.target.value } })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-[#3A5F44]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">ตำบลที่ตั้ง *</label>
                <select
                  value={placeModal.data.tambon || placeModal.data.tambon_id || 'bangbaimai'}
                  onChange={(e) => setPlaceModal({ ...placeModal, data: { ...placeModal.data, tambon: e.target.value, tambon_id: e.target.value } })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-[#3A5F44]"
                >
                  {TAMBON_OPTIONS.filter((t) => t.id !== 'all').map((t) => (
                    <option key={t.id} value={t.id}>{t.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">หมายเลขหมุดบนแผนที่</label>
                <input
                  type="number"
                  min={1}
                  value={placeModal.data.spot_number || ''}
                  onChange={(e) => setPlaceModal({ ...placeModal, data: { ...placeModal.data, spot_number: Number(e.target.value) } })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-[#3A5F44]"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">พิกัด X (%)</label>
                  <input
                    type="number"
                    step="0.1"
                    min={0}
                    max={100}
                    value={placeModal.data.x}
                    onChange={(e) => setPlaceModal({ ...placeModal, data: { ...placeModal.data, x: Number(e.target.value) } })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-[#3A5F44]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">พิกัด Y (%)</label>
                  <input
                    type="number"
                    step="0.1"
                    min={0}
                    max={100}
                    value={placeModal.data.y}
                    onChange={(e) => setPlaceModal({ ...placeModal, data: { ...placeModal.data, y: Number(e.target.value) } })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-[#3A5F44]"
                  />
                </div>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">รูปภาพประกอบ (อัปโหลดหรือใส่ URL)</label>
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    type="text"
                    value={placeModal.data.image || ''}
                    onChange={(e) => setPlaceModal({ ...placeModal, data: { ...placeModal.data, image: e.target.value } })}
                    className="flex-1 min-w-[200px] px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-[#3A5F44]"
                  />
                  <label className="px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 cursor-pointer hover:bg-slate-100">
                    <i className="fa-solid fa-upload mr-1.5" />
                    อัปโหลดรูป
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleImageUpload(e.target.files?.[0], (url) =>
                          setPlaceModal((m) => ({ ...m, data: { ...m.data, image: url } }))
                        )
                      }
                    />
                  </label>
                </div>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">ลิงก์วิดีโอสารคดี (YouTube)</label>
                <input
                  type="url"
                  placeholder="https://www.youtube.com/watch?v=..."
                  value={placeModal.data.youtube_url || ''}
                  onChange={(e) => setPlaceModal({ ...placeModal, data: { ...placeModal.data, youtube_url: e.target.value } })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-[#3A5F44]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">รายละเอียดสถานที่</label>
                <textarea
                  rows={3}
                  value={placeModal.data.desc || placeModal.data.description || ''}
                  onChange={(e) => setPlaceModal({ ...placeModal, data: { ...placeModal.data, desc: e.target.value, description: e.target.value } })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-[#3A5F44]"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button type="button" onClick={() => setPlaceModal(null)} className="px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 text-slate-600 cursor-pointer">
                ยกเลิก
              </button>
              <button type="submit" disabled={placeSaving} className="px-6 py-2 rounded-xl text-xs font-semibold bg-[#3A5F44] hover:bg-[#2D4732] text-white cursor-pointer">
                {placeSaving ? 'กำลังบันทึก...' : 'บันทึกข้อมูล'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ── MODAL: TAMBON EDIT ── */}
      {tambonModal && (
        <div className="fixed inset-0 z-[80] bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <form onSubmit={handleSaveTambon} className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-7 shadow-2xl border border-slate-100 my-8">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-base font-bold text-slate-800">แก้ไขข้อมูล {tambonModal.name}</h3>
              <button type="button" onClick={() => setTambonModal(null)} className="w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-400 cursor-pointer">
                <i className="fa-solid fa-xmark" />
              </button>
            </div>

            <div className="space-y-4 text-sm">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">คำโปรยประจำตำบล</label>
                <input
                  type="text"
                  value={tambonModal.tagline || ''}
                  onChange={(e) => setTambonModal({ ...tambonModal, tagline: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-[#3A5F44]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">ประวัติความเป็นมา / เรื่องเล่า</label>
                <textarea
                  rows={4}
                  value={tambonModal.history || ''}
                  onChange={(e) => setTambonModal({ ...tambonModal, history: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-[#3A5F44]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">ภาพปกประจำตำบล</label>
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    type="text"
                    value={tambonModal.cover_image || ''}
                    onChange={(e) => setTambonModal({ ...tambonModal, cover_image: e.target.value })}
                    className="flex-1 min-w-[200px] px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-[#3A5F44]"
                  />
                  <label className="px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 cursor-pointer hover:bg-slate-100">
                    <i className="fa-solid fa-upload mr-1.5" />
                    อัปโหลดรูป
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleImageUpload(e.target.files?.[0], (url) =>
                          setTambonModal((m) => ({ ...m, cover_image: url }))
                        )
                      }
                    />
                  </label>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">ลิงก์เพลย์ลิสต์วิดีโอ YouTube</label>
                <input
                  type="url"
                  value={tambonModal.youtube_playlist || ''}
                  onChange={(e) => setTambonModal({ ...tambonModal, youtube_playlist: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-[#3A5F44]"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button type="button" onClick={() => setTambonModal(null)} className="px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 text-slate-600 cursor-pointer">
                ยกเลิก
              </button>
              <button type="submit" disabled={tambonSaving} className="px-6 py-2 rounded-xl text-xs font-semibold bg-[#3A5F44] hover:bg-[#2D4732] text-white cursor-pointer">
                {tambonSaving ? 'กำลังบันทึก...' : 'บันทึกการเปลี่ยนแปลง'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default Admin;
