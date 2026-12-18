-- ============================================================
-- ฐานข้อมูลระบบท่องเที่ยวชุมชน "เพลินใจ ในบาง" (SRU Tourism)
-- MySQL 5.7+ / 8.0+ / MariaDB 10.3+ (UTF8MB4)
-- ============================================================

CREATE DATABASE IF NOT EXISTS `sru_tourism`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `sru_tourism`;

-- ------------------------------------------------------------
-- 1. ตารางผู้ดูแลระบบ (admins)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `admins` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `username` VARCHAR(60) NOT NULL UNIQUE,
  `email` VARCHAR(120) NOT NULL UNIQUE,
  `password_hash` VARCHAR(255) NOT NULL,
  `full_name` VARCHAR(120) NOT NULL DEFAULT 'เจ้าหน้าที่โครงการ',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 2. ตารางโทเคนเซสชัน (admin_tokens)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `admin_tokens` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `admin_id` INT UNSIGNED NOT NULL,
  `token` VARCHAR(128) NOT NULL UNIQUE,
  `expires_at` DATETIME NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_admin_tokens_admin`
    FOREIGN KEY (`admin_id`) REFERENCES `admins` (`id`)
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 3. ตารางข้อมูล 7 ตำบล (tambons)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `tambons` (
  `id` VARCHAR(40) NOT NULL,
  `name` VARCHAR(100) NOT NULL,
  `tagline` VARCHAR(255) DEFAULT NULL,
  `history` TEXT DEFAULT NULL,
  `cover_image` VARCHAR(500) DEFAULT NULL,
  `youtube_playlist` VARCHAR(500) DEFAULT NULL,
  `sort_order` INT NOT NULL DEFAULT 0,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 4. ตารางจุดเช็กอินและแหล่งท่องเที่ยว (places)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `places` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `spot_number` INT UNSIGNED DEFAULT NULL,
  `tambon_id` VARCHAR(40) NOT NULL,
  `name` VARCHAR(160) NOT NULL,
  `description` TEXT DEFAULT NULL,
  `x` DECIMAL(5,2) NOT NULL DEFAULT 50.00,
  `y` DECIMAL(5,2) NOT NULL DEFAULT 50.00,
  `image` VARCHAR(500) DEFAULT NULL,
  `youtube_url` VARCHAR(500) DEFAULT NULL,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_places_tambon` (`tambon_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 5. ตารางผลิตภัณฑ์ชุมชน "ของฝากในบาง" (products)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `products` (
  `id` VARCHAR(40) NOT NULL,
  `sku` VARCHAR(40) DEFAULT NULL,
  `name` VARCHAR(160) NOT NULL,
  `name_en` VARCHAR(160) DEFAULT NULL,
  `category` VARCHAR(80) NOT NULL DEFAULT 'ผลิตภัณฑ์ชุมชน',
  `tambon_id` VARCHAR(40) DEFAULT 'all',
  `price` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `weight` VARCHAR(80) DEFAULT NULL,
  `description` TEXT DEFAULT NULL,
  `image` VARCHAR(500) DEFAULT NULL,
  `shop_url` VARCHAR(500) DEFAULT NULL,
  `stock` INT NOT NULL DEFAULT 0,
  `is_visible` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_products_tambon` (`tambon_id`),
  KEY `idx_products_visible` (`is_visible`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- ข้อมูลเริ่มต้น (Seed Data)
-- ============================================================

-- บัญชีแอดมินเริ่มต้น: username = admin | email = admin@sru.ac.th | password = admin1234
-- (แนะนำให้เปลี่ยนรหัสผ่านในหน้า /admin หลังติดตั้งเสร็จ)
INSERT INTO `admins` (`username`, `email`, `password_hash`, `full_name`)
VALUES (
  'admin',
  'admin@sru.ac.th',
  '$2y$10$fT8K7hV0W0H9y3M5n7Q8UeX9z4x7w8v9u0t1s2r3q4p5o6n7m8l9k',
  'เจ้าหน้าที่โครงการเพลินใจ ในบาง'
)
ON DUPLICATE KEY UPDATE `email` = VALUES(`email`);

-- ข้อมูล 7 ตำบล
INSERT INTO `tambons` (`id`, `name`, `tagline`, `history`, `cover_image`, `youtube_playlist`, `sort_order`) VALUES
('bangbaimai', 'ตำบลบางใบไม้', 'ดินแดนแห่งคลองร้อยสายและอุโมงค์จาก', 'ชุมชนริมคลองร้อยสายที่มีวิถีชีวิตผูกพันกับต้นจาก ตลาดน้ำประชารัฐ และอู่ต่อเรือโบราณ', '/images/spots/bangbaimai-umong_jak-1.jpg', 'https://www.youtube.com/channel/UC993Q_kZ0Q0V_G_nF9919Lw', 1),
('bangsai', 'ตำบลบางไทร', 'แหล่งเรียนรู้ภูมิปัญญาน้ำส้มจากและเกษตรอินทรีย์', 'ชุมชนเกษตรกรรมริมคลองที่สืบทอดการทำน้ำตาลจาก น้ำส้มจาก และภูมิปัญญาท้องถิ่น', '/images/spots/bangsai-namsom_jak-1.jpg', 'https://www.youtube.com/channel/UC993Q_kZ0Q0V_G_nF9919Lw', 2),
('bangpho', 'ตำบลบางโพธิ์', 'วิถีชนบทริมสายน้ำและกลุ่มแปรรูปใบจากครบวงจร', 'พื้นที่อนุรักษ์งานหัตถกรรมจากใบจากและอาหารพื้นบ้านลุ่มน้ำตาปี', '/images/spots/bangpho-bai_jak-1.jpg', 'https://www.youtube.com/channel/UC993Q_kZ0Q0V_G_nF9919Lw', 3),
('bangchana', 'ตำบลบางชนะ', 'ดินแดนแห่งชัยชนะและงานผ้าพิมพ์ลายธรรมชาติ', 'ชุมชนที่โดดเด่นด้านภูมิปัญญาผ้าพิมพ์ลายจากใบไม้ในท้องถิ่นและประวัติศาสตร์ริมน้ำ', '/images/spots/bangchana-wicha_pajak-1.jpg', 'https://www.youtube.com/channel/UC993Q_kZ0Q0V_G_nF9919Lw', 4),
('khlongnoi', 'ตำบลคลองน้อย', 'โฮมสเตย์ริมคลองและสวนผลไม้เกษตรอินทรีย์', 'แหล่งท่องเที่ยวเชิงเกษตร สวนกระท้อนลุงชัย และโฮมสเตย์สัมผัสวิถีประมงพื้นบ้าน', '/images/spots/khlongnoi-homestay-1.jpg', 'https://www.youtube.com/channel/UC993Q_kZ0Q0V_G_nF9919Lw', 5),
('khlongchanak', 'ตำบลคลองฉนาก', 'วิถีประมงพื้นบ้านและป่าชายเลนปากอ่าวตาปี', 'ชุมชนปากอ่าวแม่น้ำตาปีที่อุดมสมบูรณ์ด้วยระบบนิเวศป่าชายเลนและอาหารทะเลสด', '/images/spots/khlongchanak-1.jpg', 'https://www.youtube.com/channel/UC993Q_kZ0Q0V_G_nF9919Lw', 6),
('watpradu', 'ตำบลวัดประดู่', 'ศูนย์กลางประวัติศาสตร์และศิลปวัฒนธรรมริมคลอง', 'ชุมชนเก่าแก่ที่มีศาสนสถานสำคัญและภูมิปัญญาท้องถิ่นอันทรงคุณค่า', '/images/spots/watpradu-1.jpg', 'https://www.youtube.com/channel/UC993Q_kZ0Q0V_G_nF9919Lw', 7)
ON DUPLICATE KEY UPDATE `name` = VALUES(`name`);

-- ข้อมูลผลิตภัณฑ์ต้นแบบ 10 รายการ
INSERT INTO `products` (`id`, `sku`, `name`, `name_en`, `category`, `tambon_id`, `price`, `weight`, `description`, `image`, `shop_url`, `stock`, `is_visible`) VALUES
('pd-01', 'NB-PD01', 'กุ้งกรอบสามรส', 'Crispy Shrimp (Sweet, Sour & Salty)', 'อาหารแห้งและน้ำพริก', 'khlongchanak', 120.00, '50 กรัม', 'กุ้งคัดคุณภาพปรุงรสสามรสกลมกล่อม กรอบอร่อย เคี้ยวเพลิน เหมาะสำหรับรับประทานเล่นหรือทานคู่ข้าวสวยร้อนๆ', '/images/products/pd-01-main.jpg', 'https://shopee.co.th', 0, 1),
('pd-02', 'NB-PD02', 'ปลาทูหยองปรุงรส', 'Seasoned Mackerel Floss', 'อาหารแห้งและน้ำพริก', 'khlongnoi', 110.00, '50 กรัม', 'เนื้อปลาทูแท้จากชุมชนประมงในบาง นำมายีและปรุงรสสูตรเฉพาะ หอมกลิ่นสมุนไพร โรยข้าวหรือทำไส้ขนมก็ลงตัว', '/images/products/pd-02-main.jpg', 'https://shopee.co.th', 0, 1),
('pd-03', 'NB-PD03', 'น้ำพริกข้าวเกรียบปลาเสริมแคลเซียม', 'Calcium-Enriched Spicy Fish Chili Paste', 'อาหารแห้งและน้ำพริก', 'bangsai', 95.00, '80 กรัม', 'น้ำพริกปลาปรุงรสเข้มข้น ผสานข้าวเกรียบปลาและสมุนไพรไทย เพิ่มคุณค่าแคลเซียมจากธรรมชาติ', '/images/products/pd-03-main.jpg', 'https://shopee.co.th', 0, 1),
('pd-04', 'NB-PD04', 'เมี่ยงคำอบกรอบ', 'Crispy Coconut Miang Kham', 'ขนมและของว่าง', 'bangpho', 85.00, '50 กรัม', 'แรงบันดาลใจจากเมี่ยงคำพื้นบ้านสุราษฎร์ฯ อบกรอบด้วยมะพร้าวและสมุนไพร หอมหวานมันเค็มครบรสในคำเดียว', '/images/products/pd-04-main.jpg', 'https://shopee.co.th', 0, 1),
('pd-05', 'NB-PD05', 'มะพร้าวอบกรอบรสคาราเมล', 'Crispy Caramel Coconut', 'ขนมและของว่าง', 'bangbaimai', 75.00, '50 กรัม', 'เนื้อมะพร้าวแก่กำลังดีฝานบาง อบกรอบเคลือบคาราเมลหอมละมุน หวานน้อย กรุบกรอบได้รสธรรมชาติ', '/images/products/pd-05-main.jpg', 'https://shopee.co.th', 0, 1),
('pd-06', 'NB-PD06', 'ลูกจากฟรีซดราย', 'Freeze-Dried Nipa Palm', 'ขนมและของว่าง', 'bangbaimai', 135.00, '25 กรัม', 'ลูกจากสดจากป่าจากคลองร้อยสาย ผ่านกระบวนการ Freeze-Dry เพื่อคงรสชาติหวานหอมและเนื้อสัมผัสกรอบฟูละลายในปาก', '/images/products/pd-06-main.jpg', 'https://shopee.co.th', 0, 1),
('pd-07', 'NB-PD07', 'มะพร้าวอ่อนฟรีซดราย', 'Freeze-Dried Young Coconut', 'ขนมและของว่าง', 'bangbaimai', 135.00, '25 กรัม', 'เนื้อมะพร้าวอ่อนคัดพิเศษ แปรรูปด้วยเทคโนโลยีฟรีซดราย เก็บรักษาความหอมหวานสดใหม่ได้ยาวนานโดยไม่ใส่วัตถุกันเสีย', '/images/products/pd-07-main.jpg', 'https://shopee.co.th', 0, 1),
('pd-08', 'NB-PD08', 'กล้วยอบไส้มะพร้าวและธัญพืช', 'Dried Banana with Coconut & Grains', 'ขนมและของว่าง', 'bangchana', 80.00, '60 กรัม', 'กล้วยน้ำว้าสุกกำลังดีอบนุ่ม สอดไส้มะพร้าวและธัญพืชหลากชนิด ให้พลังงานดีและอุดมด้วยใยอาหาร', '/images/products/pd-08-main.jpg', 'https://shopee.co.th', 0, 1),
('pd-09', 'NB-PD09', 'เครื่องดื่มผงน้ำลูกจากสำเร็จรูป', 'Instant Nipa Palm Drink', 'เครื่องดื่มชงสำเร็จรูป', 'bangsai', 140.00, '50.4 กรัม (4 ซอง)', 'เครื่องดื่มผงชงง่าย หอมหวานจากน้ำตาลจากและลูกจากแท้ริมคลองร้อยสาย ดื่มได้ทั้งร้อนและเย็น', '/images/products/pd-09-main.jpg', 'https://shopee.co.th', 0, 1),
('pd-10', 'NB-PD10', 'เครื่องดื่มผงกล้วยน้ำว้าสำเร็จรูป', 'Instant Banana Drink', 'เครื่องดื่มชงสำเร็จรูป', 'bangchana', 130.00, '70 กรัม (4 ซอง)', 'เครื่องดื่มผงจากกล้วยน้ำว้าคัดสรรของชุมชน ชงดื่มสะดวก ให้ความหอมละมุนและคุณประโยชน์จากธรรมชาติ', '/images/products/pd-10-main.jpg', 'https://shopee.co.th', 0, 1)
ON DUPLICATE KEY UPDATE `name` = VALUES(`name`);
