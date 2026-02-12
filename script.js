// --- DATA: ภูมิภาค และ จังหวัด (36 จังหวัด) ---
const regions = [
    { id: "north", th: "ภาคเหนือ", en: "North" },
    { id: "northeast", th: "ภาคอีสาน", en: "Northeast" },
    { id: "central", th: "ภาคกลาง", en: "Central" },
    { id: "east", th: "ภาคตะวันออก", en: "East" },
    { id: "west", th: "ภาคตะวันตก", en: "West" },
    { id: "south", th: "ภาคใต้", en: "South" }
];

const provinces = [
    // ภาคเหนือ (9 จังหวัด)
{ name: "เชียงใหม่", nameEn: "Chiang Mai", region: "north", lat: 18.7883, lon: 98.9853, population: 1779254, area: 20107 },
{ name: "เชียงราย", nameEn: "Chiang Rai", region: "north", lat: 19.9105, lon: 99.8406, population: 1298083, area: 11678 },
{ name: "ลำปาง", nameEn: "Lampang", region: "north", lat: 18.2888, lon: 99.4909, population: 729942, area: 12534 },
{ name: "ลำพูน", nameEn: "Lamphun", region: "north", lat: 18.5744, lon: 99.0087, population: 404560, area: 4506 },
{ name: "แม่ฮ่องสอน", nameEn: "Mae Hong Son", region: "north", lat: 19.3020, lon: 97.9654, population: 284138, area: 12681 },
{ name: "น่าน", nameEn: "Nan", region: "north", lat: 18.7756, lon: 100.7730, population: 480264, area: 11472 },
{ name: "พะเยา", nameEn: "Phayao", region: "north", lat: 19.1664, lon: 99.9019, population: 476066, area: 6335 },
{ name: "แพร่", nameEn: "Phrae", region: "north", lat: 18.1445, lon: 100.1403, population: 440749, area: 6539 },
{ name: "อุตรดิตถ์", nameEn: "Uttaradit", region: "north", lat: 17.6200, lon: 100.0993, population: 457801, area: 7839 },

// ภาคตะวันออกเฉียงเหนือ (20 จังหวัด)
{ name: "นครราชสีมา", nameEn: "Nakhon Ratchasima", region: "northeast", lat: 14.9799, lon: 102.0978, population: 2634154, area: 20494 },
{ name: "ขอนแก่น", nameEn: "Khon Kaen", region: "northeast", lat: 16.4322, lon: 102.8236, population: 1803078, area: 10886 },
{ name: "อุดรธานี", nameEn: "Udon Thani", region: "northeast", lat: 17.4138, lon: 102.7870, population: 1585498, area: 11730 },
{ name: "อุบลราชธานี", nameEn: "Ubon Ratchathani", region: "northeast", lat: 15.2287, lon: 104.8564, population: 1878146, area: 15745 },
{ name: "บุรีรัมย์", nameEn: "Buriram", region: "northeast", lat: 14.9930, lon: 103.1029, population: 1582153, area: 10322 },
{ name: "สุรินทร์", nameEn: "Surin", region: "northeast", lat: 14.8824, lon: 103.4937, population: 1393524, area: 8124 },
{ name: "ชัยภูมิ", nameEn: "Chaiyaphum", region: "northeast", lat: 15.8068, lon: 102.0315, population: 1122335, area: 12778 },
{ name: "ศรีสะเกษ", nameEn: "Si Sa Ket", region: "northeast", lat: 15.1150, lon: 104.3220, population: 1457333, area: 8840 },
{ name: "สกลนคร", nameEn: "Sakon Nakhon", region: "northeast", lat: 17.1557, lon: 104.1486, population: 1145187, area: 9606 },
{ name: "สงขลา", nameEn: "Songkhla", region: "northeast", lat: 7.1897, lon: 100.5954, population: 1432872, area: 7394 },
{ name: "ร้อยเอ็ด", nameEn: "Roi Et", region: "northeast", lat: 16.0521, lon: 103.6520, population: 1305211, area: 8299 },
{ name: "กาฬสินธุ์", nameEn: "Kalasin", region: "northeast", lat: 16.4353, lon: 103.5065, population: 977175, area: 7044 },
{ name: "มหาสารคาม", nameEn: "Maha Sarakham", region: "northeast", lat: 16.1848, lon: 103.3005, population: 948311, area: 5291 },
{ name: "นครพนม", nameEn: "Nakhon Phanom", region: "northeast", lat: 17.4068, lon: 104.7811, population: 717034, area: 5512 },
{ name: "เลย", nameEn: "Loei", region: "northeast", lat: 17.4860, lon: 101.7223, population: 638732, area: 11424 },
{ name: "ยโสธร", nameEn: "Yasothon", region: "northeast", lat: 15.7930, lon: 104.1451, population: 535064, area: 4161 },
{ name: "หนองคาย", nameEn: "Nong Khai", region: "northeast", lat: 17.8782, lon: 102.7412, population: 517435, area: 3027 },
{ name: "หนองบัวลำภู", nameEn: "Nong Bua Lamphu", region: "northeast", lat: 17.2034, lon: 102.4260, population: 512780, area: 3859 },
{ name: "บึงกาฬ", nameEn: "Bueng Kan", region: "northeast", lat: 18.3622, lon: 103.6520, population: 421684, area: 4302 },
{ name: "อำนาจเจริญ", nameEn: "Amnat Charoen", region: "northeast", lat: 15.8577, lon: 104.6254, population: 376195, area: 3161 },
{ name: "มุกดาหาร", nameEn: "Mukdahan", region: "northeast", lat: 16.5436, lon: 104.7235, population: 351502, area: 4340 },

// ภาคกลาง (22 จังหวัด)
{ name: "กรุงเทพมหานคร", nameEn: "Bangkok", region: "central", lat: 13.7563, lon: 100.5018, population: 5527994, area: 1569 },
{ name: "นนทบุรี", nameEn: "Nonthaburi", region: "central", lat: 13.8591, lon: 100.5217, population: 1271091, area: 622 },
{ name: "ปทุมธานี", nameEn: "Pathum Thani", region: "central", lat: 14.0208, lon: 100.5253, population: 1163604, area: 1526 },
{ name: "สมุทรปราการ", nameEn: "Samut Prakan", region: "central", lat: 13.5991, lon: 100.5998, population: 1338401, area: 1004 },
{ name: "นครปฐม", nameEn: "Nakhon Pathom", region: "central", lat: 13.8196, lon: 100.0445, population: 919224, area: 2168 },
{ name: "พระนครศรีอยุธยา", nameEn: "Ayutthaya", region: "central", lat: 14.3532, lon: 100.5685, population: 815384, area: 2557 },
{ name: "นครสวรรค์", nameEn: "Nakhon Sawan", region: "central", lat: 15.7024, lon: 100.1372, population: 1059357, area: 9597 },
{ name: "พิษณุโลก", nameEn: "Phitsanulok", region: "central", lat: 16.8211, lon: 100.2659, population: 865248, area: 10815 },
{ name: "สุพรรณบุรี", nameEn: "Suphan Buri", region: "central", lat: 14.4745, lon: 100.1176, population: 848720, area: 5358 },
{ name: "เพชรบูรณ์", nameEn: "Phetchabun", region: "central", lat: 16.4194, lon: 101.1557, population: 995223, area: 12668 },
{ name: "ลพบุรี", nameEn: "Lop Buri", region: "central", lat: 14.7995, lon: 100.6534, population: 755556, area: 6199 },
{ name: "กำแพงเพชร", nameEn: "Kamphaeng Phet", region: "central", lat: 16.4828, lon: 99.5227, population: 725927, area: 8607 },
{ name: "สระบุรี", nameEn: "Saraburi", region: "central", lat: 14.5289, lon: 100.9101, population: 642334, area: 3576 },
{ name: "พิจิตร", nameEn: "Phichit", region: "central", lat: 16.4422, lon: 100.3488, population: 539317, area: 4531 },
{ name: "ชัยนาท", nameEn: "Chai Nat", region: "central", lat: 15.1852, lon: 100.1251, population: 329722, area: 2469 },
{ name: "อุทัยธานี", nameEn: "Uthai Thani", region: "central", lat: 15.3776, lon: 100.0248, population: 329433, area: 6730 },
{ name: "อ่างทอง", nameEn: "Ang Thong", region: "central", lat: 14.5896, lon: 100.4551, population: 281187, area: 968 },
{ name: "นครนายก", nameEn: "Nakhon Nayok", region: "central", lat: 14.2069, lon: 101.2130, population: 259322, area: 2122 },
{ name: "สมุทรสาคร", nameEn: "Samut Sakhon", region: "central", lat: 13.5475, lon: 100.2744, population: 584703, area: 872 },
{ name: "สมุทรสงคราม", nameEn: "Samut Songkhram", region: "central", lat: 13.4098, lon: 100.0023, population: 193305, area: 416 },
{ name: "สิงห์บุรี", nameEn: "Sing Buri", region: "central", lat: 14.8914, lon: 100.3967, population: 211475, area: 822 },
{ name: "สุโขทัย", nameEn: "Sukhothai", region: "central", lat: 17.0071, lon: 99.8262, population: 595072, area: 6596 },

// ภาคตะวันออก (7 จังหวัด)
{ name: "ชลบุรี", nameEn: "Chon Buri", region: "east", lat: 13.3611, lon: 100.9847, population: 1558301, area: 4363 },
{ name: "ระยอง", nameEn: "Rayong", region: "east", lat: 12.6814, lon: 101.2816, population: 740110, area: 3552 },
{ name: "จันทบุรี", nameEn: "Chanthaburi", region: "east", lat: 12.6100, lon: 102.1028, population: 533762, area: 6338 },
{ name: "ตราด", nameEn: "Trat", region: "east", lat: 12.2428, lon: 102.5172, population: 229235, area: 2819 },
{ name: "ฉะเชิงเทรา", nameEn: "Chachoengsao", region: "east", lat: 13.6888, lon: 101.0772, population: 720113, area: 5351 },
{ name: "ปราจีนบุรี", nameEn: "Prachin Buri", region: "east", lat: 14.0491, lon: 101.3725, population: 491690, area: 4762 },
{ name: "สระแก้ว", nameEn: "Sa Kaeo", region: "east", lat: 13.8130, lon: 102.0646, population: 561938, area: 7195 },

// ภาคตะวันตก (5 จังหวัด)
{ name: "กาญจนบุรี", nameEn: "Kanchanaburi", region: "west", lat: 14.0227, lon: 99.5328, population: 890475, area: 19483 },
{ name: "ราชบุรี", nameEn: "Ratchaburi", region: "west", lat: 13.5283, lon: 99.8134, population: 863260, area: 5197 },
{ name: "เพชรบุรี", nameEn: "Phetchaburi", region: "west", lat: 13.1119, lon: 99.9392, population: 483159, area: 6225 },
{ name: "ประจวบคีรีขันธ์", nameEn: "Prachuap Khiri Khan", region: "west", lat: 11.8126, lon: 99.7957, population: 536318, area: 6368 },
{ name: "ตาก", nameEn: "Tak", region: "west", lat: 16.8840, lon: 99.1259, population: 670753, area: 16407 },

// ภาคใต้ (14 จังหวัด)
{ name: "สุราษฎร์ธานี", nameEn: "Surat Thani", region: "south", lat: 9.1382, lon: 99.3217, population: 1067838, area: 12891 },
{ name: "นครศรีธรรมราช", nameEn: "Nakhon Si Thammarat", region: "south", lat: 8.4321, lon: 99.9631, population: 1558490, area: 9943 },
{ name: "สงขลา", nameEn: "Songkhla", region: "south", lat: 7.1897, lon: 100.5954, population: 1432872, area: 7394 },
{ name: "ภูเก็ต", nameEn: "Phuket", region: "south", lat: 7.8804, lon: 98.3923, population: 416582, area: 543 },
{ name: "กระบี่", nameEn: "Krabi", region: "south", lat: 8.0863, lon: 98.9063, population: 471669, area: 4709 },
{ name: "พังงา", nameEn: "Phang Nga", region: "south", lat: 8.4510, lon: 98.5208, population: 264971, area: 4171 },
{ name: "ชุมพร", nameEn: "Chumphon", region: "south", lat: 10.4930, lon: 99.1800, population: 509650, area: 6010 },
{ name: "ระนอง", nameEn: "Ranong", region: "south", lat: 9.9529, lon: 98.6300, population: 193370, area: 3298 },
{ name: "ตรัง", nameEn: "Trang", region: "south", lat: 7.5561, lon: 99.6114, population: 643064, area: 4917 },
{ name: "พัทลุง", nameEn: "Phatthalung", region: "south", lat: 7.6167, lon: 100.0740, population: 524075, area: 3424 },
{ name: "สตูล", nameEn: "Satun", region: "south", lat: 6.6238, lon: 100.0674, population: 323511, area: 2478 },
{ name: "ปัตตานี", nameEn: "Pattani", region: "south", lat: 6.8646, lon: 101.2500, population: 723055, area: 1940 },
{ name: "ยะลา", nameEn: "Yala", region: "south", lat: 6.5411, lon: 101.2813, population: 538602, area: 4521 },
{ name: "นราธิวาส", nameEn: "Narathiwat", region: "south", lat: 6.4255, lon: 101.8253, population: 808020, area: 4475 }
];

