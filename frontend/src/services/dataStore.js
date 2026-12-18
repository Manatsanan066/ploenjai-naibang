import api from './api';
import { INITIAL_PRODUCTS, PRODUCT_CATEGORIES } from '../data/productsData';
import { SPOTS_DATA } from '../data/tambonSpots';

const KEYS = {
  SESSION: 'ploenjai_admin_session',
  CREDS: 'ploenjai_admin_credentials',
  PRODUCTS: 'ploenjai_products_db',
  PLACES: 'ploenjai_places_db',
  TAMBONS: 'ploenjai_tambons_db',
  STOCK: 'ploenjai_product_stock',
};

export const INITIAL_TAMBONS = [
  {
    id: 'bangbaimai',
    name: 'ตำบลบางใบไม้',
    tagline: 'ดินแดนแห่งคลองร้อยสายและอุโมงค์จาก',
    history: 'ชุมชนริมคลองร้อยสายที่มีวิถีชีวิตผูกพันกับต้นจาก ตลาดน้ำประชารัฐ และอู่ต่อเรือโบราณ',
    cover_image: '/images/spots/bangbaimai-umong_jak-1.jpg',
    youtube_playlist: 'https://www.youtube.com/channel/UC993Q_kZ0Q0V_G_nF9919Lw',
  },
  {
    id: 'bangsai',
    name: 'ตำบลบางไทร',
    tagline: 'แหล่งเรียนรู้ภูมิปัญญาน้ำส้มจากและเกษตรอินทรีย์',
    history: 'ชุมชนเกษตรกรรมริมคลองที่สืบทอดการทำน้ำตาลจาก น้ำส้มจาก และภูมิปัญญาท้องถิ่น',
    cover_image: '/images/spots/bangsai-namsom_jak-1.jpg',
    youtube_playlist: 'https://www.youtube.com/channel/UC993Q_kZ0Q0V_G_nF9919Lw',
  },
  {
    id: 'bangpho',
    name: 'ตำบลบางโพธิ์',
    tagline: 'วิถีชนบทริมสายน้ำและกลุ่มแปรรูปใบจากครบวงจร',
    history: 'พื้นที่อนุรักษ์งานหัตถกรรมจากใบจากและอาหารพื้นบ้านลุ่มน้ำตาปี',
    cover_image: '/images/spots/bangpho-bai_jak-1.jpg',
    youtube_playlist: 'https://www.youtube.com/channel/UC993Q_kZ0Q0V_G_nF9919Lw',
  },
  {
    id: 'bangchana',
    name: 'ตำบลบางชนะ',
    tagline: 'ดินแดนแห่งชัยชนะและงานผ้าพิมพ์ลายธรรมชาติ',
    history: 'ชุมชนที่โดดเด่นด้านภูมิปัญญาผ้าพิมพ์ลายจากใบไม้ในท้องถิ่นและประวัติศาสตร์ริมน้ำ',
    cover_image: '/images/spots/bangchana-wicha_pajak-1.jpg',
    youtube_playlist: 'https://www.youtube.com/channel/UC993Q_kZ0Q0V_G_nF9919Lw',
  },
  {
    id: 'khlongnoi',
    name: 'ตำบลคลองน้อย',
    tagline: 'โฮมสเตย์ริมคลองและสวนผลไม้เกษตรอินทรีย์',
    history: 'แหล่งท่องเที่ยวเชิงเกษตร สวนกระท้อนลุงชัย และโฮมสเตย์สัมผัสวิถีประมงพื้นบ้าน',
    cover_image: '/images/spots/khlongnoi-homestay-1.jpg',
    youtube_playlist: 'https://www.youtube.com/channel/UC993Q_kZ0Q0V_G_nF9919Lw',
  },
  {
    id: 'khlongchanak',
    name: 'ตำบลคลองฉนาก',
    tagline: 'วิถีประมงพื้นบ้านและป่าชายเลนปากอ่าวตาปี',
    history: 'ชุมชนปากอ่าวแม่น้ำตาปีที่อุดมสมบูรณ์ด้วยระบบนิเวศป่าชายเลนและอาหารทะเลสด',
    cover_image: '/images/spots/khlongchanak-1.jpg',
    youtube_playlist: 'https://www.youtube.com/channel/UC993Q_kZ0Q0V_G_nF9919Lw',
  },
  {
    id: 'watpradu',
    name: 'ตำบลวัดประดู่',
    tagline: 'ศูนย์กลางประวัติศาสตร์และศิลปวัฒนธรรมริมคลอง',
    history: 'ชุมชนเก่าแก่ที่มีศาสนสถานสำคัญและภูมิปัญญาท้องถิ่นอันทรงคุณค่า',
    cover_image: '/images/spots/watpradu-1.jpg',
    youtube_playlist: 'https://www.youtube.com/channel/UC993Q_kZ0Q0V_G_nF9919Lw',
  },
];

