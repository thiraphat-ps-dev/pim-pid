/* Season 2: six longer episodes for people who know every key. The best ending
   needs accuracy and at least the player's own recent pace. */
const SEASON2 = [
  {
    scene: 'live', title: 'ไลฟ์ขายไข่ คนดูสองคน', wall: '#ff8f7a',
    intro: 'เจ๊ลาออกมาเป็นแม่ค้าออนไลน์ เปิดไลฟ์ครั้งแรก คนดูสองคน คนหนึ่งคือห่าน พิมพ์คำขายให้ทัน ก่อนหัวใจจะหมดจอ',
    note: 'ประโยคยาวขึ้นแล้ว อ่านล่วงหน้าไปหนึ่งคำเสมอ นิ้วจะไม่ต้องรอตา',
    th: { words: ['สวัสดีค่ะลูกค้า กดหัวใจให้ด้วย'], lines: ['วันนี้เจ๊ไลฟ์สดขายไข่ แต่ที่สดกว่าไลฟ์คือไข่', 'ใครกดหัวใจครบร้อยดวง เจ๊แถมเปลือกไข่ให้ฟรี', 'ไข่เบอร์ศูนย์หมดแล้วค่ะ เหลือแต่เบอร์โทรของแม่ไก่', 'คนดูสองคน คือห่านกับยาย ส่วนยายเผลอกดเข้ามา', 'โอนแล้วส่งสลิปมาด้วยนะคะ ห่านอาสาตรวจให้'] },
    en: { words: ['Hello, hello, tap the heart!'], lines: ['Welcome to the show, where the eggs are fresher than the jokes.', 'Tap the heart a hundred times and the shell is free.', 'We have two viewers today, and one of them is the goose.', 'Please do not ask the eggs how they feel about this.'] },
    end: [['ไข่หมดในสามนาที', 'ลูกค้าถามหาไข่รุ่นใหม่ เจ๊บอกว่ารอพรุ่งนี้เช้า เพราะโรงงานคือเจ๊เอง'], ['ขายได้หนึ่งฟอง', 'ยายเป็นคนซื้อ แล้วขอลดอีกครึ่งฟอง'], ['ไลฟ์ค้างตอนเจ๊อ้าปาก', 'ภาพนั้นกลายเป็นสติกเกอร์ มีคนใช้แล้วสองล้านครั้ง เจ๊ไม่ได้สักบาท']],
  },
  {
    scene: 'ghost', title: 'ห้องข้าง ๆ เงียบเกินไป', wall: '#7f8cff',
    intro: 'เจ๊ย้ายมาอยู่คอนโดราคาถูกผิดปกติ เพื่อนบ้านไม่มีเท้า พิมพ์ผิดทีเขาจะลอยเข้ามาใกล้อีกหน่อย',
    note: 'อย่าหยุดกลางคำ จังหวะสม่ำเสมอสำคัญกว่าความเร็ว',
    th: { words: ['ใครเคาะประตู ไม่มีใครอยู่'], lines: ['ค่าเช่าถูกมาก เจ้าของบอกว่าเพื่อนบ้านเงียบ เงียบมาหลายปีแล้ว', 'ตีสามมีเสียงลากเก้าอี้ แต่ห้องข้างบนเป็นดาดฟ้า', 'ผีเคาะประตูขอรหัสไวไฟ เพราะที่วัดสัญญาณไม่ดี', 'เจ๊สวดมนต์ผิดบท ผีเลยช่วยแก้คำให้', 'ผีก็มีเรื่องที่กลัวเหมือนกัน คือค่าส่วนกลางขึ้นราคา'] },
    en: { words: ['Who is there? Nobody. Good.'], lines: ['The rent is low because the neighbour is quiet, and also dead.', 'At three in the morning a chair moved, so I asked it to pay rent.', 'The ghost knocked politely and wanted the wifi password.', 'I tried to pray, but the ghost corrected my grammar.'] },
    end: [['ผีช่วยหารค่าห้อง', 'เขาไม่กินข้าว ไม่ใช้น้ำ และจ่ายตรงเวลา เป็นรูมเมตที่ดีที่สุดในชีวิตเจ๊'], ['ต่างคนต่างอยู่', 'ตกลงกันว่ากลางวันเป็นของเจ๊ กลางคืนเป็นของเขา ส่วนตู้เย็นยังเจรจากันอยู่'], ['ผีย้ายหนีเจ๊', 'เขาบอกนิติบุคคลว่าห้องนี้มีเสียงพิมพ์ผิดทั้งคืน นอนไม่หลับ']],
  },
  {
    scene: 'gym', title: 'สมัครรายปี ไปครั้งเดียว', wall: '#ffd23f',
    intro: 'เจ๊สมัครฟิตเนสรายปี วันนี้จะได้ใช้คุ้มสักที พิมพ์ให้แม่นแล้วบาร์เบลจะขึ้น พิมพ์ผิดบาร์เบลจะเอียง',
    note: 'ข้อมือลอยไว้ อย่าพักบนขอบโต๊ะ นี่คือท่ายกน้ำหนักของนิ้ว',
    th: { words: ['ยกขึ้น วางลง พักก่อน กลับบ้าน'], lines: ['ไปครั้งแรกเพื่อถ่ายรูปบัตรสมาชิก ครั้งที่สองยังไม่มี', 'เทรนเนอร์ถามว่าอยากลดส่วนไหน เจ๊ตอบว่าลดราคา', 'ยกน้ำหนักไม่ขึ้น แต่น้ำหนักตัวขึ้นเองทุกวัน', 'วิ่งบนลู่สิบนาที ถึงที่เดิมพอดี ไม่คุ้มค่าเดินทาง', 'ออกกำลังเสร็จต้องเติมโปรตีน แต่อย่ามองไข่เจ๊แบบนั้น'] },
    en: { words: ['Up, down, rest, go home.'], lines: ['I paid for a full year and came once, to take a photo of the card.', 'The trainer asked what I wanted to lose, and I said the bill.', 'Ten minutes on the treadmill and I am still in the same place.', 'After a workout you need protein, so stop looking at my eggs.'] },
    end: [['เจ๊กล้ามขึ้นที่ปีก', 'ตอนนี้กอดใครก็กระดูกลั่น ยายบอกว่าให้เลิกกอดยาย'], ['ปวดไปสามวัน', 'กล้ามเนื้อที่ใช้มากที่สุดคือกล้ามเนื้อถอนหายใจ'], ['บาร์เบลกลิ้งลงบันได', 'กลิ้งผ่านร้านกาแฟ ผ่านตลาด แล้วไปหยุดหน้าบ้านห่าน ห่านคิดค่ารับฝาก']],
  },
  {
    scene: 'flight', title: 'ไก่ขึ้นเครื่องบิน', wall: '#6cc8f7',
    intro: 'เจ๊เป็นนก แต่บินไม่ได้ เลยต้องซื้อตั๋ว ได้ที่นั่งราคาประหยัด คือบนหลังคา พิมพ์ผิดทีเครื่องจะตกหลุมอากาศ',
    note: 'เจอคำยาวให้แบ่งเป็นพยางค์ในใจ แล้วพิมพ์ทีละก้อน',
    th: { words: ['รัดเข็มขัด ปิดหน้าต่าง หุบปีก'], lines: ['ประกาศ ไก่ที่บินไม่ได้ กรุณาขึ้นเครื่องทางประตูหน้า', 'เจ้าหน้าที่ถามว่ามีของเหลวไหม เจ๊ตอบว่ามีน้ำตา', 'กระเป๋าน้ำหนักเกินสามกิโล เพราะแอบใส่ยายมาด้วย', 'ที่นั่งนี้เห็นปีกเครื่องชัดมาก ใหญ่กว่าปีกเจ๊อีก', 'กัปตันบอกว่าเรากำลังตกหลุมอากาศ เจ๊ขอลงไปเดินเอง'] },
    en: { words: ['Seat belts on, wings folded.'], lines: ['Birds that cannot fly, please board through the front door.', 'They asked if I had any liquids, and I said only tears.', 'My bag is three kilos over because my granny is in it.', 'The wing outside is bigger than mine, and I feel judged.'] },
    end: [['ลงจอดนุ่มจนไข่ไม่แตก', 'ผู้โดยสารปรบมือให้กัปตัน กัปตันปรบมือให้เจ๊ เจ๊ปรบปีกแล้วเกือบบินได้'], ['ถึงที่หมาย กระเป๋าไปอีกประเทศ', 'ยายส่งโปสการ์ดมาบอกว่าอากาศดี อาหารอร่อย ยังไม่กลับ'], ['เครื่องวนกลับมาที่เดิม', 'นั่งไปหกชั่วโมง ได้ถึงสนามบินเดิม แต่ได้สะสมไมล์นะ']],
  },
  {
    scene: 'date', title: 'เฮียโต้งนัดกินข้าว', wall: '#ff9cc2',
    intro: 'เฮียโต้งแพ้เจ๊ในสนามแข่ง เลยขอแก้มือที่ร้านอาหาร พิมพ์ชวนคุยให้ลื่น พิมพ์ผิดทีบิลจะยาวขึ้น',
    note: 'พิมพ์ผิดแล้วอย่ารีบไถ่โทษ หายใจหนึ่งที แล้วค่อยกดตัวที่ถูก',
    th: { words: ['สั่งอะไรดี อะไรก็ได้ ไม่เอาอันนั้น'], lines: ['เฮียบอกว่าร้านนี้หรู เพราะมีทิชชูเป็นกล่อง', 'เจ๊แต่งหงอนสองชั่วโมง เฮียมาสายสามชั่วโมง ถือว่าเสมอกัน', 'เฮียถามว่าชอบกินอะไร เจ๊ตอบว่าอะไรก็ได้ แล้วไม่ได้สักอย่าง', 'บิลยาวกว่าบทสนทนา เฮียลืมกระเป๋าเงิน เจ๊เลยลืมเฮีย', 'ตกลงกันว่าหารครึ่ง เฮียขอจ่ายครึ่งหลัง ภายในปีหน้า'] },
    en: { words: ['Anything is fine. Not that.'], lines: ['He says this place is fancy because the napkins have a box.', 'I spent two hours on my comb and he was three hours late.', 'He asked what I like to eat, and I said anything but that.', 'The bill was longer than the talk, so I forgot his name.'] },
    end: [['เฮียล้างจานแทนค่าข้าว', 'ล้างสะอาดจนร้านรับเข้าทำงาน เจ๊ได้กินฟรีทุกวันพุธ'], ['ได้เป็นเพื่อนกัน', 'เพื่อนที่ยังค้างค่าข้าวอยู่สองร้อยบาท'], ['บิลยาวถึงหน้าร้าน', 'พนักงานเอาบิลไปปูเป็นพรมแดง คืนนั้นลูกค้านึกว่ามีงานประกาศรางวัล']],
  },
  {
    scene: 'space', title: 'ไข่ใบแรกบนดวงจันทร์', wall: '#a68bff',
    intro: 'องค์การอวกาศรับสมัครไก่ เจ๊ไปเพราะได้ยินว่าบนดวงจันทร์ไม่มีห่าน พิมพ์ผิดทีจะมีอะไรบางอย่างลอยลงมา',
    note: 'ตอนสุดท้ายแล้ว ใช้ทุกอย่างที่ฝึกมา แล้วเชื่อใจนิ้ว',
    th: { words: ['สาม สอง หนึ่ง ขอเข้าห้องน้ำก่อน'], lines: ['เจ๊สมัครเพราะได้ยินว่าบนนั้นไม่มีห่าน และไม่มีหนี้', 'ไข่ใบแรกบนดวงจันทร์ลอยอยู่สามวัน ยังไม่ตกถึงพื้น', 'ศูนย์ควบคุมถามว่าเห็นอะไรบ้าง เจ๊ตอบว่าเห็นบ้านยาย ไฟยังเปิดอยู่', 'ก้าวเล็ก ๆ ของไก่ตัวหนึ่ง คือก้าวใหญ่ของคนที่พิมพ์ให้', 'มีจานบินลงจอดข้าง ๆ ประตูเปิดออก แล้วห่านก็เดินลงมา'] },
    en: { words: ['Three, two, one, wait for me!'], lines: ['I signed up because the moon has no geese and no debt.', 'The first egg on the moon has been floating for three days.', 'They asked what I could see, and I said my granny left the light on.', 'One small step for a hen, one giant leap for the one who types.', 'Then a saucer landed, the door opened, and out came the goose.'] },
    end: [['ห่านยกหนี้ให้', 'เขาบอกว่าบินมาไกลขนาดนี้เพื่อบอกว่าเจ๊จ่ายครบตั้งแต่ปีที่แล้ว แค่ไม่เคยรับโทรศัพท์'], ['ได้ปลูกบ้านบนดวงจันทร์', 'ห่านเป็นคนปล่อยกู้ ผ่อนสามร้อยปี ดอกเบี้ยลอยตัวจริง ๆ'], ['ห่านมาพร้อมเครื่องคิดเลข', 'ค่าทวงหนี้นอกโลกคิดเป็นกิโล เจ๊กำลังนับว่ากี่กิโล']],
  },
];

