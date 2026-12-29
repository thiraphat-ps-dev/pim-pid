/* Lessons. Each episode unlocks a group of physical keys, so Thai (Kedmanee)
   and English (QWERTY) share the same nine episodes. Every line may only use
   keys unlocked so far: run `node check-content.mjs` after editing. */
const ROWS = [
  ['Backquote', 'Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus', 'Equal'],
  ['KeyQ', 'KeyW', 'KeyE', 'KeyR', 'KeyT', 'KeyY', 'KeyU', 'KeyI', 'KeyO', 'KeyP', 'BracketLeft', 'BracketRight', 'Backslash'],
  ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyG', 'KeyH', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon', 'Quote'],
  ['KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB', 'KeyN', 'KeyM', 'Comma', 'Period', 'Slash'],
];
const CHARS = {
  th: {
    base: ['_ๅ/-ภถุึคตจขช', 'ๆไำพะัีรนยบลฃ', 'ฟหกดเ้่าสวง', 'ผปแอิืทมใฝ'],
    shift: ['%+๑๒๓๔ู฿๕๖๗๘๙', '๐"ฎฑธํ๊ณฯญฐ,ฅ', 'ฤฆฏโฌ็๋ษศซ.', '()ฉฮฺ์?ฒฬฦ'],
  },
  en: {
    base: ['`1234567890-=', 'qwertyuiop[]\\', "asdfghjkl;'", 'zxcvbnm,./'],
    shift: ['~!@#$%^&*()_+', 'QWERTYUIOP{}|', 'ASDFGHJKL:"', 'ZXCVBNM<>?'],
  },
};
/* 0-3 left pinky→index, 4 thumb, 5-8 right index→pinky */
const FINGER = [
  [0, 0, 1, 2, 3, 3, 5, 5, 6, 7, 8, 8, 8],
  [0, 1, 2, 3, 3, 5, 5, 6, 7, 8, 8, 8, 8],
  [0, 1, 2, 3, 3, 5, 5, 6, 7, 8, 8],
  [0, 1, 2, 3, 3, 5, 5, 6, 7, 8],
];