function emitUpdate(type) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('ploenjai:data-updated', { detail: { type } }));
  }
}

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota errors
  }
}

function syncStockMap(products) {
  const map = {};
  products.forEach((p) => {
    map[p.id] = Number(p.stock) || 0;
  });
  writeJson(KEYS.STOCK, map);
}

function authHeaders() {
  const session = getAdminSession();
  return session?.token ? { Authorization: `Bearer ${session.token}` } : {};
}

// ── Authentication ──────────────────────────────────────────

export function getAdminSession() {
  return readJson(KEYS.SESSION, null);
}

function getLocalCreds() {
  return readJson(KEYS.CREDS, {
    username: 'admin',
    email: 'admin@sru.ac.th',
    password: 'admin1234',
    full_name: 'เจ้าหน้าที่โครงการเพลินใจ ในบาง',
  });
}

export async function adminLogin(identifier, password) {
  const cleanId = (identifier || '').trim();
  try {
    const res = await api.post('/api/auth/login', { username: cleanId, password });
    if (res.data?.token) {
      const session = { token: res.data.token, admin: res.data.admin, mode: 'mysql' };
      writeJson(KEYS.SESSION, session);
      return session;
    }
  } catch (err) {
    if (err?.response?.status === 401) {
      throw new Error(err.response?.data?.error || 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง');
    }
    // Fallback เมื่อยังไม่ได้เปิด PHP/MySQL Server
  }

  const creds = getLocalCreds();
  if ((cleanId === creds.username || cleanId === creds.email) && password === creds.password) {
    const session = {
      token: 'local-' + Date.now(),
      admin: { id: 1, username: creds.username, email: creds.email, full_name: creds.full_name },
      mode: 'local',
    };
    writeJson(KEYS.SESSION, session);
    return session;
  }
  throw new Error('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง');
}

export async function adminLogout() {
  try {
    await api.post('/api/auth/logout', {}, { headers: authHeaders() });
  } catch {
    // ignore offline
  }
  localStorage.removeItem(KEYS.SESSION);
}

export async function changeAdminPassword(currentPassword, newPassword) {
  if (!newPassword || newPassword.length < 6) {
    throw new Error('รหัสผ่านใหม่ต้องมีอย่างน้อย 6 ตัวอักษร');
  }
  const session = getAdminSession();
  if (session?.mode === 'mysql') {
    try {
      const res = await api.post(
        '/api/auth/change-password',
        { current_password: currentPassword, new_password: newPassword },
        { headers: authHeaders() }
      );
      return res.data;
    } catch (err) {
      throw new Error(err?.response?.data?.error || 'ไม่สามารถเปลี่ยนรหัสผ่านได้');
    }
  }

  const creds = getLocalCreds();
  if (currentPassword !== creds.password) {
    throw new Error('รหัสผ่านปัจจุบันไม่ถูกต้อง');
  }
  writeJson(KEYS.CREDS, { ...creds, password: newPassword });
  return { success: true, message: 'เปลี่ยนรหัสผ่านเรียบร้อยแล้ว' };
}

// ── Products (ของฝากในบาง) ─────────────────────────────────

function normalizeProduct(p) {
  const catObj =
    PRODUCT_CATEGORIES.find((c) => c.id === p.category || c.label === p.category) ||
    PRODUCT_CATEGORIES[1];
  const category = p.category && p.category !== 'all' ? catObj.id : 'snack';
  const categoryLabel = p.categoryLabel || catObj.label || 'ผลิตภัณฑ์ชุมชน';
  const engName = p.engName || p.nameEn || p.name_en || '';
  const desc = p.desc || p.description || '';
  const image =
    p.image ||
    (Array.isArray(p.gallery) && p.gallery[0]) ||
    (Array.isArray(p.images) && p.images[0]) ||
    '/images/products/pd-01-main.jpg';
  const gallery =
    Array.isArray(p.gallery) && p.gallery.length > 0
      ? [image, ...p.gallery.filter((img) => img !== image)]
      : [image];
  const shopUrl = p.shopUrl || p.shop_url || 'https://shopee.co.th';

  return {
    ...p,
    price: Number(p.price) || 0,
    stock: Number(p.stock) || 0,
    is_visible: p.is_visible === undefined ? true : Boolean(Number(p.is_visible)),
    tambon_id: p.tambon_id || p.tambon || 'all',
    category,
    categoryLabel,
    image,
    images: gallery,
    gallery,
    shop_url: shopUrl,
    shopUrl,
    engName,
    nameEn: engName,
    name_en: engName,
    desc,
    description: desc,
  };
}

export function loadProductsSync() {
  const stored = readJson(KEYS.PRODUCTS, null);
  if (Array.isArray(stored) && stored.length > 0) {
    return stored.map(normalizeProduct);
  }
  const stockMap = readJson(KEYS.STOCK, {});
  const initial = INITIAL_PRODUCTS.map((p) =>
    normalizeProduct({
      ...p,
      stock: stockMap[p.id] !== undefined ? stockMap[p.id] : p.stock,
      is_visible: true,
    })
  );
  return initial;
}

export async function fetchProducts() {
  try {
    const res = await api.get('/api/products');
    if (Array.isArray(res.data) && res.data.length > 0) {
      const list = res.data.map(normalizeProduct);
      writeJson(KEYS.PRODUCTS, list);
      syncStockMap(list);
      return list;
    }
  } catch {
    // fallback to localStorage
  }
  return loadProductsSync();
}

export async function createProduct(payload) {
  const current = loadProductsSync();
  const id = payload.id || `pd-${String(Date.now()).slice(-4)}`;
  const item = normalizeProduct({
    ...payload,
    id,
    sku: payload.sku || `NB-${id.toUpperCase()}`,
    images: payload.image ? [payload.image] : ['/images/products/pd-01-main.jpg'],
  });

  try {
    const res = await api.post('/api/products', item, { headers: authHeaders() });
    if (res.data?.id) {
      const saved = normalizeProduct(res.data);
      const next = [...current, saved];
      writeJson(KEYS.PRODUCTS, next);
      syncStockMap(next);
      emitUpdate('products');
      return saved;
    }
  } catch {
    // fallback local
  }

  const next = [...current, item];
  writeJson(KEYS.PRODUCTS, next);
  syncStockMap(next);
  emitUpdate('products');
  return item;
}

export async function updateProduct(id, patch) {
  const current = loadProductsSync();
  let updatedItem = null;
  const next = current.map((p) => {
    if (p.id !== id) return p;
    const merged = { ...p, ...patch };
    if (patch.image && (!merged.images || merged.images[0] !== patch.image)) {
      merged.images = [patch.image, ...(merged.images || []).filter((img) => img !== patch.image)].slice(0, 4);
    }
    updatedItem = normalizeProduct(merged);
    return updatedItem;
  });

  try {
    await api.put(`/api/products/${encodeURIComponent(id)}`, updatedItem || patch, { headers: authHeaders() });
  } catch {
    // fallback local
  }

  writeJson(KEYS.PRODUCTS, next);
  syncStockMap(next);
  emitUpdate('products');
  return updatedItem;
}

export async function deleteProduct(id) {
  try {
    await api.delete(`/api/products/${encodeURIComponent(id)}`, { headers: authHeaders() });
  } catch {
    // fallback local
  }
  const current = loadProductsSync();
  const next = current.filter((p) => p.id !== id);
  writeJson(KEYS.PRODUCTS, next);
  syncStockMap(next);
  emitUpdate('products');
  return true;
}

// ── Places / Check-in Spots (จุดเช็กอิน) ────────────────────

const SLUG_TO_THAI = {
  bangbaimai: 'บางใบไม้',
  bangsai: 'บางไทร',
  bangpho: 'บางโพธิ์',
  bangchana: 'บางชนะ',
  khlongnoi: 'คลองน้อย',
  khlongchanak: 'คลองฉนาก',
  watpradu: 'วัดประดู่',
};

const THAI_TO_SLUG = Object.fromEntries(Object.entries(SLUG_TO_THAI).map(([k, v]) => [v, k]));

function normalizePlace(s) {
  const rawTambon = s.tambon || s.tambon_id || 'bangbaimai';
  const thaiTambon = SLUG_TO_THAI[rawTambon] || rawTambon;
  const slugTambon = THAI_TO_SLUG[rawTambon] || rawTambon;
  return {
    ...s,
    id: s.id,
    spot_number: s.spot_number ?? s.id,
    tambon: thaiTambon,
    tambon_id: slugTambon,
    name: s.name || '',
    desc: s.desc || s.description || '',
    description: s.description || s.desc || '',
    x: Number(s.x) || 50,
    y: Number(s.y) || 50,
    image: s.image || '',
    youtube_url: s.youtube_url || '',
  };
}

export function loadPlacesSync() {
  const stored = readJson(KEYS.PLACES, null);
  if (Array.isArray(stored) && stored.length > 0) {
    return stored.map(normalizePlace);
  }
  return SPOTS_DATA.map((s) => normalizePlace(s));
}

export async function fetchPlaces() {
  try {
    const res = await api.get('/api/places');
    if (Array.isArray(res.data) && res.data.length > 0) {
      const list = res.data.map(normalizePlace);
      writeJson(KEYS.PLACES, list);
      return list;
    }
  } catch {
    // fallback
  }
  return loadPlacesSync();
}

export async function createPlace(payload) {
  const current = loadPlacesSync();
  const maxId = current.reduce((m, s) => Math.max(m, Number(s.id) || 0), 0);
  const newItem = normalizePlace({
    ...payload,
    id: maxId + 1,
    spot_number: payload.spot_number || maxId + 1,
  });

  try {
    const res = await api.post('/api/places', newItem, { headers: authHeaders() });
    if (res.data?.id) {
      const saved = normalizePlace(res.data);
      const next = [...current, saved];
      writeJson(KEYS.PLACES, next);
      emitUpdate('places');
      return saved;
    }
  } catch {
    // fallback
  }

  const next = [...current, newItem];
  writeJson(KEYS.PLACES, next);
  emitUpdate('places');
  return newItem;
}

export async function updatePlace(id, patch) {
  const current = loadPlacesSync();
  let updatedItem = null;
  const next = current.map((s) => {
    if (String(s.id) !== String(id)) return s;
    updatedItem = normalizePlace({ ...s, ...patch });
    return updatedItem;
  });

  try {
    await api.put(`/api/places/${encodeURIComponent(id)}`, updatedItem || patch, { headers: authHeaders() });
  } catch {
    // fallback
  }

  writeJson(KEYS.PLACES, next);
  emitUpdate('places');
  return updatedItem;
}

export async function deletePlace(id) {
  try {
    await api.delete(`/api/places/${encodeURIComponent(id)}`, { headers: authHeaders() });
  } catch {
    // fallback
  }
  const current = loadPlacesSync();
  const next = current.filter((s) => String(s.id) !== String(id));
  writeJson(KEYS.PLACES, next);
  emitUpdate('places');
  return true;
}

// ── Tambons (7 ตำบล) ─────────────────────────────────────────

export function loadTambonsSync() {
  const stored = readJson(KEYS.TAMBONS, null);
  if (Array.isArray(stored) && stored.length > 0) return stored;
  return INITIAL_TAMBONS;
}

export async function fetchTambons() {
  try {
    const res = await api.get('/api/tambons');
    if (Array.isArray(res.data) && res.data.length > 0) {
      writeJson(KEYS.TAMBONS, res.data);
      return res.data;
    }
  } catch {
    // fallback
  }
  return loadTambonsSync();
}

export async function updateTambon(id, patch) {
  const current = loadTambonsSync();
  let updated = null;
  const next = current.map((t) => {
    if (t.id !== id) return t;
    updated = { ...t, ...patch };
    return updated;
  });

  try {
    await api.put(`/api/tambons/${encodeURIComponent(id)}`, updated || patch, { headers: authHeaders() });
  } catch {
    // fallback
  }

  writeJson(KEYS.TAMBONS, next);
  emitUpdate('tambons');
  return updated;
}

// ── Image Upload (Backend /uploads + Local Resize Fallback) ─

function fileToCompressedDataUrl(file, maxWidth = 900) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('อ่านไฟล์รูปภาพไม่สำเร็จ'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => resolve(String(reader.result));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export async function uploadImageFile(file) {
  const formData = new FormData();
  formData.append('file', file);
  try {
    const res = await api.post('/api/upload', formData, {
      headers: {
        ...authHeaders(),
        'Content-Type': 'multipart/form-data',
      },
    });
    if (res.data?.url) {
      return res.data.url;
    }
  } catch {
    // fallback to compressed DataURL when PHP backend is offline
  }
  return fileToCompressedDataUrl(file);
}