/* ---------- scenes ---------- */
RIG['ผ'] = { eye: [0.8, 0.17], beak: [0.98, 0.27], top: [0.8, 0.01], face: 1 };
const HEART = 'M0 8C-30-14-14-34 0-18 14-34 30-14 0 8Z';
const hearts = (x, y) => `<g class="hearts">${[0, 1, 2, 3, 4, 5].map((i) => `<g style="animation-delay:-${i * 0.45}s"><path d="${HEART}" transform="translate(${x + ((i * 53) % 110)} ${y})" fill="${RED}"/></g>`).join('')}</g>`;
const egg = (x, y, s = 1, f = PAPER) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0C-26 0-26-28-17-46-9-60 9-60 17-46 26-28 26 0 0 0Z" fill="${f}"/>`;
Object.assign(SCENES, {
  live: () => `${skyline([[tr('ข', 'S'), -170, 200], [tr('า', 'A'), 20, 200], [tr('ย', 'L'), 420, 200], [tr('ไ', 'E'), 880, 200]])}
    <path d="M176 230L120 300M176 230V300M176 230L232 300" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>${rect(86, 14, 180, 226, INK, 18)}${rect(98, 34, 156, 186, PAPER, 4)}
    ${rect(110, 46, 62, 28, RED, 4)}${words(tr('สด', 'LIVE'), 141, 67, 20, PAPER)}<g class="up">${words(tr('คนดูแสนคน', '100k here'), 176, 112, 23)}</g><g class="down">${words(tr('คนดู ๒ คน', '2 viewers'), 176, 112, 23, RED)}</g>${words(tr('ห่าน: ลดได้ไหม', 'goose: discount?'), 176, 156, 16)}${words(tr('ยาย: กดออกยังไง', 'granny: exit?'), 176, 186, 16)}
    ${hearts(310, 210)}${hen({ x: 480, y: 290, h: 174, leg: 0.26, mood: 'sell' })}
    ${rect(700, 214, 210, 18, INK, 4)}${rect(720, 230, 14, 40, INK)}${rect(876, 230, 14, 40, INK)}${[736, 782, 828, 874].map((x) => egg(x, 214, 0.8)).join('')}${[759, 805, 851].map((x) => egg(x, 176, 0.8)).join('')}`,

  ghost: () => `${[0, 1, 2].map((i) => `${rect(400 + i * 190, 40, 124, 216, T, 4)}${words(tr(['๔๐๓', '๔๐๔', '๔๐๕'][i], ['403', '404', '405'][i]), 462 + i * 190, 84, 26, 'var(--wall)')}<circle cx="${506 + i * 190}" cy="160" r="7" fill="var(--wall)"/>`).join('')}
    <path d="M300-60V28" stroke="${INK}" stroke-width="7"/><g class="lamp"><path d="M262 60Q300-2 338 60Z" fill="${INK}"/><path d="M270 60H330L400 256H200Z" fill="${YOLK}" opacity=".32"/><circle cx="300" cy="62" r="13" fill="${YOLK}"/></g>
    <g class="ghosty"><g class="hover">${actor(tr('ผ', 'B'), { x: 60, y: 244, h: 176, fill: PAPER, leg: 0, beak: 'none', eyeR: 27, wing: false, mood: 'ghost' })}</g></g>
    ${bubble(20, 6, 188, tr('ขอรหัสไวไฟ', 'wifi please?'), 23)}
    ${hen({ x: 610, y: 292, h: 164, leg: 0.24, mood: 'scared' })}`,

  gym: () => `${skyline([[tr('ฟ', 'G'), -160, 200], [tr('ิ', ''), 0, 0], [tr('ต', 'Y'), 60, 200], [tr('ก', 'M'), 780, 200]].filter((x) => x[0] && x[2]))}
    ${actor(C.boss(), { x: 130, y: 290, h: 150, fill: PAPER, hat: 'cap', leg: 0.24, brow: 'mad', beak: YOLK, mood: 'coach', hold: 'finger' })}${bubble(214, 10, 156, tr('อีกที!', 'one more!'), 24)}
    ${hen({ x: 520, y: 300, h: 158, leg: 0.24, mood: 'lift' })}
    <g class="lift">${rect(404, 62, 400, 12, INK, 6)}${rect(432, 20, 26, 96, RED, 6)}${rect(406, 32, 22, 72, RED, 6)}${rect(752, 20, 26, 96, RED, 6)}${rect(782, 32, 22, 72, RED, 6)}</g>
    ${rect(850, 170, 12, 90, INK)}${rect(836, 160, 40, 16, INK, 4)}${words(tr('น้ำ', 'H2O'), 856, 146, 20)}`,

  flight: () => `<g class="scroll">${[-1, 0, 1, 2].map((i) => `<g transform="translate(${i * 640} 0)">${skyline([[tr('ฟ', 'S'), 0, 90], [tr('า', 'K'), 210, 60], [tr('ล', 'Y'), 380, 110], [tr('ม', 'O'), 540, 70]], 200 + 0)}</g>`).join('')}</g>
    <g class="plane"><g class="steam">${words(tr('ปุ๊', 'puff'), 850, 120, 30, PAPER)}${words(tr('แค่ก', 'cough'), 900, 170, 26, PAPER)}</g>
    <path d="M740 110L820 30H862L840 130Z" fill="${RED}"/><path d="M190 158Q196 108 280 104H800Q850 106 850 140 846 196 760 200H280Q200 200 190 158Z" fill="${PAPER}"/><path d="M206 138Q220 116 262 114V142Z" fill="${INK}"/>
    ${[330, 400, 470, 610, 680].map((x) => rect(x, 124, 36, 34, INK, 10)).join('')}<path d="M430 178H620L540 262H476Z" fill="${RED}"/>${words(tr('ไก่แอร์', 'HEN AIR'), 730, 186, 22)}
    ${hen({ x: 470, y: 106, h: 104, leg: 0.14, mood: 'windy' })}</g>`,

  date: () => `${skyline([[tr('ร', 'L'), -140, 200], [tr('ั', ''), 0, 0], [tr('ก', 'O'), 60, 200], [tr('น', 'V'), 420, 180], [tr('ะ', 'E'), 860, 200]].filter((x) => x[0] && x[2]))}
    ${actor(C.rival(), { x: 130, y: 288, h: 156, fill: RED, hat: 'comb', tail: RED, legs: YOLK, beak: YOLK, leg: 0.22, mood: 'flirt' })}
    <g class="bill"><path d="M430 200V12l12 10 12-10 12 10 12-10 12 10 12-10 12 10V200Z" fill="${PAPER}"/>${[40, 66, 92, 118, 144, 170].map((y, i) => rect(444, y, i % 2 ? 40 : 58, 8, i === 5 ? RED : '#cfc7b2', 2)).join('')}</g>
    ${rect(330, 200, 270, 16, INK, 5)}${rect(456, 214, 18, 50, INK)}${rect(362, 160, 14, 40, RED, 2)}<path class="flame" d="M369 156C355 142 367 134 369 120 381 134 383 144 369 156Z" fill="${YOLK}"/><ellipse cx="562" cy="196" rx="30" ry="7" fill="${PAPER}"/>
    ${hearts(520, 90)}${hen({ x: 660, y: 290, h: 164, leg: 0.26, mood: 'bored' })}`,

  space: () => `${[[60, 40, 26], [300, 24, 20], [560, 60, 24], [900, 40, 28], [-120, 90, 30], [1060, 100, 24], [420, 110, 16]].map(([x, y, h]) => L(tr('ด', 'S'), x, y + h, h, T)).join('')}
    <circle cx="120" cy="86" r="54" fill="#2f7fd6"/><path d="M84 60q30-22 48 2 20 14-6 26-10 22-30 4-22-10-12-32ZM140 112q24-14 26 4-12 16-26-4Z" fill="#6fd0a0"/>
    <ellipse cx="480" cy="330" rx="3200" ry="84" fill="${PAPER}"/><g fill="#d9d2be"><ellipse cx="250" cy="286" rx="46" ry="10"/><ellipse cx="560" cy="306" rx="60" ry="9"/><ellipse cx="900" cy="280" rx="38" ry="8"/></g>
    <path d="M800 250V120Q804 60 842 34 880 60 884 120V250Z" fill="${RED}"/><path d="M800 190L766 262H800ZM884 190L918 262H884Z" fill="${INK}"/><circle cx="842" cy="124" r="20" fill="${YOLK}" stroke="${INK}" stroke-width="7"/>
    ${rect(384, 128, 8, 134, INK, 3)}<path d="M392 130H480V186H392Z" fill="${INK}"/>${egg(436, 180, 0.72, YOLK)}
    <g class="ufo">${actor(C.goose(), { x: 236, y: 66, h: 74, fill: PAPER, leg: 0, hat: 'bowler', brow: 'mad', mood: 'driver', hold: 'bill' })}<ellipse cx="262" cy="76" rx="104" ry="24" fill="${INK}"/>${[190, 238, 286, 334].map((x) => `<circle cx="${x}" cy="78" r="7" fill="${YOLK}"/>`).join('')}</g>
    ${hen({ x: 590, y: 296, h: 150, leg: 0.26, mood: 'moon', extra: ([x, y], u) => `<circle cx="${x + 14 * u}" cy="${y + 6 * u}" r="${92 * u}" fill="${PAPER}" opacity=".32"/>` })}`,

  argue: () => `${skyline([[tr('บ', 'H'), -160, 200], [tr('า', 'O'), 40, 200], [tr('น', 'M'), 420, 200], [tr('ย', 'E'), 900, 200]])}
    ${hen({ x: 130, y: 292, h: 150, leg: 0.28, mood: 'cheeky' })}
    ${rect(560, 236, 330, 22, RED, 8)}<g class="shout">${actor(C.granny(), { x: 640, y: 288, h: 196, fill: PAPER, hat: 'bun', specs: true, brow: 'mad', leg: 0.16, mood: 'scold', hold: 'finger' })}</g><g class="steam">${words(tr('ฮึ่ม', 'HMPH'), 880, 84, 38, RED)}</g>`,
});
if (typeof module !== 'undefined') module.exports = { SEASON2 };