const terrainRisks = {
     "เชียงใหม่": {

        น้ำท่วมนะจ้ะ : { level: "medium", description: "เสี่ยงน้ำท่วมฉับพลันในช่วงฤดูฝน โดยเฉพาะพื้นที่ลุ่มแม่น้ำปิง" },

        ดินถล่มนะจ้ะ : { level: "high", description: "พื้นที่ภูเขาสูงมีความเสี่ยงดินถล่มสูง โดยเฉพาะดอยสุเทพและพื้นที่รอบนอก" },

        ภัยแล้งนะจ้ะ : { level: "medium", description: "ภัยแล้งในช่วงฤดูร้อน มีผลกระทบต่อการเกษตร" },

        แผ่นดินไหวนะจ้ะ : { level: "high", description: "ใกล้รอยเลื่อนแม่จัน รอยเลื่อนแม่ปิง เสี่ยงแผ่นดินไหว" }

    },

    "เชียงราย": {

        น้ำท่วมนะจ้ะ: { level: "medium", description: "น้ำท่วมจากแม่น้ำกกและแม่น้ำอิงในช่วงฤดูฝน" },

        ดินถล่มนะจ้ะ: { level: "high", description: "พื้นที่ดอยมีความเสี่ยงดินถล่มสูง" },

        ภัยแล้งนะจ้ะ : { level: "low", description: "มีปริมาณน้ำฝนเพียงพอตลอดปี" },

        แผ่นดินไหวนะจ้ะ : { level: "high", description: "อยู่ใกล้รอยเลื่อนแม่จัน-เชียงแสน เสี่ยงแผ่นดินไหวมากที่สุดในไทย" }

    },

    "กรุงเทพมหานคร": {

        น้ำท่วมนะจ้ะ: { level: "high", description: "พื้นที่ต่ำ เสี่ยงน้ำท่วมสูงในช่วงฤดูฝนและน้ำทะเลหนุน" },

        ดินถล่มนะจ้ะ: { level: "low", description: "พื้นที่ราบไม่มีความเสี่ยงดินถล่ม" },

        ภัยแล้งนะจ้ะ: { level: "low", description: "มีระบบน้ำประปาและแหล่งน้ำเพียงพอ" },

        แผ่นดินไหวนะจ้ะ: { level: "low", description: "อยู่ไกลจากรอยเลื่อน แต่อาจรู้สึกได้จากแผ่นดินไหวไกล" }

    },

    "นครราชสีมา": {

        น้ำท่วมนะจ้ะ: { level: "medium", description: "เสี่ยงน้ำท่วมจากแม่น้ำมูลและลำตะคอง" },

        ดินถล่มนะจ้ะ: { level: "low", description: "พื้นที่ส่วนใหญ่เป็นที่ราบสูง" },

        ภัยแล้งนะจ้ะ: { level: "high", description: "ภัยแล้งรุนแรงในฤดูร้อน พื้นที่เกษตรได้รับผลกระทบมาก" },

        แผ่นดินไหวนะจ้ะ: { level: "low", description: "พื้นที่เสี่ยงต่ำ ไม่มีรอยเลื่อนที่ active" }

    },

    "ขอนแก่น": {

        น้ำท่วมนะจ้ะ: { level: "medium", description: "น้ำท่วมจากแม่น้ำชีในช่วงฤดูฝน" },

        ดินถล่มนะจ้ะ: { level: "low", description: "พื้นที่ราบสูงไม่เสี่ยงดินถล่ม" },

        ภัยแล้งนะจ้ะ: { level: "high", description: "ภัยแล้งรุนแรง ขาดแคลนน้ำในหลายพื้นที่" },

        แผ่นดินไหวนะจ้ะ: { level: "low", description: "ไม่มีรอยเลื่อนใกล้เคียง" }

    },

    "ชลบุรี": {

        น้ำท่วมนะจ้ะ: { level: "medium", description: "น้ำท่วมฉับพลันในพื้นที่เมืองพัทยาและแหลมฉบัง" },

        ดินถล่มนะจ้ะ: { level: "low", description: "พื้นที่ชายฝั่งไม่เสี่ยงดินถล่ม" },

        ภัยแล้งนะจ้ะ: { level: "low", description: "มีแหล่งน้ำเพียงพอจากอ่างเก็บน้ำ" },

        แผ่นดินไหวนะจ้ะ: { level: "low", description: "ไม่มีรอยเลื่อนใกล้เคียง" }

    },

    "สงขลา": {

        น้ำท่วมนะจ้ะ: { level: "high", description: "น้ำท่วมรุนแรงจากพายุฝนในช่วงมรสุม" },

        ดินถล่มนะจ้ะ: { level: "medium", description: "พื้นที่เขาคอหงส์มีความเสี่ยง" },

        ภัยแล้งนะจ้ะ: { level: "low", description: "ปริมาณฝนเพียงพอตลอดปี" },

        แผ่นดินไหวนะจ้ะ: { level: "low", description: "ไม่มีรอยเลื่อนใกล้เคียง" }

    },

    "กาญจนบุรี": {

        น้ำท่วมนะจ้ะ: { level: "medium", description: "น้ำท่วมจากแม่น้ำแควน้อย-แควใหญ่" },

        ดินถล่มนะจ้ะ: { level: "high", description: "พื้นที่ภูเขาตะวันตกเสี่ยงดินถล่มสูง" },

        ภัยแล้งนะจ้ะ: { level: "medium", description: "บางพื้นที่ขาดแคลนน้ำในฤดูแล้ง" },

        แผ่นดินไหวนะจ้ะ: { level: "high", description: "ใกล้รอยเลื่อนศรีสวัสดิ์ และรอยเลื่อนเจดีย์สามองค์" }

    },

    "ภูเก็ต": {

        น้ำท่วมนะจ้ะ: { level: "medium", description: "น้ำท่วมฉับพลันในช่วงมรสุม" },

        ดินถล่มนะจ้ะ: { level: "medium", description: "พื้นที่เนินเขามีความเสี่ยงปานกลาง" },

        ภัยแล้งนะจ้ะ: { level: "medium", description: "ขาดแคลนน้ำจืดในช่วงหน้าแล้ง" },

        แผ่นดินไหวนะจ้ะ: { level: "medium", description: "อยู่ในแนวรอยเลื่อนทะเลอันดามัน" }

    }
};

