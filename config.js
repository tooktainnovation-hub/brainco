// ============================================================
//  ไฟล์นี้คือจุดเดียวที่ต้องแก้เมื่อราคา โปร หรือลิงก์เปลี่ยน
//  แก้ด้วย Notepad ได้เลย แล้วบันทึก
//  ระวังอย่าลบเครื่องหมาย " , { } [ ]
// ============================================================
window.SITE = {
  updated: "29 ธันวาคม 2569",

  price: {
    normal: 8900,     // ราคาปกติ
    retail: 4990,     // ราคาขายปลีก
    facebook: 3990    // ราคาซื้อผ่าน Facebook (ใส่ 0 เพื่อซ่อน)
  },

  // โปรชั่วคราว เช่น โปรเลขเบิ้ล จะแสดงเฉพาะช่วงวันที่กำหนด แล้วหายเอง
  // วันที่เขียนแบบ ปีค.ศ.-เดือน-วัน   ตัวอย่าง (ลบ // หน้าบรรทัดเพื่อเปิดใช้):
  promos: [
    // { name: "โปร 1.1", price: 4590, start: "2027-01-01", end: "2027-01-01", note: "สั่งผ่าน ...", link: "line" },
  ],

  links: {
    facebook: "https://www.facebook.com/share/1LfgiNuaUg/",
    line: "https://line.me/R/ti/p/@digitalfocus",
    shopee: "https://s.shopee.co.th/113mho9An4",
    tiktok: "https://vt.tiktok.com/ZS9Uu1Fh9heXA-5GzXH/",
    map: "https://maps.app.goo.gl/P1KF6r8mnu2V1TxW6",
    howto: "https://youtu.be/0tG8-Ke64ss",
    news: "https://youtu.be/_4oYBd6Ng3w"
  },

  // คลิปรีวิวจากอินฟลู: ใส่ลิงก์ Reel ของ Facebook หรือคลิป TikTok หนึ่งบรรทัดต่อหนึ่งคลิป
  clips: [
    ["รีวิวจากพี่หมอยา", "https://www.tiktok.com/@morya_papunchong/video/7623635144439549185"],
    ["ดูสมาธิของตัวเองแบบเรียลไทม์", "https://www.facebook.com/reel/2071192253664025/"],
    ["สมองล้า ไม่ต้องเดาอีกต่อไป", "https://www.facebook.com/reel/1451034736388163/"],
    ["โฟกัสไม่อยู่ ลองดูคลิปนี้", "https://www.facebook.com/reel/1390159659050638/"],
    ["รีวิวเล่าแบบเป็นกันเอง", "https://www.facebook.com/reel/1983953125874517/"]
  ],

  // โพสต์ลูกค้าที่มาบริษัท: ["คำบรรยาย", "ลิงก์โพสต์หรือ Reel", ความสูงกรอบโพสต์] ใส่เฉพาะคนที่มาบริษัทจริง
  visits: [
    ["บรรยากาศลูกค้าที่แวะมาทดลองใช้", "https://www.facebook.com/reel/1370603742807013/"],
    ["28 ธ.ค. 2569", "https://www.facebook.com/permalink.php?story_fbid=pfbid02TGcRPkGXrkfg91A9PKH7CYKRNmqPNgCoyBRptGGnjm6t7TsXjB1BjjPf4dJrRpPYl&id=61581609465585", 662],
    ["14 ธ.ค. 2569", "https://www.facebook.com/permalink.php?story_fbid=pfbid0ywY4oTghLrKyLmTbt5hNTHfi5YTCNNoqLLZbeK573gMDCGvUBeqqCWmLYUcBzyR7l&id=61581609465585", 662],
    ["2 ธ.ค. 2569", "https://www.facebook.com/permalink.php?story_fbid=pfbid02q6Tzv73LRyqCiwuKYAcsFaSvC3UoF58HCBAHTDkgvj26ER3MugoejL27syEvuysYl&id=61581609465585", 643],
    ["24 พ.ย. 2569", "https://www.facebook.com/permalink.php?story_fbid=pfbid024uxdMUJPKtBQzPWegMyMhbF3JwTUn7zcL8BwmQ8mVySBo6jLckKDFftubmdVsvq5l&id=61581609465585", 662],
    ["17 พ.ย. 2569", "https://www.facebook.com/permalink.php?story_fbid=pfbid02zNmBKpVNXUxLwCj7hBzcyKYusuUZkTmNppRsUYmM5URefRAHeCMuUF46rcWqAfvcl&id=61581609465585", 623],
    ["15 ต.ค. 2569", "https://www.facebook.com/permalink.php?story_fbid=pfbid0DoDNtt3EomZzdtetf9tTo92eTivLBnkvbGeMtQfLD2AaqAGp5g57KXKKYommQXMLl&id=61581609465585", 604]
  ],

  // วิธีเก็บสายคาดที่ถูกต้อง
  care: [
    ["คลิปวิธีเก็บที่ถูกต้อง", "https://www.facebook.com/reel/1646972739737653/"],
    ["ภาพสรุป: เก็บแบบไหนถนอมเซนเซอร์", "https://www.facebook.com/permalink.php?story_fbid=pfbid0f5uXPwmaeaN2C1JKBKPiyHT9UFWFyhUj3h9jeudkrReMCtJ3VkHPji6i4wkc541rl&id=61581609465585", 546]
  ],

  // คำถามที่พบบ่อย: เพิ่มได้โดยคัดลอกหนึ่งบรรทัด
  faq: [
    ["ทดลองใช้ก่อนซื้อได้ไหม", "ได้ นัดมาทดลองฟรีที่บริษัท ดิจิตอล โฟกัส ตึก SMB ซอยลาดพร้าว 130 แยก 2 โทร 02-136-8989 หรือทักแชต"],
    ["ราคาเท่าไร", "ราคาปกติ 8,900 บาท ราคาขายปลีก 4,990 บาท และราคาพิเศษ 3,990 บาท เฉพาะซื้อผ่าน Facebook"],
    ["สั่งซื้อได้ที่ไหน", "Facebook BrainCo by Digital Focus, LINE @digitalfocus, Shopee และ TikTok Shop (ร้านค้าใน TikTok)"],
    ["มีเก็บเงินปลายทางไหม", "เก็บเงินปลายทางได้เมื่อสั่งผ่าน Shopee เท่านั้น"],
    ["รับประกันกี่ปี", "รับประกัน 1 ปี เสียเปลี่ยนตัวใหม่ ตามเงื่อนไขของบริษัท"],
    ["เปิดเครื่องและจับคู่อย่างไร", "กดปุ่มค้าง 2 วินาทีเพื่อเปิดหรือปิด กดค้าง 5 วินาทีเพื่อจับคู่ แล้วเลือกชื่อเครื่องที่ขึ้นต้นด้วย Clear- ในแอป My BrainCo (แอปของ BrainCo)"],
    ["ไฟแต่ละสีหมายถึงอะไร", "ฟ้ากะพริบช้า = รอเชื่อมต่อ, ฟ้ากะพริบเร็ว = กำลังจับคู่, เขียวติด 30 วินาทีแล้วดับ = จับคู่สำเร็จ, เขียวกะพริบช้า = กำลังชาร์จ, เขียวติดค้าง = ชาร์จเต็ม, แดงกะพริบ = แบตต่ำกว่า 10% หรือชาร์จผิดปกติ"],
    ["ชาร์จนานไหม ใช้ได้กี่ชั่วโมง", "ชาร์จประมาณ 2.5 ชั่วโมง ใช้ได้ประมาณ 10 ชั่วโมง พอร์ตชาร์จ USB-C"],
    ["ปล่อยไฟฟ้าเข้าร่างกายไหม", "ไม่ปล่อย อุปกรณ์อ่านสัญญาณสมองอย่างเดียว"],
    ["ใช้รักษาโรคได้ไหม", "ไม่ได้ เป็นอุปกรณ์ช่วยฝึกสมาธิ ไม่ใช่เครื่องมือแพทย์"],
    ["สินค้ามาจากประเทศไหน", "เทคโนโลยีเริ่มที่ Harvard Innovation Lab (ศูนย์บ่มเพาะนวัตกรรมของฮาร์วาร์ด) สหรัฐอเมริกา ผลิตที่หางโจว ประเทศจีน"]
  ]
};