const EPISODES = [
  {
    scene: 'meeting', title: 'ประชุมเช้า ตาจะปิด', wall: '#f4c60b',
    keys: 'KeyA KeyS KeyD KeyF KeyJ KeyK KeyL Semicolon',
    intro: 'เจ๊ต้องจดรายงานการประชุม แต่หนังตาหนักมาก ช่วยพิมพ์แทนที พิมพ์ผิดทีเปลือกตาเจ๊จะตกลงมาอีกนิด',
    note: 'รอบนี้มีแค่ 8 ปุ่ม รายงานเลยอ่านไม่รู้เรื่อง ไม่ต่างจากของจริง',
    th: { drill: ['ฟหกด ฟหกด วสา่ วสา่', 'กา สา วา ฟา หา ดา ก่า ส่า'], words: ['หาว ดาว กาว สาว ว่าว', 'กวาด หวด ฟาด สาด กาก'], lines: ['กาหาว สาวหาว ดาวหาว', 'สาวกวาดหาด กาด่าสาว', 'กาด่าว่าสาวกาก สาวฟาดกา'] },
    en: { drill: ['asdf asdf ;lkj ;lkj', 'as ad la ja ka fa sa da'], words: ['sad dad lad ask fall', 'salad flask alas lass'], lines: ['a sad lad asks dad', 'dad adds a salad; all fall', 'alas; a lass asks a flask'] },
    end: [
      ['เจ๊ได้เลื่อนตำแหน่ง', 'หัวหน้าประทับใจที่มีคนตื่นอยู่คนเดียวทั้งห้อง ตอนนี้เจ๊เป็นผู้จัดการฝ่ายลืมตา'],
      ['เจ๊หลับแบบมืออาชีพ', 'ตาปิดแต่พยักหน้าตรงจังหวะ ทุกคนเลยนึกว่าเห็นด้วย เจ๊เพิ่งรับงานเพิ่มไปสามโปรเจกต์'],
      ['เจ๊กรนใส่ไมค์', 'ฝ่ายไอทีตัดเสียงกรนไปทำเสียงเรียกเข้าของบริษัทแล้ว ใช้ทุกสาขา'],
    ],
  },
  {
    scene: 'lice', title: 'เหาบุกหงอน', wall: '#6fd0a0',
    keys: 'KeyG KeyH Quote',
    intro: 'เหามาเปิดหมู่บ้านจัดสรรบนหงอนเจ๊ พิมพ์ถูกหนึ่งช่วง เหาย้ายออกหนึ่งครัวเรือน พิมพ์ผิดมันจะเปิดเพลงเต้น',
    note: 'นิ้วชี้ต้องเอื้อมเข้ากลาง เอื้อมเสร็จกลับบ้านด้วย อย่าไปค้างบ้านเขา',
    th: { drill: ['เก เห เด เส ก้ ห้ ด้ ส้', 'เง เก้ง ง้าง เด้ง เห้ง กง'], words: ['เหา เกา เหงา ง่วง ว่าง', 'เก้า ห้า เห่า เด้ง เก่ง'], lines: ['สาวเหงา เกาเหา เหาเหงา', 'เหาว่าง เหาเดาดวงสาว', 'เหาด่าสาวว่าเกาเก่ง'] },
    en: { drill: ['fg fg jh jh gh gh', "ha ga ah ag dad's lad's"], words: ['has gag half glass flash', 'gash hash shall flag glad'], lines: ['a hag has half a flag', "dad's gag has a flash", 'all lads shall gag; aha'] },
    end: [
      ['เหาย้ายออกครบ', 'เหาฝากคำอำลาไว้ว่า "ทำเลดี แต่เจ้าของบ้านพิมพ์แรงไป" เจ๊หัวโล่งในรอบสามปี'],
      ['เหายอมจ่ายค่าเช่า', 'ไม่ได้ย้ายออก แต่เซ็นสัญญาแล้ว เจ๊มีรายได้เสริมเดือนละสองบาท'],
      ['เหาจัดคอนเสิร์ต', 'บัตรหมดในห้านาที หงอนเจ๊รองรับผู้ชมได้สี่พันตัว รอบเย็นยังมีที่ว่าง'],
    ],
  },
  {
    scene: 'debt', title: 'หนีหนี้เจ้าห่าน', wall: '#ff7a55',
    keys: 'KeyQ KeyW KeyE KeyR KeyU KeyI KeyO KeyP',
    intro: 'เจ๊ยืมข้าวเปลือกเจ้าห่านไว้สองกำมือ ดอกเบี้ยตอนนี้เท่าโรงสี พิมพ์ลื่นเจ๊วิ่งลื่น พิมพ์ผิดเจ๊สะดุดขาตัวเอง',
    note: 'แถวบนใช้นิ้วเดิมยืดขึ้นไป ข้อมือไม่ต้องยกตาม',
    th: { drill: ['พา ไพ ดำ ดี รา นา ยา ๆ', 'กำ ไร นี รี ยำ นำ ไว ๆ'], words: ['หนี หนี้ พี่ ยาย นาย รวย', 'น้ำ ร้าน ไหว้ สวย กำไร'], lines: ['พี่หนีหนี้ หนี้หนีพี่', 'ยายพาย่าหนี ย่าพายายหาย', 'รวยหนี้ไว ๆ หนีไวด้วย', 'เงาดำ ๆ นี่นาย ๆ'] },
    en: { drill: ['qa ws ed rf uj ik ol p;', 'we us or up if so who per'], words: ['owe flee poor pride loose', 'require rope horse rider'], lines: ['we owe four; we flee', 'please ask our poor horse', 'he who owes a goose is a hero', 'our horse is up for sale'] },
    end: [
      ['เจ๊วิ่งทะลุเส้นชัย', 'วิ่งเพลินไปเข้างานมาราธอนพอดี ได้เหรียญทอง เอาไปจำนำใช้หนี้ห่านเรียบร้อย'],
      ['ห่านตามทันแต่เหนื่อย', 'สองฝ่ายนั่งหอบข้างทาง ตกลงผ่อนเดือนละเมล็ด หมดหนี้ปี 2611'],
      ['เจ๊ไปล้างจานบ้านห่าน', 'ห่านมีจานหกร้อยใบ และห่านกินข้าววันละเก้ามื้อ'],
    ],
  },
  {
    scene: 'sneak', title: 'กลับบ้านดึก ยายหลับ', wall: '#5a72f0',
    keys: 'KeyT KeyY BracketLeft BracketRight',
    intro: 'ตีสอง เจ๊ต้องย่องผ่านยายไปให้ถึงเตียง พิมพ์ผิดหนึ่งที พื้นบ้านลั่นหนึ่งที ยายหูดีกว่าโซนาร์',
    note: 'ปุ่มกลางเป็นของนิ้วชี้ทั้งคู่ ห้ามแย่งกัน',
    th: { drill: ['กะ ดะ กัด ดัด บา ลา บะ ละ', 'รับ ลับ นับ กลับ หลับ ละ'], words: ['กลับ บ้าน หลับ ระวัง วัน', 'บันได เสียง เบา ๆ สลบ'], lines: ['กลับบ้านเบา ๆ ระวังยาย', 'บันไดลั่น ยายลั่นด้วย', 'บ้านนี้เลี้ยงไก่ ไก่กลับสาย', 'ยายหลับ ย่าหลับ ไร้เสียงดัง'] },
    en: { drill: ['ft ft jy jy ty ty yt', 'at it to try yet toy they'], words: ['quiet late sleepy tiptoe', 'stairs thirty party stay'], lines: ['tiptoe past the sleepy lady', 'the stairs hate all of us', 'it is late; try to stay quiet', 'they thought i was a ghost'] },
    end: [
      ['เจ๊ถึงเตียงแบบนินจา', 'เงียบจนเจ๊เองยังไม่รู้ว่าถึงแล้ว ยืนย่องอยู่บนหมอนอีกครึ่งชั่วโมง'],
      ['ยายลืมตาข้างเดียว', 'ยายไม่พูดอะไร แค่วางนาฬิกาปลุกตีห้าไว้ข้างหมอนเจ๊ แล้วหลับต่อ'],
      ['ยายเปิดไฟทั้งบ้าน', 'พบว่าญาติสิบสองคนนั่งรออยู่ในห้องรับแขกตั้งแต่สี่ทุ่ม พร้อมสไลด์ประกอบ'],
    ],
  },
  {
    scene: 'cook', title: 'ร้านตามสั่ง ตามใจไฟ', wall: '#ffb9a3',
    keys: 'KeyZ KeyX KeyC KeyV KeyM Comma Period Slash',
    intro: 'เจ๊เปิดร้านตามสั่งวันแรก ลูกค้าสั่งแปลก ๆ ทั้งนั้น พิมพ์ออเดอร์ให้ถูก พิมพ์ผิดไฟในกระทะจะไม่ใช่ไฟในกระทะอีกต่อไป',
    note: 'แถวล่างให้งอนิ้วลงมา ไม่ใช่ก้มหน้าลงมา',
    th: { drill: ['ผา ปา แก อา ทา มา ใส ฝา', 'แม่ ไป ใบ ผม ทอ ฝน อม แผ'], words: ['ผัดไทย แม่ ไม่ ใส่ แกง', 'หมา แมว ปลา ฝา อร่อย ไหม้'], lines: ['ผัดไทย ไม่ใส่ผัดไทย', 'กะเพราไก่ ไม่ใส่ไก่ ไก่ทำ', 'ไม่ใส่ผัก ใส่แฟนเก่าแทน', 'ไฟไหม้แล้วแม่ หอมมาก'] },
    en: { drill: ['az sx dc fv jm k, l. ;/', 'am, me, my, cup. mix. vet.'], words: ['spicy, crispy, extra, mild', 'pizza, omelet, chef, vomit'], lines: ['pad thai, skip the pad thai.', 'six chefs, zero skill.', 'my omelet called the police.', 'extra fire, extra drama.'] },
    end: [
      ['ร้านได้ดาวหนึ่งดวง', 'เป็นไข่ดาว แต่ก็ถือว่าได้ดาว คิวยาวไปถึงปากซอย ส่วนใหญ่มาถามทาง'],
      ['ลูกค้าได้อาหารผิดทุกโต๊ะ', 'แต่ทุกคนไม่กล้าบอก เพราะเจ๊ถือตะหลิวอยู่ รีวิวเลยห้าดาวทั้งหมด'],
      ['เมนูใหม่: ถ่าน', 'เผาหมดทุกอย่างรวมเมนู นักชิมบอกว่า "กล้าหาญ" แล้วขอเงินคืน'],
    ],
  },
  {
    scene: 'borrow', title: 'เป็ดเพื่อนเก่า ทักมาทำไม', wall: '#bd9cff',
    keys: 'KeyB KeyN',
    intro: 'เป็ดหายไปสามปี วันนี้ทักมาว่า "ว่างไหม" เจ๊รู้เลย ช่วยพิมพ์ตอบให้เป็ดถอย พิมพ์ผิดเงินจะปลิวออกจากกระเป๋าเอง',
    note: 'สองปุ่มนี้คนไทยมองแป้นบ่อยสุด อดใจไว้',
    th: { drill: ['กิ ดิ สิ มิ มือ ลือ หือ', 'กิน ดิน หิน ยืม ลืม ดื่ม'], words: ['เงิน เดือน เพื่อน ยืม ลืม', 'สิ้น บิล มื้อ หิว เดิน'], lines: ['เพื่อนยืมเงิน เงินลืมเพื่อน', 'สิ้นเดือนนี้ สิ้นลมพอดี', 'เงินเดือนมา บิลยืนรอ', 'สามปีแล้ว เพื่อนยังไม่ลืมยืม'] },
    en: { drill: ['fb fb jn jn bn nb', 'in on be an no bin ban nib'], words: ['bank, money, never, broke', 'friend, bacon, thin, beg'], lines: ['my money is on a long vacation.', 'best friends never bring a bill.', 'i will pay you back, maybe.', 'my wallet has been on a diet.'] },
    end: [
      ['เป็ดเป็นฝ่ายให้ยืม', 'คุยไปคุยมาเป็ดสงสาร โอนให้เจ๊ห้าร้อย เจ๊ยังงงอยู่ว่าชนะได้ยังไง'],
      ['เจ๊ให้ยืมไปยี่สิบ', 'เป็ดบอกสิ้นเดือนคืน แต่ไม่ได้บอกว่าเดือนไหน และไม่ได้บอกว่าปีไหน'],
      ['เจ๊เซ็นค้ำประกันให้เป็ด', 'เป็ดซื้อสระว่ายน้ำ ตอนนี้เจ๊เป็นเจ้าของร่วมในส่วนที่เป็นหนี้'],
    ],
  },
  {
    scene: 'shower', title: 'ใกล้ถึงแล้ว (ยังไม่อาบน้ำ)', wall: '#83d8f0',
    keys: 'Digit1 Digit2 Digit3 Digit4 Digit5 Digit6 Digit7 Digit8 Digit9 Digit0 Minus Equal',
    intro: 'เพื่อนรออยู่ที่ร้านตั้งแต่บ่ายโมง เจ๊อยู่ในอ่าง ช่วยพิมพ์คำแก้ตัวให้ลื่นก่อนน้ำล้น',
    note: 'แถวบนสุดไกลที่สุด ยืดนิ้วไปแล้วรีบกลับแป้นเหย้า',
    th: { drill: ['คา ตา จา ขา ชา ภา ถา', 'คุ ตุ จุ ชุ ถึง ขึ้น ดึก จึง'], words: ['ถึง ครับ รถติด จริง ช้า', 'ตื่น ขอ คุย ภาพ ถุง ชุด'], lines: ['ใกล้ถึงแล้ว จริง ๆ นะ', 'รถติดมาก ติดตั้งแต่ในผ้าห่ม', 'ขอห้านาที นาทีละครึ่งวัน', 'เสียงน้ำที่ได้ยิน คือฝนตก'] },
    en: { drill: ['12 23 34 45 56 67 78 89 90', '1-2 3-4 5-6 7-8 9-0 10 25'], words: ['5 minutes, 2 blocks, 1 bus', '90 excuses, 7 lies, 24-hour'], lines: ['i am 5 minutes away, or 95.', 'i left at 10, spiritually.', 'be there in 3, 2, 1, 40.', 'that noise is rain, not a shower.'] },
    end: [
      ['เจ๊ไปถึงก่อนเพื่อน', 'เพราะเพื่อนก็โกหกเหมือนกัน เจ๊เลยได้นั่งรอ และได้โมโหอย่างชอบธรรม'],
      ['เพื่อนได้ยินเสียงฝักบัว', 'เจ๊บอกว่าขับผ่านน้ำตก เพื่อนถามว่าน้ำตกยี่ห้ออะไร'],
      ['เจ๊กดวิดีโอคอลพลาด', 'ทั้งกลุ่มเห็นเจ๊ใส่หมวกคลุมหงอน ภาพนี้กลายเป็นสติกเกอร์ไลน์ ขายดีด้วย'],
    ],
  },
  {
    scene: 'resign', title: 'จดหมายลาออกฉบับผู้ดี', wall: '#ff9cc2',
    keys: 'SHIFT',
    intro: 'เจ๊จะลาออก ภาษาต้องสวย แปลว่าต้องกด Shift พิมพ์ผิดหน้าหัวหน้าจะแดงขึ้นเรื่อย ๆ',
    note: 'กด Shift ด้วยก้อยมือตรงข้ามเสมอ มือเดียวกดสองปุ่มคือกายกรรม',
    th: { drill: ['กู ดู โก โด ก็ ด์ ศา ซา', 'ฉา ฮา ธา ณา ญา ษา ก๊ ก๋'], words: ['คุณ โต๊ะ เก็บ ศูนย์ ญาติ', 'ธุระ โทษ เดี๋ยว ฉัน เฮฮา'], lines: ['เรียนผู้จัดการที่เคารพตอนสิ้นเดือน', 'ฉันขอลาออก เพราะเก้าอี้ทำร้ายก้น', 'ขอโทษที่แกล้งเน็ตหลุดตอนประชุม', 'ขอบคุณสำหรับกาแฟฟรีที่ฉันซื้อเอง'] },
    en: { drill: ['aA sS dD fF jJ kK lL', 'Al Bo Cy Di Ed Flo Gus Hal'], words: ['Dear Boss, Sir, Madam, HR', 'Monday? Never! Friday? Yes!'], lines: ['Dear Boss, I quit. Kindly cry.', 'My Chair and I are not on speaking terms.', 'Who broke the Printer? Not me!', 'Thank you for the Free Coffee I bought.'] },
    end: [
      ['หัวหน้าซึ้งจนลาออกตาม', 'อ่านจบแล้วน้ำตาไหล เก็บของเดินออกไปก่อน เจ๊เลยต้องเป็นหัวหน้าแทน'],
      ['หัวหน้าขอแก้คำผิดก่อน', 'ส่งกลับมาแก้สี่รอบ ตอนนี้เจ๊ทำงานตำแหน่งใหม่ คือคนแก้จดหมายลาออกตัวเอง'],
      ['ระบบอ่านเป็นใบขอโอที', 'พิมพ์ผิดจนความหมายเปลี่ยน อนุมัติแล้วด้วย เจอกันเสาร์อาทิตย์ถึงปีหน้า'],
    ],
  },
  {
    scene: 'race', title: 'ศึกสุดท้าย ปะทะเฮียโต้ง', wall: '#5fc873', race: true,
    keys: '',
    intro: 'เฮียโต้งแชมป์จิกแป้นระดับอำเภอ ท้าเจ๊แข่ง เฮียใช้ปากเดียว คุณมีสิบนิ้ว ถ้าแพ้คือแพ้ให้จะงอยปาก',
    note: 'ความเร็วของเฮียปรับตามสถิติล่าสุดของคุณ ไม่มีใครชนะเพราะโชค',
    th: { drill: [], words: ['ไก่จิกไข่ ไข่กลิ้ง ไก่กลุ้ม'], lines: ['ใครขายไข่ไก่ ไก่ไข่ให้ใครขาย', 'ยายกินลำไย น้ำลายยายไหลย้อย', 'เป็ดตกบ่อ ห่านต่อว่า ไก่หัวเราะเสียงดัง', 'สิบนิ้วขยัน ชนะปากเดียวที่มั่นใจ', 'พิมพ์ถูกชีวิตดี พิมพ์ผิดชีวิตเปลี่ยน'] },
    en: { drill: [], words: ['Hen, Ten, Pen, Then, When?'], lines: ['The quick brown hen jumps over the lazy boss.', 'She sells fresh eggs by the elevator doors.', 'Ten fingers beat one beak, every single time.', 'Type it right and life is good.', 'Type it wrong and the goose finds you.'] },
    end: [
      ['เจ๊จิกแชมป์อำเภอ', 'เฮียโต้งขอสมัครเรียนพิมพ์สัมผัส แต่ติดที่เฮียไม่มีนิ้ว คุณรับยืมนิ้วเพิ่มไหม'],
      ['ชนะแบบต้องดูภาพช้า', 'กรรมการดูภาพช้าสิบเอ็ดรอบ สุดท้ายตัดสินจากหงอน หงอนเจ๊ยาวกว่าหนึ่งเซนติเมตร'],
      ['แพ้ให้จะงอยปาก', 'เฮียโต้งขึ้นรับรางวัลแล้วจิกถ้วยแตก รอบหน้าถ้วยจะเป็นพลาสติก มาแก้มือได้'],
    ],
  },
];