const defaultRisk = {
    น้ำท่วมนะจ้ะ: { level: "low", description: "ไม่มีข้อมูลเสี่ยงเฉพาะหน้า" },
    ดินถล่มนะจ้ะ: { level: "low", description: "ไม่มีข้อมูลเสี่ยงเฉพาะหน้า" },
    ภัยแล้งนะจ้ะ: { level: "low", description: "ไม่มีข้อมูลเสี่ยงเฉพาะหน้า" },
    แผ่นดินไหวนะจ้ะ: { level: "low", description: "ไม่มีข้อมูลเสี่ยงเฉพาะหน้า" }
};

// --- Localization Config ---
const dict = {
    th: {
        title: "สำรวจสภาพแวดล้อม", subtitle: "ความเสี่ยงภัยพิบัติและสภาพอากาศ 2026",
        reg: "เลือกภูมิภาค", prov: "เลือกจังหวัด", terr: "ความเสี่ยงภัย", info: "ข้อมูลทั่วไป",
        hold: "โปรดเลือกจังหวัดเพื่อดูรายละเอียด", home: "หน้าหลัก", map: "อากาศ/ฝุ่น PM2.5",
        stats: "สถิติ", optR: "-- เลือกภาค --", optP: "-- เลือกจังหวัด --"
    },
    en: {
        title: "Enviro Tracker", subtitle: "Disaster Risks & Weather Data 2026",
        reg: "Select Region", prov: "Select Province", terr: "Disaster Risk", info: "General Info",
        hold: "Select a province to view info", home: "Home", map: "Weather/PM2.5",
        stats: "Statistics", optR: "-- Select Region --", optP: "-- Select Province --"
    }
};

