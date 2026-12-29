/* Thai text for index.html; the English stays in the HTML.
 * data-i18n="key" replaces an element's text, data-i18n="key@attr" replaces an attribute.
 * Left in English on purpose: names of people, companies, products and technologies, and job titles.
 * After editing either file run: node _tests/test_i18n.mjs */
const TH = {
  "nav.lang": "EN / TH ภาษาไทย",
  // navbar, also used as section headings
  "nav.home": "หน้าแรก",
  "nav.about": "แนะนำตัว",
  "nav.edu": "การศึกษา",
  "nav.serv": "สิ่งที่ทำ",
  "nav.exp": "ประสบการณ์",
  "nav.proj": "ผลงาน",
  "nav.act": "กิจกรรม",
  // home
  "hero.hello": "สวัสดี ขอแนะนำตัว",
  "hero.im": "ทำงานเป็น",
  "hero.sub": "Computer Engineer ที่เปลี่ยนไอเดียให้เป็นแอปมือถือและเว็บระดับ production ทั้งระบบบริหารยานพาหนะ การแพทย์ และจัดส่งสินค้าที่ธุรกิจใช้จริง",
  "hero.projects": "ดูผลงาน",
  "hero.scroll": "เลื่อนลง",
  "cv": "ดาวน์โหลด CV",
  "email": "อีเมล",
  // about
  "about.title": "แนะนำตัว",
  "about.im": "ชื่อ Tham เป็น",
  "about.body": "จบปริญญาตรีวิศวกรรมคอมพิวเตอร์ (มทร.ธัญบุรี) และปริญญาโท Data Engineering (มจพ.) ปัจจุบันทำงานที่ Freewill FX พัฒนาระบบบริหารยานพาหนะที่ใช้งานจริง ทั้งติดตาม GPS แบบ real-time วิดีโอหลายกล้อง และแพลตฟอร์ม KPI คนขับ ครอบคลุมแอป Flutter บน Android, iOS และ Android Box, Go service บน MySQL และ MongoDB ไปจนถึง firmware ภาษา C สำหรับเครื่อง biometric บน RISC-V นอกเวลางานทำแอปการแพทย์ให้แพทย์และทีมพยาบาล ชอบเปลี่ยนโจทย์จริงที่ยุ่งเหยิงให้เป็นซอฟต์แวร์ที่เสถียรและใช้ง่าย",
  "about.years": "ปีประสบการณ์",
  "about.apps": "แอปที่ส่งมอบแล้ว",
  "about.companies": "บริษัท",
  "about.domains": "กลุ่มธุรกิจ",
  // education
  "edu.m.year": "ปริญญาโท · 2022",
  "edu.m.school": "มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ (มจพ.)",
  "edu.m.body": "ศึกษาระดับปริญญาโทด้าน data engineering ทั้ง data pipeline การจัดเก็บ และการประมวลผลข้อมูล สำหรับระบบที่ขับเคลื่อนด้วยการวิเคราะห์ข้อมูล",
  "edu.b.year": "ปริญญาตรี · 2020",
  "edu.b.name": "วิศวกรรมคอมพิวเตอร์",
  "edu.b.school": "มหาวิทยาลัยเทคโนโลยีราชมงคลธัญบุรี (มทร.ธัญบุรี)",
  "edu.b.body": "ปูพื้นฐานด้านซอฟต์แวร์ ฮาร์ดแวร์ และระบบ จุดเริ่มต้นของความสนใจในการสร้างแอปพลิเคชันที่ใช้งานได้จริง",
  // what i do
  "serv.design": "ออกแบบแอปพลิเคชัน",
  "serv.design.body": "ออกแบบ UI/UX บนมือถือให้ตรงกับความต้องการของผู้ใช้จริง ใช้ง่าย สะอาดตา และเร็ว ทั้งบน iOS และ Android",
  "serv.analysis": "วิเคราะห์ระบบ",
  "serv.analysis.body": "วิเคราะห์ระบบก่อนลงมือพัฒนา เปลี่ยนความต้องการให้เป็นแนวทางที่ใช้ได้จริงและขยายระบบได้อย่างมีประสิทธิภาพ",
  "serv.app": "พัฒนาแอป",
  "serv.app.body": "พัฒนาแอป Flutter ที่ทำงานคู่กับ API ซึ่งเขียนด้วย Go และ Node.js โดยทำงานใกล้ชิดกับทีมออกแบบและทีมผลิตภัณฑ์",
  "serv.backend": "พัฒนา Backend",
  "serv.backend.body": "ออกแบบ REST API ด้วย Go บน MySQL และ MongoDB ทั้งระบบยืนยันตัวตน การเชื่อมโยงเหตุการณ์ และการแจ้งเตือน ทำเป็น container ด้วย Docker และ deploy บน Kubernetes",
  // experience
  "exp.timeline": "เส้นทางการทำงาน",
  "exp.health.date": "2025 – ปัจจุบัน",
  "exp.health.name": "ฟรีแลนซ์ · การแพทย์",
  "exp.health.role": "Mobile Developer · ทำงานทางไกล",
  "exp.health.1": "แอปสำหรับแพทย์ของโรงพยาบาลจุฬาภรณ์ Siriraj Salaya และโรงพยาบาลธรรมศาสตร์เฉลิมพระเกียรติ: ประวัติผู้ป่วย แนวโน้มผลแล็บ ใบสั่งยาอิเล็กทรอนิกส์ และการดูภาพถ่ายทางการแพทย์",
  "exp.health.2": "Nursing Progress: จัดการเตียง บันทึกทางการพยาบาล ตารางเวร และพิมพ์ PDF ใช้ได้ทั้งบนมือถือ เว็บ และ desktop (Firestore + MongoDB)",
  "exp.health.3": "Nurse Duty Calendar: ตารางเวรแบบสองมิติ คำขอหยุดเวร ขั้นตอนอนุมัติ และซิงค์ตารางแบบ real-time",
  "exp.ffx.date": "มิ.ย. 2023 – ปัจจุบัน",
  "exp.ffx.role": "Software Engineer · กรุงเทพฯ",
  "exp.ffx.1": "พัฒนา TERMINUS แอปติดตามยานพาหนะ: ติดตาม GPS แบบ real-time พร้อมจัดกลุ่มรถบนแผนที่ ดูเส้นทางย้อนหลัง และระบบวิดีโอ 4 โหมด (ภาพสดผ่าน RTMP, ดูย้อนหลังจาก DVR, ดาวน์โหลดจาก SD card, จอรวมหลายกล้อง)",
  "exp.ffx.2": "แอป Driver KPI และ backend ภาษา Go: คิดคะแนน KPI ตัดทริปให้ตรงกับระบบบนเว็บ ซิงค์เครื่องวัดแอลกอฮอล์ผ่าน BLE และให้คนขับยื่นชี้แจงเหตุการณ์ได้",
  "exp.ffx.3": "Event Dashboard API ภาษา Go: ค้นข้อมูลเหตุการณ์และจัดการหัวข้อแจ้งเตือน ทำเป็น container ด้วย Docker และ deploy บน DigitalOcean Kubernetes",
  "exp.ffx.4": "CTAD-100 เครื่องบันทึกเวลาทำงานแบบ biometric: แอป Android (Java, ใบหน้า + ลายนิ้วมือ) และ firmware บน RISC-V (C) ซิงค์ข้อมูลผ่าน REST และ WebSocket",
  "exp.ffx.5": "งานหลักฝั่ง Flutter บน Android, iOS และ Android Box ที่ขึ้น store แล้ว",
  "exp.vs.date": "พ.ค. 2022 – มี.ค. 2023",
  "exp.vs.role": "Fullstack Developer · นนทบุรี",
  "exp.vs.1": "SiPH Easy แอปสำหรับแพทย์โรงพยาบาลศิริราช ปิยมหาราชการุณย์: รายชื่อผู้ป่วย (IPD / OPD / Plan OR) ผลแล็บ ยา กราฟสัญญาณชีพ ดูภาพ X-ray และคำสั่งแพทย์ทางโทรศัพท์ (ร่วมกับ Atos)",
  "exp.vs.2": "แอปและเว็บ Vansales: บริหารหน่วยขายและวางแผนเส้นทางบน iOS และ Android",
  "exp.med.date": "ธ.ค. 2021 – มี.ค. 2022",
  "exp.med.name": "ฟรีแลนซ์",
  "exp.med.role": "Frontend Developer · ปทุมธานี",
  "exp.med.1": "เว็บแอป Node.js สำหรับระบบจัดการเครื่องมือแพทย์",
  "exp.bw.date": "มิ.ย. 2021 – ต.ค. 2021",
  "exp.bw.role": "Frontend Developer (ฝึกงาน) · ปทุมธานี",
  "exp.bw.1": "พัฒนาเว็บแอปและออกแบบระบบ ERP",
  "stack.title": "เทคโนโลยีที่ใช้",
  "stack.lang": "ภาษาโปรแกรม",
  "stack.fw": "เฟรมเวิร์กและไลบรารี",
  "stack.db": "ฐานข้อมูล",
  "stack.ops": "DevOps และโครงสร้างพื้นฐาน",
  "stack.tools": "เครื่องมือ",
  // projects
  "proj.lead": "ผลงานส่วนหนึ่งที่ออกแบบและพัฒนา ส่วนใหญ่เปิดใช้งานจริงอยู่ในปัจจุบัน",
  "proj.terminus.logo": "โลโก้ TERMINUS",
  "proj.terminus": "แอปสำหรับผู้จัดการยานพาหนะ ติดตามรถแบบ real-time บน Google Maps พร้อมจัดกลุ่มหมุดและดูเส้นทางย้อนหลัง เก็บการแจ้งเตือนไว้ดูแบบออฟไลน์ (Isar) และมีระบบวิดีโอ 4 โหมด ได้แก่ ภาพสดผ่าน RTMP ดูย้อนหลังจาก DVR ดาวน์โหลดจาก SD card และจอรวมหลายกล้อง ล็อกด้วย PIN และ biometric ส่วน GPS ได้รับการรับรองจากกรมการขนส่งทางบก",
  "proj.tracker.logo": "โลโก้ True Delivery Tracker",
  "proj.tracker": "ระบบติดตามการจัดส่งสำหรับ True Business ดูตำแหน่งพนักงานส่งของแบบ real-time และสถานะของใบงานจัดส่งแต่ละใบได้ตลอดกระบวนการ",
  "proj.siph.logo": "โลโก้ SiPH Easy",
  "proj.siph": "แอปผู้ช่วยทางคลินิกสำหรับแพทย์โรงพยาบาลศิริราช ปิยมหาราชการุณย์ มีรายชื่อผู้ป่วย IPD, OPD, Plan Admit และ Plan OR พร้อมผลแล็บ ข้อมูลการใช้ยา กราฟสัญญาณชีพ ดูภาพ X-ray คำสั่งแพทย์ทางโทรศัพท์ และการยืนยันผลแล็บวิกฤต ปลอดภัยด้วย AD login, SMS OTP, PIN และ biometric ส่งมอบร่วมกับ Atos",
  "proj.vansales.logo": "โลโก้ Vansales",
  "proj.vansales": "ระบบบริหารหน่วยขาย Vansales ช่วยทีมขายภาคสนามวางแผนเส้นทางและรับคำสั่งซื้อระหว่างเดินทาง ใช้ได้ทั้งบน iOS และ Android",
  "proj.kpi": "แอปติดตามผลงานและการปฏิบัติตามกฎของคนขับ มีคะแนน KPI รายวัน ประวัติทริป เหตุการณ์ผิดนโยบาย ซิงค์เครื่องวัดแอลกอฮอล์ผ่าน BLE และยื่นชี้แจงเหตุการณ์ได้ในแอป เบื้องหลังเป็น Go service ที่เชื่อมโยง GPS เหตุการณ์ และจุดจอด ยืนยันตัวตนด้วย Firebase OTP + PIN + JWT",
  "proj.event": "REST API ภาษา Go (Gorilla Mux) สำหรับค้นและเชื่อมโยงเหตุการณ์ของรถ เป็นเบื้องหลังของหัวข้อแจ้งเตือนและการจับคู่วิดีโอกับเหตุการณ์ทั้งแพลตฟอร์มบริหารยานพาหนะ ใช้ MySQL เก็บข้อมูลหลัก MongoDB เก็บเหตุการณ์ และส่งขึ้น DigitalOcean Kubernetes ด้วย Docker",
  "proj.hospital": "งานฟรีแลนซ์พัฒนาแอปทางคลินิกให้แพทย์ของโรงพยาบาลจุฬาภรณ์ Siriraj Salaya และโรงพยาบาลธรรมศาสตร์เฉลิมพระเกียรติ ครอบคลุมการตรวจเยี่ยมผู้ป่วยบนวอร์ด ประวัติผู้ป่วย แนวโน้มผลแล็บ ใบสั่งยาอิเล็กทรอนิกส์ ติดตามสัญญาณชีพ และดูภาพถ่ายทางการแพทย์ พร้อมแจ้งเตือนเหตุวิกฤตแบบ real-time",
  "proj.hospital.meta": "ฟรีแลนซ์ · iOS / Android",
  "proj.nursing": "แอปโรงพยาบาลสำหรับพยาบาล จัดการเตียง บันทึกทางการพยาบาลที่รองรับกรณีหลายคนแก้พร้อมกัน รับผู้ป่วยเข้ารักษา ตารางเวร ข้อเสนอแนะของวอร์ด และพิมพ์บันทึกกับ focus list เป็น PDF พัฒนาด้วย Flutter หลายแพลตฟอร์ม (มือถือ เว็บ desktop) บน Firebase Firestore, Realtime Database และ MongoDB",
  "proj.nursing.meta": "ฟรีแลนซ์ · Android / iOS / Web / Desktop",
  "proj.calendar": "แอปจัดตารางเวรพยาบาล มีตารางเวรสองมิติที่ตรึงหัวตารางไว้ คำขอหยุดเวร ขั้นตอนอนุมัติโดยแอดมิน และซิงค์ตารางแบบ real-time พัฒนาด้วย Flutter, GetX และ Firestore ออกแบบใหม่ให้เป็น UI ทางการแพทย์ที่สะอาดตา",
  "proj.calendar.meta": "ฟรีแลนซ์ · Android / iOS",
  "proj.ctad": "แอป Android สำหรับบันทึกเวลาทำงานแบบ biometric จดจำใบหน้า (HLK-AI-10 + ML Kit + TensorFlow Lite) และลายนิ้วมือ (Suprema) รองรับกล้อง UVC, serial I/O และซิงค์กับ cloud ผ่าน REST และ WebSocket เขียนด้วย Java บน SQLite",
  "proj.ctfr": "Embedded firmware ภาษา C สำหรับเครื่อง CTAD-100 บน RISC-V 64-bit (SG2002/CV181X) ควบคุมเซนเซอร์ใบหน้าและลายนิ้วมือผ่าน serial protocol บันทึกลง SQLite และซิงค์กับ cloud ผ่านคำสั่ง REST และ WebSocket",
  "proj.more": "ดูผลงานทั้งหมด (+5)",
  "proj.less": "แสดงน้อยลง",
  // activity
  "act.grad": "งานรับปริญญา",
  "act.grad.alt": "พิธีรับปริญญาของมหาวิทยาลัย",
  "act.grad.body": "ร่วมแสดงความยินดีกับรุ่นพี่ที่สำเร็จการศึกษาในพิธีรับปริญญาของมหาวิทยาลัย",
  "act.github.alt": "โปรไฟล์ GitHub",
  "act.github.body": "ติดตามผลงานและการทดลองแบบโอเพนซอร์สได้ที่ GitHub.com",
  "act.flutter.alt": "การพัฒนาด้วย Flutter และ Dart",
  "act.flutter.body": "พัฒนาแอปมือถือข้ามแพลตฟอร์มด้วย Flutter",
  "act.ffx.alt": "โลโก้บริษัท Freewill FX",
  "act.ffx.body": "Freewill FX ช่วยให้ผู้คนมีชีวิตที่ดีขึ้นและธุรกิจทำงานได้ฉลาดขึ้น ด้วยเทคโนโลยีมือถือและไร้สาย",
  "act.bitbucket.body": "จัดการเวอร์ชันโค้ดและ CI/CD เพื่อ build และส่งมอบ backend service ผ่าน Bitbucket Pipelines",
  "act.firebase.body": "ใช้ Cloud Messaging, Analytics และ Firestore ทำระบบแจ้งเตือนและข้อมูล real-time ในแอปมือถือ",
  "act.cisco.body": "พื้นฐานเครือข่าย ทั้ง routing, switching และการตั้งค่าอุปกรณ์",
  // footer
  "foot.by": "ออกแบบและพัฒนาโดย",
};

