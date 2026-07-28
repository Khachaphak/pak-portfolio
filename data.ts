export const roles = [
  "Data Science",
  "Machine Learning",
  "Web & Mobile Application Development",
  "UX / UI Design",
];

export const projects = [
  {
    title: "Predictive CRM Analytics System — Churn Prediction",
    role: "โปรเจกต์กลุ่ม Cerberus · Senior Project",
    badge: "Machine Learning",
    description:
      "รับผิดชอบส่วนโมเดลพยากรณ์การเลิกใช้บริการของลูกค้า (Churn Prediction) ด้วย XGBoost โดยออกแบบฟีเจอร์ 20 ตัว ครอบคลุม 4 กลุ่ม ได้แก่ RFM, Credit, Behavior และ Pre-Churn พร้อมอธิบายผลลัพธ์ให้ทีมขายและการตลาดเข้าใจง่ายผ่าน SHAP เป็นประโยคภาษาไทย ใช้เทคนิค temporal split เพื่อป้องกัน label leakage และฝึกโมเดลด้วยข้อมูลจริงทั้งหมด",
    stack: ["Python", "XGBoost", "SHAP", "VS Code"],
    images: ["/projects/churn1.jpg", "/projects/churn2.png"],
  },
  {
    title: "Library Meeting Room Booking App",
    role: "UX/UI Design Challenge · MK 340 Project",
    badge: "UX / UI Design",
    description:
      "ออกแบบโมบายแอปพลิเคชันสำหรับจองห้องประชุมของห้องสมุดมหาวิทยาลัย เพื่อทดแทนกระบวนการจองแบบเดิมที่ทำด้วยมือ พร้อมจัดทำรายงานฉบับสมบูรณ์แบบ visual-first ประกอบไดอะแกรมที่ออกแบบเอง",
    stack: ["UX Research", "UI Design", "Figma"],
    images: ["/projects/meetingroom.jpg", "/projects/meetingroom1.jpg"],
  },
  {
    title: "SYNC.CO — E-commerce Order Management System",
    role: "Software Engineering / System Analysis and Design",
    badge: "Software Engineering",
    description:
      "วิเคราะห์และออกแบบระบบสั่งซื้อสินค้าออนไลน์ เริ่มจากจัดทำ Product Backlog และ User Story ครอบคลุมผู้ใช้งานหลายบทบาท (ลูกค้า, พนักงานขาย, พนักงานส่งสินค้า) พร้อมประเมิน Story Point แบบ Agile รวม 45 Story Points จากนั้นคำนวณระยะเวลาพัฒนา (Design 10 วัน, Coding 20 วัน, Testing 30 วัน รวมประมาณ 2 เดือน) และประมาณการต้นทุนพัฒนาโดยประมาณ 315 ชั่วโมง คิดเป็นมูลค่า $15,750 พร้อมจัดทำ Gantt Chart แสดงลำดับงานและความสัมพันธ์ระหว่างงาน ปิดท้ายด้วยการออกแบบ UI ระบบครบทุกหน้าจอ ตั้งแต่ Register/Login, ระบบสั่งซื้อและตะกร้าสินค้า, แชทติดต่อฝ่ายขาย, ติดตามสถานะจัดส่ง, ใบแจ้งหนี้ ไปจนถึงแบบฟอร์มให้ feedback",
    stack: ["Requirement Analysis", "User Story & Story Points", "Gantt Chart", "UI/UX Design", "Figma"],
    images: ["/projects/SYNC1.jpg", "/projects/SYNC2.jpg"],
  },
  {
  title: "SYNC — Email Client Web Application",
  role: "Software Engineering / System Analysis and Design · CS 436 Project",
  badge: "Software Engineering",
  description:
    "ร่วมวิเคราะห์และออกแบบเว็บแอปพลิเคชันอีเมล เริ่มจากเขียน User Story ครอบคลุมฟังก์ชันหลัก (Register, Login, Compose/Send Email, Read Email, Delete Email) พร้อมเงื่อนไข validation ที่ชัดเจนในแต่ละ story จากนั้นออกแบบ Activity Diagram แสดง flow การทำงานระหว่างฝั่งผู้ใช้และระบบ, Context Model Diagram สรุปขอบเขตของระบบ SYNC และ Use Case Diagram แสดงความสัมพันธ์ระหว่างผู้ใช้กับฟังก์ชันต่าง ๆ (รวมถึงความสัมพันธ์แบบ extend) ออกแบบ UI ครบทุกหน้าจอ ตั้งแต่ Login/Register, Inbox, Compose Email ไปจนถึง Sent Email พร้อมทำ prototype ทดสอบการใช้งานจริง และบริหารจัดการงานผ่าน JIRA แบบ Agile Sprint (3 sprints พร้อม burndown chart)",
  stack: ["User Story", "Activity Diagram", "Use Case Diagram", "UI/UX Design", "JIRA", "Agile"],
  images: [],
  video: "/projects/sync-demo.mp4",
  },
  {
  title: "The Snake Ladder — Game",
  role: "Object-Oriented Programming · CS 318 Project",
  badge: "Java OOP",
  description:
    "พัฒนาเกมบันไดงูเวอร์ชันดิจิทัลด้วยภาษา Java ตามหลักการ Object-Oriented Programming ออกแบบคลาสหลัก 4 คลาส ได้แก่ BoardGameForm (หน้าต่างเกมหลัก แสดงกระดาน 10x10 ปุ่มทอยลูกเต๋า และตรรกะการเดินหมาก/งู/บันได), Menu (หน้าเมนูหลักพร้อมปุ่ม Start/Exit), PlayerListener (interface สำหรับสื่อสารชื่อผู้เล่นระหว่างหน้าต่าง) และ Setplayer (หน้าต่างให้ผู้เล่นตั้งชื่อก่อนเริ่มเกม) รองรับผู้เล่น 2 คนผลัดกันทอยลูกเต๋า เคลื่อนที่ตามแต้ม ขึ้นบันไดหรือถอยเมื่อเจองู จนถึงช่อง 100 เพื่อประกาศผู้ชนะ",
  stack: ["Java", "OOP", "Java Swing", "UML Class Design"],
  images: ["/projects/TheSnakeLadder1.jpg", "/projects/TheSnakeLadder2.jpg"],
  },
  {
    title: "HydroH2O — Water Intake Tracker",
    role: "Mobile Application · CS 356 Project",
    badge: "Mobile App",
    description:
      "พัฒนาแอปพลิเคชันติดตามการดื่มน้ำด้วย Flutter ประกอบด้วยไฟล์โปรเจกต์ 15 ไฟล์ (models, screens, services, repositories) ออกแบบระบบ SQLite migration, singleton pattern, ระบบนับ streak, เข้ารหัสรหัสผ่านด้วย SHA256 และแสดงผลกราฟด้วย fl_chart",
    stack: ["Flutter", "SQLite", "fl_chart"],
    images: ["/projects/Hydro1.jpg", "/projects/Hydro2.jpg"],
  },
];

export const skillGroups = [
  {
    title: "Languages",
    items: [
      { name: "Thai", pct: 100, note: "Native" },
      { name: "English", pct: 70, note: "B2.1" },
    ],
  },
  {
    title: "Technical Skills",
    items: [
      { name: "Python (ML / XGBoost / SHAP)", pct: 75, note: "75%" },
      { name: "Flutter (Mobile App)", pct: 65, note: "65%" },
      { name: "SQL", pct: 60, note: "60%" },
      { name: "UX / UI Design", pct: 55, note: "55%" },
      { name: "Deep Learning (PyTorch / CNN / Transformer)", pct: 55, note: "55%" },
    ],
  },
];

export const certifications = [
  { image: "/certificates/cert1.jpg"},
  { image: "/certificates/cert2.jpg"},
  { image: "/certificates/cert3.jpg"},
  { image: "/certificates/cert4.jpg"},
  { image: "/certificates/cert5.jpg"},
  { image: "/certificates/cert6.jpg"},
];

export const activities = [
  { date: "9/5/2025", 
    title: "Cybersecurity & IT Empowering Day",
    image: ["/activities/cyber1.png", "/activities/cyber2.png"],
  },
];
