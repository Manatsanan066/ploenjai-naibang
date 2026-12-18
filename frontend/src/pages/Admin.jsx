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
          ? 'bg-red-50 border-red-200 text-red-700'
          : 'bg-[#3A5F44] border-[#2D4732] text-white'
      }`}
    >
      <i className={`fa-solid ${isErr ? 'fa-circle-exclamation' : 'fa-circle-check'}`} />
      <span>{toast.message}</span>
      <button type="button" onClick={onClose} className="opacity-70 hover:opacity-100 ml-1">
        <i className="fa-solid fa-xmark" />
      </button>
    </div>
  );
}

function ConfirmDeleteModal({ target, onCancel, onConfirm, busy }) {
  if (!target) return null;
  return (
    <div className="fixed inset-0 z-[90] bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-[#DCE3DA]">
        <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mb-4">
          <i className="fa-solid fa-triangle-exclamation text-xl" />
        </div>
        <h3 className="text-lg font-bold text-[#3A5F44]">ยืนยันการลบข้อมูล</h3>
        <p className="text-sm text-[#8B7C6A] mt-2 leading-relaxed">
          คุณต้องการลบ <span className="font-semibold text-[#3A5F44]">"{target.label}"</span> ออกจากระบบใช่หรือไม่?
          การดำเนินการนี้ไม่สามารถย้อนกลับได้
        </p>
        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            disabled={busy}
            className="px-4 py-2 rounded-full text-xs font-semibold border border-[#DCE3DA] text-[#8B7C6A] hover:bg-[#FAF7F2]"
          >
            ยกเลิก
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={busy}
            className="px-5 py-2 rounded-full text-xs font-semibold bg-red-600 hover:bg-red-700 text-white shadow-sm disabled:opacity-50"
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
    <div className="fixed inset-0 z-[90] bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-[#DCE3DA]">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-[#3A5F44]">เปลี่ยนรหัสผ่านเจ้าหน้าที่</h3>
          <button type="button" onClick={onClose} className="w-8 h-8 rounded-full hover:bg-[#FAF7F2] text-[#8B7C6A]">
            <i className="fa-solid fa-xmark" />
          </button>
        </div>
        <div className="space-y-3.5 text-sm">
          <div>
            <label className="block text-xs font-semibold text-[#3A5F44] mb-1">รหัสผ่านปัจจุบัน</label>
            <input
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE3DA] focus:outline-none focus:border-[#3A5F44]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#3A5F44] mb-1">รหัสผ่านใหม่ (อย่างน้อย 6 ตัวอักษร)</label>
            <input
              type="password"
              required
              minLength={6}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE3DA] focus:outline-none focus:border-[#3A5F44]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#3A5F44] mb-1">ยืนยันรหัสผ่านใหม่</label>
            <input
              type="password"
              required
              minLength={6}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE3DA] focus:outline-none focus:border-[#3A5F44]"
            />
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-2.5">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-full text-xs font-semibold border border-[#DCE3DA] text-[#8B7C6A]">
            ยกเลิก
          </button>
          <button
            type="submit"
            disabled={busy}
            className="px-5 py-2 rounded-full text-xs font-semibold bg-[#3A5F44] hover:bg-[#2D4732] text-white"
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

  const [tab, setTab] = useState('dashboard');
  const [products, setProducts] = useState(() => loadProductsSync());
  const [places, setPlaces] = useState(() => loadPlacesSync());
  const [tambons, setTambons] = useState(() => loadTambonsSync());

  const [toast, setToast] = useState(null);
  const [showPwdModal, setShowPwdModal] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteBusy, setDeleteBusy] = useState(false);

  // Filters
  const [prodSearch, setProdSearch] = useState('');
  const [prodTambonFilter, setProdTambonFilter] = useState('all');
  const [placeSearch, setPlaceSearch] = useState('');
  const [placeTambonFilter, setPlaceTambonFilter] = useState('all');

  // Product Form Modal
  const [productModal, setProductModal] = useState(null); // null | { mode: 'create'|'edit', data }
  const [productSaving, setProductSaving] = useState(false);

  // Place Form Modal
  const [placeModal, setPlaceModal] = useState(null); // null | { mode: 'create'|'edit', data }
  const [placeSaving, setPlaceSaving] = useState(false);

  // Tambon Form Modal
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

  // Filtered lists
  const filteredProducts = useMemo(() => {
    const q = prodSearch.trim().toLowerCase();
    return products.filter((p) => {
      const matchTambon = prodTambonFilter === 'all' || p.tambon_id === prodTambonFilter;
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        (p.nameEn || '').toLowerCase().includes(q) ||
        (p.sku || '').toLowerCase().includes(q);
      return matchTambon && matchQ;
    });
  }, [products, prodSearch, prodTambonFilter]);

  const filteredPlaces = useMemo(() => {
    const q = placeSearch.trim().toLowerCase();
    return places.filter((s) => {
      const matchTambon = placeTambonFilter === 'all' || s.tambon === placeTambonFilter || s.tambon_id === placeTambonFilter;
      const matchQ = !q || s.name.toLowerCase().includes(q) || (s.desc || '').toLowerCase().includes(q);
      return matchTambon && matchQ;
    });
  }, [places, placeSearch, placeTambonFilter]);

  // Product handlers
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

  // Place handlers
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

  // Tambon handler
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

  // Delete confirm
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

  // ── Login Screen ──
  if (!session) {
    return (
      <div className="min-h-[82vh] bg-[#FAF7F2] flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md bg-white rounded-3xl p-8 shadow-xl border border-[#DCE3DA]">
          <div className="text-center mb-6">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#3A5F44] text-white flex items-center justify-center shadow-md mb-4">
              <i className="fa-solid fa-user-shield text-2xl" />
            </div>
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#6E8E77] uppercase">SRU NAI BANG • ADMIN</p>
            <h1 className="text-2xl font-serif font-bold text-[#3A5F44] mt-1">ระบบจัดการหลังบ้าน</h1>
            <p className="text-xs text-[#8B7C6A] mt-1">สำหรับเจ้าหน้าที่โครงการเพลินใจ ในบาง</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#3A5F44] mb-1.5">ชื่อผู้ใช้ หรือ อีเมล</label>
              <input
                type="text"
                required
                placeholder="admin หรือ admin@sru.ac.th"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-[#DCE3DA] text-sm focus:outline-none focus:border-[#3A5F44]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#3A5F44] mb-1.5">รหัสผ่าน</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-[#DCE3DA] text-sm focus:outline-none focus:border-[#3A5F44]"
              />
            </div>

            {loginErr && (
              <div className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5 flex items-center gap-2">
                <i className="fa-solid fa-circle-exclamation" />
                <span>{loginErr}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loginBusy}
              className="w-full py-3 rounded-full bg-[#3A5F44] hover:bg-[#2D4732] text-white text-sm font-semibold shadow-md transition-all disabled:opacity-50"
            >
              {loginBusy ? 'กำลังตรวจสอบ...' : 'เข้าสู่ระบบเจ้าหน้าที่'}
            </button>
          </form>

          <div className="mt-5 pt-4 border-t border-[#ECEAE4] text-center text-[11px] text-[#8B7C6A]">
            <p>บัญชีทดสอบเริ่มต้น: <code className="bg-[#FAF7F2] px-1.5 py-0.5 rounded text-[#3A5F44] font-semibold">admin</code> / <code className="bg-[#FAF7F2] px-1.5 py-0.5 rounded text-[#3A5F44] font-semibold">admin1234</code></p>
          </div>
        </div>
      </div>
    );
  }

  const inStockCount = products.filter((p) => Number(p.stock) > 0 && p.is_visible).length;

  return (
    <div className="min-h-screen bg-[#FAF7F2] pb-20">
      <Toast toast={toast} onClose={() => setToast(null)} />
      <ChangePasswordModal open={showPwdModal} onClose={() => setShowPwdModal(false)} onNotify={notify} />
      <ConfirmDeleteModal
        target={deleteTarget}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        busy={deleteBusy}
      />

      {/* Top Admin Bar */}
      <div className="bg-[#2D4732] text-white">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-[11px] text-[#A9C7B6] font-semibold tracking-wider uppercase">
              <i className="fa-solid fa-database" />
              <span>{session.mode === 'mysql' ? 'เชื่อมต่อ MySQL แล้ว' : 'โหมดซิงก์เรียลไทม์ (พร้อมเชื่อม MySQL)'}</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-serif font-bold mt-0.5">ระบบจัดการข้อมูล • เพลินใจ ในบาง</h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs text-[#DCE3DA] mr-1 hidden sm:inline">
              <i className="fa-solid fa-user-check mr-1.5 text-[#D9A58B]" />
              {session.admin?.full_name || session.admin?.username}
            </span>
            <button
              type="button"
              onClick={() => setShowPwdModal(true)}
              className="px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-medium transition-colors"
            >
              <i className="fa-solid fa-key mr-1.5" />
              เปลี่ยนรหัสผ่าน
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="px-4 py-2 rounded-full bg-[#D9A58B] hover:bg-[#c88f73] text-white text-xs font-semibold transition-colors"
            >
              <i className="fa-solid fa-right-from-bracket mr-1.5" />
              ออกจากระบบ
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="max-w-7xl mx-auto px-6 flex gap-2 overflow-x-auto pb-3">
          {[
            { id: 'dashboard', label: 'ภาพรวมระบบ', icon: 'fa-chart-pie' },
            { id: 'products', label: `ผลิตภัณฑ์ชุมชน (${products.length})`, icon: 'fa-bag-shopping' },
            { id: 'places', label: `จุดเช็กอิน (${places.length})`, icon: 'fa-map-location-dot' },
            { id: 'tambons', label: `ข้อมูลตำบล (${tambons.length})`, icon: 'fa-landmark' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-2 ${
                tab === item.id
                  ? 'bg-white text-[#3A5F44] shadow-sm'
                  : 'text-[#DCE3DA] hover:bg-white/10'
              }`}
            >
              <i className={`fa-solid ${item.icon}`} />
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 pt-8">
        {/* ── TAB 1: DASHBOARD ── */}
        {tab === 'dashboard' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-white rounded-3xl p-6 border border-[#DCE3DA] shadow-sm">
                <p className="text-xs font-semibold text-[#8B7C6A]">จำนวนตำบลในระบบ</p>
                <div className="text-4xl font-serif font-bold text-[#3A5F44] mt-2">{tambons.length} <span className="text-sm font-sans text-[#6E8E77]">ตำบล</span></div>
                <p className="text-[11px] text-[#8B7C6A] mt-2">ครอบคลุมลุ่มน้ำคลองร้อยสาย</p>
              </div>
              <div className="bg-white rounded-3xl p-6 border border-[#DCE3DA] shadow-sm">
                <p className="text-xs font-semibold text-[#8B7C6A]">จุดเช็กอิน / แหล่งเรียนรู้</p>
                <div className="text-4xl font-serif font-bold text-[#3A5F44] mt-2">{places.length} <span className="text-sm font-sans text-[#6E8E77]">แห่ง</span></div>
                <p className="text-[11px] text-[#8B7C6A] mt-2">แสดงผลบน Interactive Map ทันที</p>
              </div>
              <div className="bg-white rounded-3xl p-6 border border-[#DCE3DA] shadow-sm">
                <p className="text-xs font-semibold text-[#8B7C6A]">ผลิตภัณฑ์ชุมชน (ของฝากในบาง)</p>
                <div className="text-4xl font-serif font-bold text-[#3A5F44] mt-2">{products.length} <span className="text-sm font-sans text-[#6E8E77]">รายการ</span></div>
                <p className="text-[11px] text-[#8B7C6A] mt-2">พร้อมจำหน่าย {inStockCount} รายการ</p>
              </div>
              <div className="bg-white rounded-3xl p-6 border border-[#DCE3DA] shadow-sm">
                <p className="text-xs font-semibold text-[#8B7C6A]">สถานะการอัปเดต</p>
                <div className="text-xl font-bold text-[#3A5F44] mt-3 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Real-time Sync</span>
                </div>
                <p className="text-[11px] text-[#8B7C6A] mt-2">บันทึกแล้วหน้าเว็บเปลี่ยนทันที</p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#DCE3DA] shadow-sm">
              <h2 className="text-lg font-bold text-[#3A5F44] mb-1">เมนูลัดจัดการข้อมูล</h2>
              <p className="text-xs text-[#8B7C6A] mb-5">เลือกหัวข้อที่ต้องการเพิ่มหรือแก้ไขได้ทันที</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setTab('products');
                    setProductModal({ mode: 'create', data: { ...EMPTY_PRODUCT } });
                  }}
                  className="p-5 rounded-2xl border border-[#DCE3DA] hover:border-[#3A5F44] hover:bg-[#F4F6F1] text-left transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#3A5F44] text-white flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                    <i className="fa-solid fa-plus" />
                  </div>
                  <div className="font-bold text-sm text-[#3A5F44]">เพิ่มผลิตภัณฑ์ชุมชนใหม่</div>
                  <div className="text-xs text-[#8B7C6A] mt-1">เพิ่มสินค้า ราคา สต็อก รูปภาพ และลิงก์ Shopee</div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setTab('places');
                    setPlaceModal({ mode: 'create', data: { ...EMPTY_PLACE, spot_number: places.length + 1 } });
                  }}
                  className="p-5 rounded-2xl border border-[#DCE3DA] hover:border-[#3A5F44] hover:bg-[#F4F6F1] text-left transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#6E8E77] text-white flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                    <i className="fa-solid fa-location-dot" />
                  </div>
                  <div className="font-bold text-sm text-[#3A5F44]">เพิ่มจุดเช็กอินใหม่</div>
                  <div className="text-xs text-[#8B7C6A] mt-1">ปักหมุดพิกัดแผนที่ รูปภาพ และวิดีโอสารคดี</div>
                </button>

                <button
                  type="button"
                  onClick={() => setTab('tambons')}
                  className="p-5 rounded-2xl border border-[#DCE3DA] hover:border-[#3A5F44] hover:bg-[#F4F6F1] text-left transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#D9A58B] text-white flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                    <i className="fa-solid fa-pen-to-square" />
                  </div>
                  <div className="font-bold text-sm text-[#3A5F44]">อัปเดตข้อมูล 7 ตำบล</div>
                  <div className="text-xs text-[#8B7C6A] mt-1">แก้ไขประวัติ ภาพปก และลิงก์เพลย์ลิสต์ YouTube</div>
                </button>
              </div>

              <div className="mt-6 pt-5 border-t border-[#ECEAE4] flex flex-wrap items-center gap-3 text-xs">
                <span className="text-[#8B7C6A] font-medium">ตรวจสอบหน้าเว็บจริง:</span>
                <Link to="/products" className="px-3.5 py-1.5 rounded-full bg-[#FAF7F2] border border-[#DCE3DA] text-[#3A5F44] font-semibold hover:bg-[#3A5F44] hover:text-white transition-colors">
                  หน้าผลิตภัณฑ์ชุมชน →
                </Link>
                <Link to="/map" className="px-3.5 py-1.5 rounded-full bg-[#FAF7F2] border border-[#DCE3DA] text-[#3A5F44] font-semibold hover:bg-[#3A5F44] hover:text-white transition-colors">
                  หน้าแผนที่ชุมชน →
                </Link>
                <Link to="/" className="px-3.5 py-1.5 rounded-full bg-[#FAF7F2] border border-[#DCE3DA] text-[#3A5F44] font-semibold hover:bg-[#3A5F44] hover:text-white transition-colors">
                  หน้าแรก →
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 2: PRODUCTS CRUD ── */}
        {tab === 'products' && (
          <div className="bg-white rounded-3xl p-6 border border-[#DCE3DA] shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-lg font-bold text-[#3A5F44]">จัดการผลิตภัณฑ์ชุมชน (ของฝากในบาง)</h2>
                <p className="text-xs text-[#8B7C6A]">ปรับจำนวนสต็อก เปิด/ปิดสถานะสินค้า หรือเพิ่ม-แก้ไขรายการได้ทันที</p>
              </div>
              <button
                type="button"
                onClick={() => setProductModal({ mode: 'create', data: { ...EMPTY_PRODUCT } })}
                className="px-5 py-2.5 rounded-full bg-[#3A5F44] hover:bg-[#2D4732] text-white text-xs font-semibold shadow-sm flex items-center gap-2"
              >
                <i className="fa-solid fa-plus" />
                <span>เพิ่มสินค้าใหม่</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-3 mb-5">
              <input
                type="text"
                placeholder="ค้นหาชื่อสินค้า หรือรหัส SKU..."
                value={prodSearch}
                onChange={(e) => setProdSearch(e.target.value)}
                className="flex-1 min-w-[220px] px-4 py-2 rounded-xl border border-[#DCE3DA] text-sm focus:outline-none focus:border-[#3A5F44]"
              />
              <select
                value={prodTambonFilter}
                onChange={(e) => setProdTambonFilter(e.target.value)}
                className="px-4 py-2 rounded-xl border border-[#DCE3DA] text-sm bg-white focus:outline-none focus:border-[#3A5F44]"
              >
                {TAMBON_OPTIONS.map((t) => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </select>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#ECEAE4] text-xs text-[#8B7C6A] uppercase">
                    <th className="py-3 px-3">สินค้า</th>
                    <th className="py-3 px-3">ตำบล / หมวดหมู่</th>
                    <th className="py-3 px-3">ราคา</th>
                    <th className="py-3 px-3">สต็อก</th>
                    <th className="py-3 px-3">แสดงผล</th>
                    <th className="py-3 px-3 text-right">จัดการ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECEAE4]">
                  {filteredProducts.map((p) => (
                    <tr key={p.id} className="hover:bg-[#FAF7F2]/70">
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={p.image}
                            alt={p.name}
                            className="w-12 h-12 rounded-xl object-cover border border-[#DCE3DA] bg-[#EAECE8] shrink-0"
                          />
                          <div>
                            <div className="font-bold text-[#3A5F44]">{p.name}</div>
                            <div className="text-[11px] text-[#8B7C6A]">{p.sku} • {p.weight}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-3 text-xs text-[#8B7C6A]">
                        <div className="font-medium text-[#3A5F44]">
                          {TAMBON_OPTIONS.find((t) => t.id === p.tambon_id)?.name || p.tambon_id}
                        </div>
                        <div>{p.categoryLabel || p.category}</div>
                      </td>
                      <td className="py-3 px-3 font-semibold text-[#3A5F44]">฿{p.price}</td>
                      <td className="py-3 px-3">
                        <div className="inline-flex items-center gap-1.5 bg-[#FAF7F2] border border-[#DCE3DA] rounded-full px-2 py-1">
                          <button
                            type="button"
                            onClick={() => handleQuickStock(p, -1)}
                            className="w-5 h-5 rounded-full hover:bg-white text-xs font-bold text-[#3A5F44]"
                          >
                            -
                          </button>
                          <span className={`min-w-[26px] text-center text-xs font-bold ${p.stock === 0 ? 'text-red-600' : 'text-[#3A5F44]'}`}>
                            {p.stock}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleQuickStock(p, 1)}
                            className="w-5 h-5 rounded-full hover:bg-white text-xs font-bold text-[#3A5F44]"
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td className="py-3 px-3">
                        <button
                          type="button"
                          onClick={() => handleToggleVisibility(p)}
                          className={`px-3 py-1 rounded-full text-[11px] font-semibold ${
                            p.is_visible
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-gray-100 text-gray-500 border border-gray-200'
                          }`}
                        >
                          {p.is_visible ? 'แสดงผล' : 'ซ่อนอยู่'}
                        </button>
                      </td>
                      <td className="py-3 px-3 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => setProductModal({ mode: 'edit', data: { ...p } })}
                          className="px-3 py-1.5 rounded-full text-xs font-semibold text-[#3A5F44] hover:bg-[#E2E4D9] mr-1"
                        >
                          แก้ไข
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget({ kind: 'product', id: p.id, label: p.name })}
                          className="px-3 py-1.5 rounded-full text-xs font-semibold text-red-600 hover:bg-red-50"
                        >
                          ลบ
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredProducts.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-10 text-center text-xs text-[#8B7C6A]">
                        ไม่พบรายการสินค้าที่ตรงกับเงื่อนไข
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── TAB 3: PLACES CRUD ── */}
        {tab === 'places' && (
          <div className="bg-white rounded-3xl p-6 border border-[#DCE3DA] shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-lg font-bold text-[#3A5F44]">จัดการจุดเช็กอินและแหล่งเรียนรู้</h2>
                <p className="text-xs text-[#8B7C6A]">แก้ไขพิกัดบนแผนที่ รูปภาพ และลิงก์วิดีโอสารคดี (YouTube)</p>
              </div>
              <button
                type="button"
                onClick={() => setPlaceModal({ mode: 'create', data: { ...EMPTY_PLACE, spot_number: places.length + 1 } })}
                className="px-5 py-2.5 rounded-full bg-[#3A5F44] hover:bg-[#2D4732] text-white text-xs font-semibold shadow-sm flex items-center gap-2"
              >
                <i className="fa-solid fa-plus" />
                <span>เพิ่มจุดเช็กอินใหม่</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-3 mb-5">
              <input
                type="text"
                placeholder="ค้นหาชื่อสถานที่ หรือคำอธิบาย..."
                value={placeSearch}
                onChange={(e) => setPlaceSearch(e.target.value)}
                className="flex-1 min-w-[220px] px-4 py-2 rounded-xl border border-[#DCE3DA] text-sm focus:outline-none focus:border-[#3A5F44]"
              />
              <select
                value={placeTambonFilter}
                onChange={(e) => setPlaceTambonFilter(e.target.value)}
                className="px-4 py-2 rounded-xl border border-[#DCE3DA] text-sm bg-white focus:outline-none focus:border-[#3A5F44]"
              >
                <option value="all">ทุกตำบล</option>
                {TAMBON_OPTIONS.filter((t) => t.id !== 'all').map((t) => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </select>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#ECEAE4] text-xs text-[#8B7C6A] uppercase">
                    <th className="py-3 px-3">ลำดับ</th>
                    <th className="py-3 px-3">ชื่อจุดเช็กอิน</th>
                    <th className="py-3 px-3">ตำบล</th>
                    <th className="py-3 px-3">พิกัดแผนที่ (X, Y)</th>
                    <th className="py-3 px-3 text-right">จัดการ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECEAE4]">
                  {filteredPlaces.map((s) => (
                    <tr key={s.id} className="hover:bg-[#FAF7F2]/70">
                      <td className="py-3 px-3 font-bold text-[#3A5F44]">#{s.spot_number || s.id}</td>
                      <td className="py-3 px-3">
                        <div className="font-bold text-[#3A5F44]">{s.name}</div>
                        <div className="text-xs text-[#8B7C6A] line-clamp-1 max-w-md">{s.desc}</div>
                      </td>
                      <td className="py-3 px-3 text-xs text-[#8B7C6A]">
                        {TAMBON_OPTIONS.find((t) => t.id === (s.tambon || s.tambon_id))?.name || s.tambon}
                      </td>
                      <td className="py-3 px-3 text-xs font-mono text-[#6E8E77]">
                        {s.x}%, {s.y}%
                      </td>
                      <td className="py-3 px-3 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => setPlaceModal({ mode: 'edit', data: { ...s } })}
                          className="px-3 py-1.5 rounded-full text-xs font-semibold text-[#3A5F44] hover:bg-[#E2E4D9] mr-1"
                        >
                          แก้ไข
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget({ kind: 'place', id: s.id, label: s.name })}
                          className="px-3 py-1.5 rounded-full text-xs font-semibold text-red-600 hover:bg-red-50"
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
        )}

        {/* ── TAB 4: TAMBONS ── */}
        {tab === 'tambons' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {tambons.map((t) => (
              <div key={t.id} className="bg-white rounded-3xl overflow-hidden border border-[#DCE3DA] shadow-sm flex flex-col justify-between">
                <div>
                  <div className="aspect-[16/9] bg-[#EAECE8] overflow-hidden">
                    <img src={t.cover_image || '/images/spots/bangbaimai-umong_jak-1.jpg'} alt={t.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-base text-[#3A5F44]">{t.name}</h3>
                    <p className="text-xs font-semibold text-[#6E8E77] mt-0.5">{t.tagline}</p>
                    <p className="text-xs text-[#8B7C6A] mt-2 line-clamp-3 leading-relaxed">{t.history}</p>
                  </div>
                </div>
                <div className="px-5 pb-5 pt-3 border-t border-[#ECEAE4] flex items-center justify-between">
                  <Link to={`/tambon/${t.id}`} className="text-xs font-semibold text-[#6E8E77] hover:text-[#3A5F44]">
                    ดูหน้าตำบล →
                  </Link>
                  <button
                    type="button"
                    onClick={() => setTambonModal({ ...t })}
                    className="px-4 py-1.5 rounded-full bg-[#3A5F44] hover:bg-[#2D4732] text-white text-xs font-semibold"
                  >
                    แก้ไขข้อมูล
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── MODAL: PRODUCT CREATE / EDIT ── */}
      {productModal && (
        <div className="fixed inset-0 z-[80] bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <form onSubmit={handleSaveProduct} className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-7 shadow-2xl border border-[#DCE3DA] my-8">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold text-[#3A5F44]">
                {productModal.mode === 'create' ? 'เพิ่มผลิตภัณฑ์ชุมชนใหม่' : 'แก้ไขข้อมูลสินค้า'}
              </h3>
              <button type="button" onClick={() => setProductModal(null)} className="w-8 h-8 rounded-full hover:bg-[#FAF7F2] text-[#8B7C6A]">
                <i className="fa-solid fa-xmark" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <label className="block text-xs font-semibold text-[#3A5F44] mb-1">ชื่อสินค้า (ภาษาไทย) *</label>
                <input
                  type="text"
                  required
                  value={productModal.data.name}
                  onChange={(e) => setProductModal({ ...productModal, data: { ...productModal.data, name: e.target.value } })}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#DCE3DA]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3A5F44] mb-1">ชื่อภาษาอังกฤษ</label>
                <input
                  type="text"
                  value={productModal.data.engName || productModal.data.nameEn || ''}
                  onChange={(e) =>
                    setProductModal({
                      ...productModal,
                      data: { ...productModal.data, engName: e.target.value, nameEn: e.target.value, name_en: e.target.value },
                    })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-[#DCE3DA]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3A5F44] mb-1">หมวดหมู่</label>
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
                  className="w-full px-3.5 py-2 rounded-xl border border-[#DCE3DA] bg-white"
                >
                  {PRODUCT_CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                    <option key={c.id} value={c.id}>{c.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3A5F44] mb-1">ตำบลที่ผลิต</label>
                <select
                  value={productModal.data.tambon_id || 'all'}
                  onChange={(e) => setProductModal({ ...productModal, data: { ...productModal.data, tambon_id: e.target.value } })}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#DCE3DA] bg-white"
                >
                  {TAMBON_OPTIONS.map((t) => (
                    <option key={t.id} value={t.id}>{t.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3A5F44] mb-1">ราคา (บาท)</label>
                <input
                  type="number"
                  min={0}
                  value={productModal.data.price}
                  onChange={(e) => setProductModal({ ...productModal, data: { ...productModal.data, price: Number(e.target.value) } })}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#DCE3DA]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3A5F44] mb-1">จำนวนสต็อก (0 = Sold Out)</label>
                <input
                  type="number"
                  min={0}
                  value={productModal.data.stock}
                  onChange={(e) => setProductModal({ ...productModal, data: { ...productModal.data, stock: Number(e.target.value) } })}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#DCE3DA]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3A5F44] mb-1">ปริมาณ / น้ำหนักสุทธิ</label>
                <input
                  type="text"
                  value={productModal.data.weight || ''}
                  onChange={(e) => setProductModal({ ...productModal, data: { ...productModal.data, weight: e.target.value } })}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#DCE3DA]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3A5F44] mb-1">ลิงก์สั่งซื้อ (เช่น Shopee)</label>
                <input
                  type="url"
                  value={productModal.data.shopUrl || ''}
                  onChange={(e) => setProductModal({ ...productModal, data: { ...productModal.data, shopUrl: e.target.value, shop_url: e.target.value } })}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#DCE3DA]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#3A5F44] mb-1">รูปภาพสินค้า (อัปโหลดหรือใส่ URL)</label>
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    type="text"
                    value={productModal.data.image || ''}
                    onChange={(e) => setProductModal({ ...productModal, data: { ...productModal.data, image: e.target.value } })}
                    className="flex-1 min-w-[200px] px-3.5 py-2 rounded-xl border border-[#DCE3DA]"
                  />
                  <label className="px-4 py-2 rounded-xl bg-[#FAF7F2] border border-[#DCE3DA] text-xs font-semibold text-[#3A5F44] cursor-pointer hover:bg-[#E2E4D9]">
                    <i className="fa-solid fa-upload mr-1.5" />
                    อัปโหลดรูป
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleImageUpload(e.target.files?.[0], (url) => setProductModal((m) => ({ ...m, data: { ...m.data, image: url } })))}
                    />
                  </label>
                </div>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#3A5F44] mb-1">รายละเอียดสินค้า</label>
                <textarea
                  rows={3}
                  value={productModal.data.desc || productModal.data.description || ''}
                  onChange={(e) =>
                    setProductModal({
                      ...productModal,
                      data: { ...productModal.data, desc: e.target.value, description: e.target.value },
                    })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-[#DCE3DA]"
                />
              </div>
              <div className="sm:col-span-2 flex items-center gap-2">
                <input
                  id="prod-visible"
                  type="checkbox"
                  checked={Boolean(productModal.data.is_visible)}
                  onChange={(e) => setProductModal({ ...productModal, data: { ...productModal.data, is_visible: e.target.checked } })}
                />
                <label htmlFor="prod-visible" className="text-xs font-medium text-[#3A5F44]">แสดงสินค้านี้บนหน้าเว็บไซต์</label>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2.5">
              <button type="button" onClick={() => setProductModal(null)} className="px-4 py-2 rounded-full text-xs font-semibold border border-[#DCE3DA] text-[#8B7C6A]">
                ยกเลิก
              </button>
              <button type="submit" disabled={productSaving} className="px-6 py-2 rounded-full text-xs font-semibold bg-[#3A5F44] hover:bg-[#2D4732] text-white">
                {productSaving ? 'กำลังบันทึก...' : 'บันทึกข้อมูล'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ── MODAL: PLACE CREATE / EDIT ── */}
      {placeModal && (
        <div className="fixed inset-0 z-[80] bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <form onSubmit={handleSavePlace} className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-7 shadow-2xl border border-[#DCE3DA] my-8">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold text-[#3A5F44]">
                {placeModal.mode === 'create' ? 'เพิ่มจุดเช็กอินใหม่' : 'แก้ไขข้อมูลจุดเช็กอิน'}
              </h3>
              <button type="button" onClick={() => setPlaceModal(null)} className="w-8 h-8 rounded-full hover:bg-[#FAF7F2] text-[#8B7C6A]">
                <i className="fa-solid fa-xmark" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <label className="block text-xs font-semibold text-[#3A5F44] mb-1">ชื่อจุดเช็กอิน *</label>
                <input
                  type="text"
                  required
                  value={placeModal.data.name}
                  onChange={(e) => setPlaceModal({ ...placeModal, data: { ...placeModal.data, name: e.target.value } })}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#DCE3DA]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3A5F44] mb-1">ตำบลที่ตั้ง *</label>
                <select
                  value={placeModal.data.tambon || placeModal.data.tambon_id || 'bangbaimai'}
                  onChange={(e) => setPlaceModal({ ...placeModal, data: { ...placeModal.data, tambon: e.target.value, tambon_id: e.target.value } })}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#DCE3DA] bg-white"
                >
                  {TAMBON_OPTIONS.filter((t) => t.id !== 'all').map((t) => (
                    <option key={t.id} value={t.id}>{t.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3A5F44] mb-1">หมายเลขหมุดบนแผนที่</label>
                <input
                  type="number"
                  min={1}
                  value={placeModal.data.spot_number || ''}
                  onChange={(e) => setPlaceModal({ ...placeModal, data: { ...placeModal.data, spot_number: Number(e.target.value) } })}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#DCE3DA]"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-semibold text-[#3A5F44] mb-1">พิกัด X (%)</label>
                  <input
                    type="number"
                    step="0.1"
                    min={0}
                    max={100}
                    value={placeModal.data.x}
                    onChange={(e) => setPlaceModal({ ...placeModal, data: { ...placeModal.data, x: Number(e.target.value) } })}
                    className="w-full px-3 py-2 rounded-xl border border-[#DCE3DA]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#3A5F44] mb-1">พิกัด Y (%)</label>
                  <input
                    type="number"
                    step="0.1"
                    min={0}
                    max={100}
                    value={placeModal.data.y}
                    onChange={(e) => setPlaceModal({ ...placeModal, data: { ...placeModal.data, y: Number(e.target.value) } })}
                    className="w-full px-3 py-2 rounded-xl border border-[#DCE3DA]"
                  />
                </div>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#3A5F44] mb-1">รูปภาพประกอบ (อัปโหลดหรือใส่ URL)</label>
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    type="text"
                    value={placeModal.data.image || ''}
                    onChange={(e) => setPlaceModal({ ...placeModal, data: { ...placeModal.data, image: e.target.value } })}
                    className="flex-1 min-w-[200px] px-3.5 py-2 rounded-xl border border-[#DCE3DA]"
                  />
                  <label className="px-4 py-2 rounded-xl bg-[#FAF7F2] border border-[#DCE3DA] text-xs font-semibold text-[#3A5F44] cursor-pointer hover:bg-[#E2E4D9]">
                    <i className="fa-solid fa-upload mr-1.5" />
                    อัปโหลดรูป
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleImageUpload(e.target.files?.[0], (url) => setPlaceModal((m) => ({ ...m, data: { ...m.data, image: url } })))}
                    />
                  </label>
                </div>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#3A5F44] mb-1">ลิงก์วิดีโอสารคดี (YouTube)</label>
                <input
                  type="url"
                  placeholder="https://www.youtube.com/watch?v=..."
                  value={placeModal.data.youtube_url || ''}
                  onChange={(e) => setPlaceModal({ ...placeModal, data: { ...placeModal.data, youtube_url: e.target.value } })}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#DCE3DA]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#3A5F44] mb-1">รายละเอียดสถานที่</label>
                <textarea
                  rows={3}
                  value={placeModal.data.desc || placeModal.data.description || ''}
                  onChange={(e) => setPlaceModal({ ...placeModal, data: { ...placeModal.data, desc: e.target.value, description: e.target.value } })}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#DCE3DA]"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2.5">
              <button type="button" onClick={() => setPlaceModal(null)} className="px-4 py-2 rounded-full text-xs font-semibold border border-[#DCE3DA] text-[#8B7C6A]">
                ยกเลิก
              </button>
              <button type="submit" disabled={placeSaving} className="px-6 py-2 rounded-full text-xs font-semibold bg-[#3A5F44] hover:bg-[#2D4732] text-white">
                {placeSaving ? 'กำลังบันทึก...' : 'บันทึกข้อมูล'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ── MODAL: TAMBON EDIT ── */}
      {tambonModal && (
        <div className="fixed inset-0 z-[80] bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <form onSubmit={handleSaveTambon} className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-7 shadow-2xl border border-[#DCE3DA] my-8">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold text-[#3A5F44]">แก้ไขข้อมูล {tambonModal.name}</h3>
              <button type="button" onClick={() => setTambonModal(null)} className="w-8 h-8 rounded-full hover:bg-[#FAF7F2] text-[#8B7C6A]">
                <i className="fa-solid fa-xmark" />
              </button>
            </div>

            <div className="space-y-4 text-sm">
              <div>
                <label className="block text-xs font-semibold text-[#3A5F44] mb-1">คำโปรยประจำตำบล</label>
                <input
                  type="text"
                  value={tambonModal.tagline || ''}
                  onChange={(e) => setTambonModal({ ...tambonModal, tagline: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#DCE3DA]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3A5F44] mb-1">ประวัติความเป็นมา / เรื่องเล่า</label>
                <textarea
                  rows={4}
                  value={tambonModal.history || ''}
                  onChange={(e) => setTambonModal({ ...tambonModal, history: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#DCE3DA]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3A5F44] mb-1">ภาพปกประจำตำบล</label>
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    type="text"
                    value={tambonModal.cover_image || ''}
                    onChange={(e) => setTambonModal({ ...tambonModal, cover_image: e.target.value })}
                    className="flex-1 min-w-[200px] px-3.5 py-2 rounded-xl border border-[#DCE3DA]"
                  />
                  <label className="px-4 py-2 rounded-xl bg-[#FAF7F2] border border-[#DCE3DA] text-xs font-semibold text-[#3A5F44] cursor-pointer hover:bg-[#E2E4D9]">
                    <i className="fa-solid fa-upload mr-1.5" />
                    อัปโหลดรูป
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleImageUpload(e.target.files?.[0], (url) => setTambonModal((m) => ({ ...m, cover_image: url })))}
                    />
                  </label>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3A5F44] mb-1">ลิงก์เพลย์ลิสต์วิดีโอ YouTube</label>
                <input
                  type="url"
                  value={tambonModal.youtube_playlist || ''}
                  onChange={(e) => setTambonModal({ ...tambonModal, youtube_playlist: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#DCE3DA]"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2.5">
              <button type="button" onClick={() => setTambonModal(null)} className="px-4 py-2 rounded-full text-xs font-semibold border border-[#DCE3DA] text-[#8B7C6A]">
                ยกเลิก
              </button>
              <button type="submit" disabled={tambonSaving} className="px-6 py-2 rounded-full text-xs font-semibold bg-[#3A5F44] hover:bg-[#2D4732] text-white">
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