/* Extra material per episode, so replays differ. w = loose words, l = sentences.
   The first visit to an episode uses its own hand-ordered lines instead. */
const POOL = [
  {
    th: { w: 'วาด สวด หวาด สาด ด่า ว่า กา หาด กด สด หด หวด กวาด กาก ฟาด', l: ['ดาวหาว กาด่าดาว', 'กาฟาดกาว สาวหวาด', 'กาสวด สาวหาว ดาวด่า', 'สาวว่ากา กาว่าสาว', 'กาหวด สาวสาดกาว', 'สาวกวาดกาว กากวาดหาด', 'กาว่าสาวกาก สาวหาวว่าสวด'] },
    en: { w: 'as all add ads falls asks dads lads sad salads flask lass alas', l: ['all lads ask a lass', 'dad falls as a lad falls', 'a flask falls; alas', 'ask dad; ask all dads', 'sad lads add salad', 'a lass adds a salad; dad asks'] },
  },
  {
    th: { w: 'เดา เสา เก่า กว่า ดง ดวง หวง ด้วง ก้าว ส่ง กาง หาง เก้ง เหา เกา', l: ['เหาเก่งกว่าสาว', 'เก้งเหงา เหาเด้ง', 'สาวเกาเก่ง เหาหาเสา', 'เหาห้าง่วง เหาเก้าเด้ง', 'เหาว่าสาวเดาเก่ง', 'กาเหงาว่าง ด่าเหาเก่า', 'ด้วงหวงดง เหาหวงสาว'] },
    en: { w: 'had hag dash gala shall halls slash lash sag gas ash flags glass', l: ["dad's glass has a gash", 'a hag adds half a hash', 'all flags sag; a lad sags', 'a lass has had all gags', "a hag's salad had ash", 'half a glad lad; half sad'] },
  },
  {
    th: { w: 'ห่าน ว่าย ดำน้ำ ร้าย ยาก พา ย่า ไว ด้วย กี่ ไหน นี่ รีด กำไร', l: ['ยายไวกว่าพี่ พี่ไวกว่าหนี้', 'ร้านนี้หนี้พี่ ร้านไหนหนี้ยาย', 'ห่านร้าย ยายร้ายกว่า', 'พาย่าหนีด้วย ย่าไวกว่า', 'ร่ำรวยหนี้ ยากไร้กำไร', 'พี่ว่ายน้ำหนี ห่านว่ายไวกว่า', 'นายดำน้ำหา พี่ดำน้ำหนี'] },
    en: { w: 'goose geese queue pillow follow rude ride hide sell purse free', l: ['she rides a goose for free', 'our dog owes us four rolls', 'i peek; he is here', 'we hide our purse like pros', 'goose feed for sale; ask her', 'pride is free; food is rude', 'a queue of geese will follow us', 'hello sir; we sell pillows'] },
  },
  {
    th: { w: 'ระดับ ลั่น บ่น กรน สั่น ลับ รับ นับ ละเลย หลัง เลย ดับ วัด พระ กะลา ล้าง', l: ['ย่างเบา ๆ ยายหลับไว', 'ยายละเลยไก่ ไก่ละเลยบ้าน', 'กรนดังลั่น บ้านสั่นไหว', 'หลังบ้านลับ หน้าบ้านยายรับ', 'เสียดายบันได เสียงดังระดับวัด', 'ยายบ่นยาว ๆ ยันวันพระ', 'ยายกลับลำ เสียงกรนดับ'] },
    en: { w: 'step feet key loud yell pretty steady thirsty guilty dirty that', l: ['the third step is a traitor', 'quiet feet are happy feet', 'she hears the fridge too', 'why is the key so loud', 'do try to stop that yell', 'your sister told her already', 'the dog is also judgy', 'stay quiet; pretty please'] },
  },
  {
    th: { w: 'ไฟแดง ปลาเผา ทอด ลาบ ยำ ผง ใบ น้ำปลา อบ ผัก หอม แพง อ้วน แกงส้ม ไฟ', l: ['แกงไก่ใส่ปลา ปลางงมาก', 'ปลาเผาไหม้ แมวไม่เอา', 'ใส่น้ำปลาอีก ใส่แม่น้ำเลย', 'แม่ผัดไฟแดง ผมดับไฟแทน', 'ทอดปลาทั้งบ้าน บ้านเลยทอด', 'ลาบไม่เอาลาบ เอาใบแทน', 'ไม่ใส่ผงนะ ใส่แล้วผมหาย'] },
    en: { w: 'sizzle smoke rice crust lime mixer cozy exotic vapor zest curry extra', l: ['my exotic soup is mostly tap.', 'a salad came; it was just ice.', 'the chef says smoke is a spice.', 'crispy rice, crispier chef.', 'it sizzles, it smokes, it sues.', 'a very cozy pizza, size zero.', 'mix it, fix it, exit.'] },
  },
  {
    th: { w: 'สิบ มือ เสื้อ ดื้อ บิน กิน ลื่น ดิน ยิ้ม หิน เมื่อ ปิด ยืน ลิง ปีน', l: ['เพื่อนหิว เงินเราหาย', 'ยืมเสื้อไป เสื้อไม่มีวันมา', 'เพื่อนกินปลา เรากินลม', 'เงินบินไปแล้ว มือยังไม่ลืม', 'ลืมหนี้ ไม่ลืมเพื่อน ลืมหนี้อีก', 'เดือนนี้ดื้อ เงินไม่ยอมมา', 'เพื่อนแท้ไม่ยืม เพื่อนยืมไม่แท้', 'สิบบาทได้ไหมเพื่อน สิบล้านนะ'] },
    en: { w: 'bean blink borrow nothing bank brown number robin begin nobody ribbon banana', l: ['i lent him ten, he lent me nothing.', 'bring snacks, not problems.', 'my bank blinked, then blocked me.', 'a duck never forgets to forget.', 'borrow a pen, return a pencil.', 'beans again, until next monday.', 'new phone, who is this duck.', 'nobody knows when noon is.'] },
  },
  {
    th: { w: 'จอด รถ ขับ ตก หนัก ข้าง จ่าย ต้อง คน ขึ้น จุก คิด ตลาด ภาค ถาม ชอบ', l: ['ถึงแล้ว ถึงครึ่งทางแล้ว', 'รถจอดแล้ว แต่ยังไม่ได้ขับ', 'ตื่นนานแล้ว ตื่นเมื่อกี้', 'อีกนิดเดียว อีกสิบแยก', 'ฝนตกหนักมาก ในห้องน้ำ', 'มองหาที่จอดรถ ที่ข้างเตียง', 'ขึ้นรถแล้ว รถของเล่น', 'ไม่ต้องรอ กินก่อน จ่ายก่อนด้วย'] },
    en: { w: '10-ish 24-hour 365 7-day 48 90s 3-step 15 62 2-mile 1080 5-star', l: ['my eta is 20 minutes, give or take 40.', 'bus 37 came, i was on floor 8.', '1 shoe on, 1 shoe missing.', 'meet at 7, which means 8-ish.', 'woke up at 6, again at 9, again at 12.', '100 percent on my way, 0 percent dressed.', 'gate 4, seat 26, still in bed 1.'] },
  },
  {
    th: { w: 'เช็ก โชค ศักดิ์ เสร็จ ฉุกเฉิน ซื้อ โกรธ เห็น คู่ ผู้ใหญ่ ฮึด เฮ ก๊อก จ๋า ภาษา ณ', l: ['ดิฉันขอตัวไปเลี้ยงญาติผู้ใหญ่ที่เป็นแมว', 'งานด่วนที่สั่งไว้ อยู่ในใจเสมอ', 'เก้าอี้ตัวนี้รู้จักฉันดีกว่าหัวหน้า', 'โปรดอย่าโทรตาม เบอร์นี้เลิกใช้แล้ว', 'ฉันเรียนรู้มาก โดยเฉพาะวิธีหลบประชุม', 'ฝากดูแลต้นไม้ ซึ่งเป็นพลาสติก', 'ขอคืนบัตรพนักงาน แต่เก็บปากกาไว้', 'สุดท้ายนี้ ขอให้เครื่องปริ้นต์หายป่วย'] },
    en: { w: 'Boss Monday Steve Paris Quit! Why? Lunch Dear Never Office Help! Beach', l: ['Please forward my mail to the Beach.', 'I learned a lot. Mostly, how to hide.', 'Effective Monday, I am a Cat.', 'The Fax Machine knows what I did.', 'Do not call me. Call Steve!', 'My Last Day is Yesterday.', 'HR, it is not you. It is HR.', 'Keep the Plant. It is Plastic!'] },
  },
  {
    th: { w: 'ขยัน แชมป์ ถ้วย เร็ว ปาก นิ้ว แป้น ชนะ แข่ง เฮีย วิ่ง เส้นชัย', l: ['ไก่ขันตอนเช้า เจ๊ขันตอนเงินเดือนออก', 'เฮียโต้งจิกเร็ว แต่จิกผิดแป้น', 'ห่านห้าตัวเห่าหาเหาให้หายเหงา', 'นิ้วก้อยน้อยใจ ไม่มีใครเรียกใช้', 'วางนิ้วให้ถูก แล้วชีวิตจะถูกตาม', 'ไก่เก่งกว่าเก้ง เก้งเก่งกว่ากุ้ง'] },
    en: { w: 'Rooster Champion Finish Trophy Peck! Winner Egg Speed Wings Again?', l: ['Pack my box with five dozen hen eggs.', 'Big Rooster energy, small Rooster speed.', 'Fresh fried fish, five for fifteen.', 'Every expert was once a wrong key.', 'Eyes up, wrists down, no pecking!', 'The goose watched, and the goose judged.'] },
  },
];