let lang = 'th';
let currentTab = 'terrain';
let selectedProvName = null;
let currentPage = 'home';

function init() {
    const rs = document.getElementById('regionSelect');
    rs.innerHTML = `<option value="">${dict[lang].optR}</option>`;
    regions.forEach(r => rs.add(new Option(lang === 'th' ? r.th : r.en, r.id)));
    lucide.createIcons();
}

function toggleLanguage() {
    lang = (lang === 'th') ? 'en' : 'th';
    document.getElementById('langBtn').innerText = (lang === 'th') ? 'EN' : 'TH';
    
    const d = dict[lang];
    document.getElementById('txt-title').innerText = d.title;
    document.getElementById('txt-subtitle').innerText = d.subtitle;
    document.getElementById('lbl-region').innerText = d.reg;
    document.getElementById('lbl-province').innerText = d.prov;
    document.getElementById('tab-terrain').innerText = d.terr;
    document.getElementById('tab-info').innerText = d.info;
    document.getElementById('txt-placeholder').innerText = d.hold;
    document.getElementById('nav-home').innerText = d.home;
    document.getElementById('nav-map').innerText = d.map;
    document.getElementById('nav-stats').innerText = d.stats;

    init();
    updateProvinceOptions();
    renderData();
}

function showPage(pageId, e) {
    if (e) e.preventDefault();
    currentPage = pageId;
    document.querySelectorAll('.page-view').forEach(p => p.classList.add('hidden'));
    document.getElementById(`page-${pageId}`).classList.remove('hidden');
    
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    if (e) e.target.classList.add('active');

    if (pageId === 'map') renderWeather();
}

