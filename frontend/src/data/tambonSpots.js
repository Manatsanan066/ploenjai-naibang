import bangsaiImg from '../assets/bangsai.jpg';
import bgAqua from '../assets/bg-aqua.jpg';
import bgHero from '../assets/bg2.jpg';
import manam1 from '../assets/manam1.jpg';
import { SPOT_GALLERIES } from './spotGalleries.js';

export const TAMBON_CONFIG = {
  บางใบไม้: {
    id: 'bangbaimai',
    color: '#2D5A27',
    playlist: 'https://youtube.com/playlist?list=PLgzk4yRjpkuOlu8dk2vHpcvJbHQbi1H3d',
  },
  บางไทร: {
    id: 'bangsai',
    color: '#0284C7',
    playlist: 'https://youtube.com/playlist?list=PLgzk4yRjpkuMmWXNu112RYHOuU9dKNsLX',
  },
  บางโพธิ์: {
    id: 'bangpho',
    color: '#D97706',
    playlist: 'https://youtube.com/playlist?list=PLgzk4yRjpkuOVwEdbOFx46Bkriyi0mZlt',
  },
  บางชนะ: {
    id: 'bangchana',
    color: '#7C3AED',
    playlist: 'https://youtube.com/playlist?list=PLgzk4yRjpkuOSHDmA5ZkIHBFRSufRhsNz',
  },
  คลองน้อย: {
    id: 'khlongnoi',
    color: '#DB2777',
    playlist: 'https://youtube.com/playlist?list=PLgzk4yRjpkuPaDAII_-mrQOeMPD3WyMy3',
  },
  คลองฉนาก: {
    id: 'khlongchanak',
    color: '#0D9488',
    playlist: 'https://youtube.com/playlist?list=PLgzk4yRjpkuNWybl_NCBVACIApk5e0FGq',
  },
};