const EN = {};
const each = (fn) => document.querySelectorAll("[data-i18n]").forEach((el) => fn(el, ...el.dataset.i18n.split("@")));
each((el, key, attr) => { EN[key] = attr ? el.getAttribute(attr) : el.textContent; }); // before Owl clones anything

function setLang(lang) {
  const dict = lang === "th" ? TH : EN;
  document.documentElement.lang = lang;
  each((el, key, attr) => {
    const text = dict[key] ?? EN[key];
    if (attr) el.setAttribute(attr, text); else el.textContent = text;
  });
  document.querySelector(".lang-toggle").setAttribute("aria-checked", lang === "th");
  try { localStorage.setItem("portfolio_lang", lang); } catch (e) { /* storage blocked */ }
}

let saved = null;
try { saved = localStorage.getItem("portfolio_lang"); } catch (e) { /* storage blocked */ }
if (saved === "th") setLang("th");
document.querySelector(".lang-toggle").addEventListener("click", () => {
  // Text heights differ between languages: hold the text at mid-screen still.
  // Not left to the browser: WebKit 27.2 reports overflow-anchor support but does not move the page.
  const at = scrollY && [...document.querySelectorAll("section [data-i18n], footer [data-i18n]")]
    .find((el) => el.offsetHeight && el.getBoundingClientRect().bottom > innerHeight / 2);
  const top = at && at.getBoundingClientRect().top;
  setLang(document.documentElement.lang === "th" ? "en" : "th");
  if (at) scrollBy({ top: at.getBoundingClientRect().top - top, behavior: "instant" });
});