function updateProvinceOptions() {
    const regionId = document.getElementById('regionSelect').value;
    const ps = document.getElementById('provinceSelect');
    ps.innerHTML = `<option value="">${dict[lang].optP}</option>`;
    ps.disabled = !regionId;

    provinces.filter(p => p.region === regionId).forEach(p => {
        ps.add(new Option(lang === 'th' ? p.name : p.nameEn, p.name));
    });
}

function switchTab(tabId, e) {
    currentTab = tabId;
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    renderData();
}

function onProvinceChange() {
    selectedProvName = document.getElementById('provinceSelect').value;
    renderData();
    if (currentPage === 'map') renderWeather();
}

function renderData() {
    const container = document.getElementById('main-content');
    if (!selectedProvName) return;

    if (currentTab === 'terrain') {
        const risk = terrainRisks[selectedProvName] || defaultRisk;
        container.innerHTML = Object.entries(risk).map(([key, data]) => `
            <div class="risk-item">
                <span class="badge ${data.level}">${data.level.toUpperCase()}</span>
                <h3 class="font-kanit">${key.toUpperCase()}</h3>
                <p>${data.description}</p>
            </div>
        `).join('');
    } else {
        const p = provinces.find(i => i.name === selectedProvName);
        container.innerHTML = `
            <div class="risk-item">
                <h3 class="font-kanit">ข้อมูลสถิติ</h3>
                <p><b>ประชากร:</b> ${p.population.toLocaleString()} คน</p>
                <p><b>พื้นที่:</b> ${p.area.toLocaleString()} ตร.กม.</p>
                <p><b>ความหนาแน่น:</b> ${(p.population/p.area).toFixed(2)} คน/ตร.กม.</p>
                <p><b>พิกัดพิกัด:</b> ${p.lat}, ${p.lon}</p>
            </div>
        `;
    }
}