export const SPOTS_DATA = [
  // ตำบลบางใบไม้ (1-6)
  { id: 1, name: 'วัดบางใบไม้', tambon: 'บางใบไม้', x: 41.5, y: 50.0, images: SPOT_GALLERIES.bangbaimai.wat_bangbaimai, desc: 'ศูนย์รวมจิตใจและจุดเริ่มต้นประวัติศาสตร์กว่า 200 ปีของชาวบางใบไม้ ดินแดนแห่งคลองร้อยสาย' },
  { id: 2, name: 'กิจกรรมสานหมาน้ำ', tambon: 'บางใบไม้', x: 45.5, y: 57.5, images: [manam1, ...SPOT_GALLERIES.bangbaimai.khanom_jak], desc: 'เรียนรู้ภูมิปัญญาการสานภาชนะตักน้ำจากกาบหมาก ภูมิปัญญาดั้งเดิมของชาวสวนริมคลอง' },
  { id: 3, name: 'ล่องเรือคลองร้อยสาย', tambon: 'บางใบไม้', x: 39.2, y: 60.5, images: [bgAqua, ...SPOT_GALLERIES.bangbaimai.umong_jak], desc: 'นั่งเรือหางยาวสัมผัสวิถีชีวิตริมสองฝั่งคลอง ชมธรรมชาติอันร่มรื่นของลุ่มน้ำตาปี' },
  { id: 4, name: 'อุโมงค์จาก', tambon: 'บางใบไม้', x: 41.5, y: 70.5, images: SPOT_GALLERIES.bangbaimai.umong_jak, desc: 'เส้นทางล่องเรือลอดอุโมงค์ต้นจากธรรมชาติที่โค้งเข้าหากันอย่างสวยงามเป็นเอกลักษณ์' },
  { id: 5, name: 'สวนลุงสงค์ ศูนย์การเรียนรู้การสกัดเย็นน้ำมันมะพร้าว', tambon: 'บางใบไม้', x: 44.8, y: 79.5, images: SPOT_GALLERIES.bangbaimai.suan_lungsong, desc: 'แหล่งเรียนรู้การแปรรูปมะพร้าวครบวงจรและการผลิตน้ำมันมะพร้าวสกัดเย็นคุณภาพดี' },
  { id: 6, name: 'ตลาดน้ำประชารัฐบางใบไม้', tambon: 'บางใบไม้', x: 51.5, y: 63.0, images: SPOT_GALLERIES.bangbaimai.talad_nam, desc: 'ตลาดน้ำวิถีชุมชน รวบรวมอาหารพื้นบ้าน ขนมโบราณ และผลผลิตทางการเกษตรของชาวในบาง' },

  // ตำบลบางไทร (7-12)
  { id: 7, name: 'วัดบางกล้วย', tambon: 'บางไทร', x: 44.0, y: 8.0, images: SPOT_GALLERIES.bangsai.wat_bangkluai, desc: 'วัดเก่าแก่ริมคลองบางกล้วย สะท้อนสถาปัตยกรรมและวิถีพุทธของชุมชนปากแม่น้ำ' },
  { id: 8, name: 'บางไทรอโรคยา', tambon: 'บางไทร', x: 47.5, y: 22.0, images: SPOT_GALLERIES.bangsai.arokaya, desc: 'แหล่งเรียนรู้สมุนไพรพื้นบ้านและการดูแลสุขภาพด้วยภูมิปัญญาแพทย์แผนไทย' },
  { id: 9, name: 'บ้านปลา', tambon: 'บางไทร', x: 43.8, y: 28.5, images: SPOT_GALLERIES.bangsai.ban_pla, desc: 'เขตอนุรักษ์พันธุ์สัตว์น้ำริมคลอง แหล่งเรียนรู้ระบบนิเวศป่าชายเลนและพันธุ์ปลาน้ำกร่อย' },
  { id: 10, name: 'โรงเรียนป่าจาก', tambon: 'บางไทร', x: 47.8, y: 33.0, images: SPOT_GALLERIES.bangsai.rongrian_pajak, desc: 'พื้นที่เรียนรู้ระบบนิเวศป่าจากและการใช้ประโยชน์จากต้นจากอย่างยั่งยืน' },
  { id: 11, name: 'แหล่งเรียนรู้การทำน้ำส้มจาก น้ำหวานจาก', tambon: 'บางไทร', x: 59.5, y: 26.5, images: [...SPOT_GALLERIES.bangsai.namsom_jak, bangsaiImg], desc: 'ชมกระบวนการปาดงวงจากเพื่อเก็บน้ำหวานสด นำมาหมักเป็นน้ำส้มจากรสกลมกล่อม' },
  { id: 12, name: 'อู่ต่อเรือช่างวิโรจน์', tambon: 'บางไทร', x: 40.2, y: 40.5, images: SPOT_GALLERIES.bangsai.utor, desc: 'สืบสานงานช่างฝีมือการต่อเรือไม้พื้นบ้าน พาหนะสำคัญคู่สายน้ำคลองร้อยสาย' },

  // ตำบลบางโพธิ์ (13-18)
  { id: 13, name: 'ค่ายไก่ชนณรงค์ศักดิ์', tambon: 'บางโพธิ์', x: 25.0, y: 13.0, images: SPOT_GALLERIES.bangpho.kaichon, desc: 'แหล่งเพาะเลี้ยงและอนุรักษ์สายพันธุ์ไก่ชนพื้นบ้านตามวิถีวัฒนธรรมท้องถิ่น' },
  { id: 14, name: 'ต้นมะพร้าวสามยอด', tambon: 'บางโพธิ์', x: 33.0, y: 6.8, images: SPOT_GALLERIES.bangpho.maphrao3yod, desc: 'ความมหัศจรรย์ทางธรรมชาติของต้นมะพร้าวหายากที่เป็นจุดแวะชมของชุมชนบางโพธิ์' },
  { id: 15, name: 'วัดโชติการาม (วัดดอนไผ่)', tambon: 'บางโพธิ์', x: 29.0, y: 18.0, images: SPOT_GALLERIES.bangpho.wat_chotikaram, desc: 'วัดสำคัญคู่ตำบลบางโพธิ์ที่มีตำนานเล่าขานเกี่ยวกับต้นโพธิ์ใหญ่ริมน้ำในอดีต' },
  { id: 16, name: 'โรงมะพร้าวครบวงจร', tambon: 'บางโพธิ์', x: 21.0, y: 21.5, images: SPOT_GALLERIES.bangpho.rong_maphrao, desc: 'ชมกระบวนการแปรรูปมะพร้าวตั้งแต่การปอก ขูด คั้น ไปจนถึงผลิตภัณฑ์ต่าง ๆ' },
  { id: 17, name: 'ฟาร์มเพาะกุ้งทะเล ท้องทรายมารีนฟาร์ม', tambon: 'บางโพธิ์', x: 21.0, y: 28.5, images: SPOT_GALLERIES.bangpho.rong_maphrao, desc: 'แหล่งเพาะเลี้ยงสัตว์น้ำชายฝั่งและการจัดการฟาร์มกุ้งทะเลที่ได้มาตรฐาน' },
  { id: 18, name: 'กลุ่มแปรรูปใบจากครบวงจร', tambon: 'บางโพธิ์', x: 22.5, y: 36.5, images: SPOT_GALLERIES.bangpho.bai_jak, desc: 'สร้างมูลค่าเพิ่มจากใบจาก สู่ผลิตภัณฑ์หัตถกรรมและของใช้ที่เป็นมิตรต่อสิ่งแวดล้อม' },

  // ตำบลบางชนะ (19-24)
  { id: 19, name: 'วัดบางขยาราม', tambon: 'บางชนะ', x: 36.0, y: 33.5, images: SPOT_GALLERIES.bangchana.wat_bangchayaram, desc: 'วัดเก่าแก่ริมคลองในตำบลบางชนะ ศูนย์กลางประเพณีและวัฒนธรรมของชุมชน' },
  { id: 20, name: 'ภูมิปัญญาวิชาป่าจาก', tambon: 'บางชนะ', x: 66.2, y: 32.5, images: SPOT_GALLERIES.bangchana.wicha_pajak, desc: 'ถ่ายทอดองค์ความรู้การใช้ประโยชน์จากต้นจากทุกส่วนตามวิถีคนอยู่กับป่า' },
  { id: 21, name: 'แหล่งเรียนรู้วิชาผ้าพิมพ์ลายจากธรรมชาติ', tambon: 'บางชนะ', x: 56.8, y: 38.0, images: SPOT_GALLERIES.bangchana.plakachang, desc: 'สร้างสรรค์ลวดลายบนผืนผ้าด้วยใบไม้และสีสกัดจากธรรมชาติในท้องถิ่น (Eco-Printing)' },
  { id: 22, name: 'กลุ่มผ้ามัดย้อม (ชุมชนโรงเรียนวัดประสิทธิธาราม)', tambon: 'บางชนะ', x: 67.2, y: 43.0, images: SPOT_GALLERIES.bangchana.ban_nang_sangob, desc: 'งานหัตถกรรมผ้ามัดย้อมสีธรรมชาติที่สะท้อนอัตลักษณ์ของชุมชนบางชนะ' },
  { id: 23, name: 'บ้านนางสงบ เรียนรู้วิถีชีวิตริมน้ำ', tambon: 'บางชนะ', x: 58.2, y: 47.5, images: SPOT_GALLERIES.bangchana.ban_nang_sangob, desc: 'สัมผัสวิถีชีวิตเรียบง่ายริมคลอง เรียนรู้การทำขนมพื้นบ้านและภูมิปัญญาในครัวเรือน' },
  { id: 24, name: 'อู่ต่อเรือบางชนะ', tambon: 'บางชนะ', x: 63.5, y: 52.5, images: SPOT_GALLERIES.bangchana.utor, desc: 'แหล่งอนุรักษ์ภูมิปัญญาการต่อเรือไม้แบบดั้งเดิมของช่างฝีมือตำบลบางชนะ' },

  // ตำบลคลองน้อย (25-30)
  { id: 25, name: 'ศูนย์ฝึกลิงคลองน้อย', tambon: 'คลองน้อย', x: 13.0, y: 53.5, images: SPOT_GALLERIES.khlongnoi.ling, desc: 'เรียนรู้ความผูกพันและภูมิปัญญาการฝึกลิงกังเก็บมะพร้าวคู่สวนเกษตรภาคใต้' },
  { id: 26, name: 'โฮมสเตย์คลองน้อย', tambon: 'คลองน้อย', x: 16.5, y: 47.0, images: SPOT_GALLERIES.khlongnoi.homestay, desc: 'ที่พักสัมผัสบรรยากาศสวนผลไม้และสายน้ำคลองร้อยสายอย่างใกล้ชิด' },
  { id: 27, name: 'วัดบุญบันเทิง (ต้นไทรเก็บกระดูก)', tambon: 'คลองน้อย', x: 27.5, y: 57.5, images: SPOT_GALLERIES.khlongnoi.wat_bun, desc: 'วัดสำคัญของตำบลคลองน้อยที่มีเรื่องราวประวัติศาสตร์ท้องถิ่นอันน่าสนใจ' },
  { id: 28, name: 'อู่ต่อเรือช่างกบ', tambon: 'คลองน้อย', x: 26.2, y: 67.5, images: SPOT_GALLERIES.khlongnoi.utor, desc: 'ชมการซ่อมแซมและต่อเรือไม้พื้นบ้านด้วยความประณีตจากประสบการณ์จริง' },
  { id: 29, name: 'สาธิตการทำคันเบ็ดตกกุ้ง', tambon: 'คลองน้อย', x: 11.0, y: 70.5, images: SPOT_GALLERIES.khlongnoi.kanbet, desc: 'ภูมิปัญญาการเหลาคันเบ็ดตกกุ้งแม่น้ำตาปีที่เป็นเอกลักษณ์เฉพาะตัว' },
  { id: 30, name: 'สวนกระท้อนลุงชัย', tambon: 'คลองน้อย', x: 23.2, y: 77.5, images: SPOT_GALLERIES.khlongnoi.khanomjak, desc: 'สวนผลไม้ขึ้นชื่อของคลองน้อย แหล่งปลูกกระท้อนคุณภาพดีรสชาติหวานนุ่ม' },

  // ตำบลคลองฉนาก (31-36)
  { id: 31, name: 'วัดแหลมทอง', tambon: 'คลองฉนาก', x: 84.8, y: 30.5, images: SPOT_GALLERIES.khlongchanak.wat_laemthong, desc: 'วัดริมน้ำในพื้นที่คลองฉนาก แหล่งยึดเหนี่ยวจิตใจของชาวประมงและชาวสวน' },
  { id: 32, name: 'วัดนทีคมเขต', tambon: 'คลองฉนาก', x: 81.5, y: 37.5, images: SPOT_GALLERIES.khlongchanak.wat_natee, desc: 'ศาสนสถานสำคัญริมสายน้ำที่สะท้อนประวัติศาสตร์การตั้งถิ่นฐานของชาวคลองฉนาก' },
  { id: 33, name: 'ศาลาพ่อตาหินกลิ้ง', tambon: 'คลองฉนาก', x: 84.5, y: 44.5, images: SPOT_GALLERIES.khlongchanak.sala_phota, desc: 'สิ่งศักดิ์สิทธิ์คู่ชุมชนที่ชาวประมงและชาวบ้านให้ความเคารพศรัทธา' },
  { id: 34, name: 'การทำปลากุเลาร้า', tambon: 'คลองฉนาก', x: 81.5, y: 50.0, images: SPOT_GALLERIES.khlongchanak.saphan, desc: 'ภูมิปัญญาการถนอมอาหารแปรรูปปลากุเลาจากปากแม่น้ำตาปีจนเป็นของดีขึ้นชื่อ' },
  { id: 35, name: 'โรงพยาบาลส่งเสริมสุขภาพตำบลคลองฉนาก', tambon: 'คลองฉนาก', x: 92.2, y: 51.0, images: SPOT_GALLERIES.khlongchanak.saphan, desc: 'ศูนย์ดูแลสุขภาวะและส่งเสริมการแพทย์แผนไทยและการดูแลสุขภาพชุมชน' },
  { id: 36, name: 'อู่ต่อเรือคลองฉนาก', tambon: 'คลองฉนาก', x: 86.5, y: 58.5, images: SPOT_GALLERIES.khlongchanak.utor, desc: 'แหล่งต่อเรือประมงพื้นบ้านที่รองรับวิถีชีวิตชาวเลและชาวคลองปากอ่าว' },
].map((spot) => ({
  ...spot,
  image: spot.image || (spot.images && spot.images[0]) || bgHero,
}));