const FINGER_NAMES = ['ก้อยซ้าย', 'นางซ้าย', 'กลางซ้าย', 'ชี้ซ้าย', 'หัวแม่มือ', 'ชี้ขวา', 'กลางขวา', 'นางขวา', 'ก้อยขวา'];
/* spoken by the hen; {f} = finger in charge of the missed key */
const SAY = {
  miss: ['{f} ออกมาเคลียร์เดี๋ยวนี้', 'ปุ่มนั้นอยู่คนละตำบลเลยลูก', 'เมื่อกี้ใช้นิ้วหรือใช้ศอก', '{f} แอบหลับใช่ไหม', 'เจ๊เอาปากจิกยังใกล้กว่านี้', 'ผิดด้วยความมั่นใจ เจ๊ชอบ', 'แป้นไม่ได้ย้าย นิ้วลูกย้าย', '{f} หักเงินเดือนครึ่งวัน', 'ใกล้แล้ว ใกล้แบบกรุงเทพกับเชียงใหม่'],
  streak: ['ลื่นมาก ทาน้ำมันมาเหรอ', 'นิ้วหรือสายฟ้า', 'เจ๊ขนลุก ซึ่งเจ๊มีขนเยอะ', 'อย่าเพิ่งดีใจ เดี๋ยวพิมพ์ผิด', 'ถ้าเจ๊มีนิ้ว เจ๊จะยกนิ้วให้'],
  idle: ['หลับไปแล้วเหรอ', 'ถ้ากำลังก้มหาปุ่ม เจ๊เห็นนะ', 'เงยหน้าขึ้น ปุ่มไม่หนีไปไหน', 'เจ๊รอได้ แต่ชีวิตเจ๊รอไม่ได้'],
  line: ['ผ่านไปหนึ่งบรรทัด ชีวิตเริ่มมีหวัง', 'ดี ต่อเลย อย่าเพิ่งจิบกาแฟ', 'แม่ภูมิใจ เจ๊ก็ด้วย', 'บรรทัดนี้เจ๊จะใส่กรอบ'],
};
const REVIEW = {
  top: ['พนักงานดีเด่น ได้ที่จอดรถส่วนตัว', 'ทำงานดีจนนิ้วอื่นไม่ชวนกินข้าว', 'ขยันผิดปกติ ตรวจสอบด่วน', 'เริ่มพูดเรื่องขอขึ้นเงินเดือน', 'มีแฟนคลับเป็นปุ่ม Enter'],
  mid: ['ทำงานได้ ถ้ามีคนยืนดู', 'มาสายนิดหน่อย อ้างว่ารถติด', 'พอใช้ แบบใช้แล้วก็พอ', 'ตั้งใจดี แต่ชอบแวะปุ่มข้าง ๆ', 'ผ่านโปรแบบคะแนนโหวต'],
  low: ['ส่งไปอบรมที่ต่างจังหวัด', 'มาทำงานแค่ในนาม', 'บอกว่าลาป่วย แต่เจอที่ทะเล', 'ยังหาโต๊ะทำงานตัวเองไม่เจอ', 'ญาติฝากเข้ามา'],
};
if (typeof module !== 'undefined') module.exports = { ROWS, CHARS, FINGER, EPISODES, POOL };