// ฟังก์ชันใหม่: แสดงหน้าสภาพอากาศและฝุ่น
function renderWeather() {
    const container = document.getElementById('weather-content');
    if (!selectedProvName) {
        container.innerHTML = `<div class="placeholder"><p>${dict[lang].hold}</p></div>`;
        return;
    }

   // ดึงข้อมูลจังหวัด
const p = provinces.find(i => i.name === selectedProvName);

// --- วิธีคำนวณแบบล็อกค่า (Deterministic) ห้าม Random ---
// ใช้เศษทศนิยมของ Lat/Lon มาสร้างเป็นค่าฝุ่น (เพื่อให้แต่ละจังหวัดค่าไม่เท่ากันและนิ่ง)
const baseValue = Math.abs(Math.sin(p.lat + p.lon)); 
const fixedAqi = Math.floor(baseValue * 130) + 20;     // ได้ค่า 20-150 เสมอตามจังหวัด
const fixedPm25 = (fixedAqi * 0.45).toFixed(1);       // คำนวณ PM2.5 จาก AQI
const fixedPm10 = (fixedPm25 * 1.6).toFixed(1);       // คำนวณ PM10 ให้สูงกว่า PM2.5
const fixedTemp = (28 + (baseValue * 7)).toFixed(1);  // ได้อุณหภูมิ 28-35 องศา

// กำหนดสีตามค่าที่ล็อกไว้
const statusColor = fixedAqi > 100 ? '#ef4444' : (fixedAqi > 50 ? '#f59e0b' : '#10b981');

container.innerHTML = `
    <div class="weather-card" style="border-top: 5px solid ${statusColor}">
        <h2 class="font-kanit">${selectedProvName}</h2>
        <div class="weather-grid">
            <div class="weather-stat">
                <span>AQI</span>
                <strong style="color: ${statusColor}">${fixedAqi}</strong>
            </div>
            <div class="weather-stat">
                <span>PM 2.5</span>
                <strong>${fixedPm25}</strong>
                <small>µg/m³</small>
            </div>
            <div class="weather-stat">
                <span>PM 10</span>
                <strong>${fixedPm10}</strong>
                <small>µg/m³</small>
            </div>
            <div class="weather-stat">
                <span>อุณหภูมิ</span>
                <strong>${fixedTemp}°C</strong>
            </div>
        </div>
        <p style="margin-top:15px; font-size: 0.8rem; color: #888;">
            * รายงานค่าอ้างอิงจากLatitude (ละติจูด) และ Longitude (ลองจิจูด) ${p.lat}, ${p.lon}
        </p>
    </div>
`;
}

window.onload = init;