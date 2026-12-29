/* Season 1, second half: episodes 10-18. Every key is known by now, so each one
   trains a single skill: common words, row jumps, little fingers, one hand at a
   time, clusters, tones, numbers, Shift, and finally a board with no labels.
   Scenes are at the bottom. Run `node check-content.mjs` after editing. */
const MORE = [
  {
    scene: 'family', title: 'กลุ่มครอบครัว 99+', wall: '#8fd6b0', skill: { th: 'คำที่ใช้บ่อย', en: 'คำที่ใช้บ่อย' },
    intro: 'ป้าส่งดอกไม้สวัสดีวันจันทร์มาตั้งแต่ตีห้า ทั้งกลุ่มรอเจ๊ตอบอยู่ พิมพ์ผิดทีรูปดอกไม้จะมาเพิ่มอีกหนึ่งรูป',
    note: 'คำพวกนี้โผล่ในทุกประโยค ให้มือจำเป็นคำ ไม่ต้องสะกดทีละตัว',
    th: { drill: ['ที่ และ ของ ไม่ มา ไป ให้ ว่า', 'เป็น ก็ ได้ จะ กับ นี้ แล้ว มี'], words: ['กินข้าวหรือยัง ถึงบ้านแล้ว', 'ยังไม่ได้กิน เดี๋ยวก็ไปแล้ว'], lines: ['ป้าส่งรูปดอกไม้มาอีกแล้ว วันนี้เป็นดอกที่สิบ', 'ใครอ่านแล้วไม่ตอบ ป้าเห็นหมดนะ', 'ลุงพิมพ์มาว่า ก แล้วก็หายไปเลย', 'แม่ถามว่ากินข้าวหรือยัง ทั้งที่นั่งอยู่ข้างกัน', 'ออกจากกลุ่มไม่ได้ ป้าจะดึงกลับเข้ามาใหม่'] },
    en: { drill: ['the and you for are but not all', 'with this that have from they what'], words: ['did you eat yet, are you home', 'who is this and what is that'], lines: ['Did you eat yet? I can see you from here.', 'That is the tenth flower you have sent today.', 'Who added the goose, and why is he typing?', 'You can leave the group, but she will find you.'] },
    end: [['ได้เป็นแอดมินกลุ่ม', 'เจ๊ตอบครบทุกคนในสามนาที ป้ามอบตำแหน่งให้ หน้าที่แรกคือส่งดอกไม้พรุ่งนี้ตีห้า'], ['ตอบช้าไปนิด', 'ป้าโทรหาทุกคนในซอยว่าเจ๊หาย ตำรวจมาแล้ว กินข้าวหรือยังก็ไม่รู้'], ['เจ๊กดส่งรูปผิด', 'รูปสลิปทวงหนี้ขึ้นกลางกลุ่ม ป้าตอบด้วยสติกเกอร์สาธุ']],
  },
  {
    scene: 'bus', title: 'รถเมล์ไม่จอดป้าย', wall: '#ffd23f', skill: { th: 'กระโดดแถวบนล่าง', en: 'กระโดดแถวบนล่าง' },
    intro: 'รถเมล์สายนี้มีกฎข้อเดียวคือไม่จอด เจ๊ต้องกระโดดขึ้นเอง พิมพ์ผิดทีรถจะเร่งหนีอีกหน่อย',
    note: 'นิ้วกระโดดจากแถวบนไปแถวล่างได้เลย ไม่ต้องแวะแป้นเหย้าระหว่างคำ',
    th: { drill: ['พิ พแ รม นท ยใ ไป ะผ ีท', 'แพะ ไผ่ พิมพ์ ริม นิ่ม ทีม แพ้'], words: ['ทะเล ในปี ยิ้มริม แม่พิมพ์', 'ไปไหนมา แอบมอง ผีพนัน'], lines: ['รถเมล์มาแล้ว และไปแล้ว ในเวลาเดียวกัน', 'พี่คนขับยิ้มให้ แปลว่าไม่จอด', 'รอนานจนป้ายรถเมล์ย้ายไปก่อน', 'กระเป๋าถามว่าไปไหน เจ๊ตอบว่าไปไม่ทัน', 'มีที่นั่งเหลือที่เดียว คือตักของห่าน'] },
    en: { drill: ['my by ice nut exit zero mine tiny', 'even once verb cute rent bump next'], words: ['next minute, extra coin, move on', 'every number, never in time'], lines: ['The next bus is coming, and so is my birthday.', 'Every number is on the sign except mine.', 'The driver winks once and never brakes.', 'There is one empty seat, next to the goose.'] },
    end: [['กระโดดขึ้นทันสวย ๆ', 'คนทั้งคันปรบมือ แล้วเจ๊ก็รู้ว่าขึ้นผิดสาย'], ['เกาะประตูไปสามป้าย', 'ลมแรงมาก หงอนเจ๊จัดทรงใหม่ให้ฟรี'], ['วิ่งถึงก่อนรถ', 'ตกรถแล้ววิ่งตามจนถึงที่ทำงานก่อน รถมาถึงทีหลังและขอโทษ']],
  },
  {
    scene: 'strike', title: 'นิ้วก้อยประท้วง', wall: '#ff9d6b', skill: { th: 'นิ้วก้อย', en: 'นิ้วก้อย' },
    intro: 'สหภาพนิ้วก้อยบอกว่างานหนัก เงินน้อย ตัวเล็กสุดแต่ต้องเอื้อมไกลสุด พิมพ์ผิดทีผู้ชุมนุมจะชูป้ายสูงขึ้น',
    note: 'ขยับทั้งแขนไปช่วยก้อยได้นิดหน่อย แต่อย่าให้นิ้วอื่นแย่งงาน',
    th: { drill: ['ฟว ผง ๆล ฝบ ฟง ผว ฟล ผย', 'ยวบ วางขวด ลงขาย ชวนฟัง ฝนฟ้า'], words: ['ผลของฝน ยางลบ ล้างผัก', 'ชวนยายฟัง บวบย่าง ผ่านวง'], lines: ['ก้อยยกของหนัก แต่นิ้วชี้ได้หน้าทุกงาน', 'เราขอวันหยุดบ่อย ๆ และขอถุงมือสวย ๆ', 'ผลงานของก้อยคือยืนชี้ฟ้าตอนจิบชา', 'ฝ่ายบริหารเสนอยาหม่องหนึ่งขวด', 'ก้อยเกี่ยวก้อย สัญญาว่าจะไม่บ่นจนถึงบ่าย'] },
    en: { drill: ["qa za aq p; ;p p' a; qp zp", 'pizza quiz plaza papa lazy zap'], words: ["puzzle, jazz; papa's pizza", "a quick nap; Zack's plan"], lines: ["The pinky's job: all of the reach, none of the praise.", 'We want pizza, paid naps and a happy apology.', "Papa's lazy panda has a quiz at half past 10.", 'A pinky promise is a legal paper; please sign.'] },
    end: [['เซ็นข้อตกลงสำเร็จ', 'ก้อยได้เงินเพิ่มและได้แหวนหนึ่งวง นิ้วนางไม่พูดด้วยแล้ว'], ['ได้ยาหม่องสองขวด', 'ผู้ชุมนุมสลายตัว ทั้งถนนเย็นซ่า'], ['นิ้วโป้งเข้าร่วมด้วย', 'ตอนนี้ไม่มีใครกดเว้นวรรคทั้งประเทศอ่านหนังสือกันเหนื่อยมาก']],
  },
  {
    scene: 'boba', title: 'อีกมือถือชานม', wall: '#e9b98a', skill: { th: 'ทีละมือ', en: 'ทีละมือ' }, hands: true,
    intro: 'งานด่วนเข้ามาตอนเจ๊เพิ่งได้ชานม วางก็ไม่ได้ โต๊ะไม่มี เลยต้องพิมพ์ทีละมือ พิมพ์ผิดทีแก้วจะเอียง',
    note: 'บรรทัดแรก ๆ ใช้มือเดียวล้วน อีกมืออยู่บนแป้นเหย้าเฉย ๆ ห้ามมาช่วย',
    th: { drill: ['แกะ แพะ ไฟ ไห ดำ กะ เปะ ผิด', 'นาน ยาย มานี่ ร้าน ขาว ชาม ลืม'], words: ['แพะดำ แกะผอ ไปเถอะ ไฟเกะกะ', 'วันนี้ยายมา ลืมชานม บ่นนาน'], lines: ['มือซ้ายพิมพ์งาน มือขวาถือชา ปากดูดไข่มุก', 'ไข่มุกติดหลอด งานติดหัวหน้า ชีวิตติดขัด', 'หวานน้อยแปลว่าน้ำตาลสี่ช้อน', 'แก้วนี้แปดสิบบาท ห้ามหกแม้แต่หยดเดียว', 'ชานมหมดแล้ว แต่งานเพิ่งเริ่ม'] },
    en: { drill: ['were we as fast as a red car', 'you look in my pool; hop on'], words: ['a sweet dessert extra waste', 'only in july, oh my, no milk'], lines: ['I saved my drink and dropped the whole meeting.', 'My left hand works while my right hand sips.', 'Less sugar means only four spoons.', 'The cup is empty, and the work is not.'] },
    end: [['ไม่หกสักหยด', 'งานเสร็จพร้อมไข่มุกเม็ดสุดท้าย หัวหน้าถามว่าทำไมรายงานเหนียว'], ['หกนิดเดียว', 'ลงบนปุ่มเว้นวรรค ตอนนี้กดทีหวานที'], ['แป้นได้กินแทนเจ๊', 'หวานน้อย ไม่ใส่น้ำแข็ง แป้นนอนไม่หลับทั้งคืน']],
  },
  {
    scene: 'fish', title: 'แม่ค้าปลา รอลอไม่ชัด', wall: '#7cc8ea', skill: { th: 'คำควบกล้ำ', en: 'ท้ายคำที่ซ้ำบ่อย' },
    intro: 'เจ๊มาช่วยขายปลา แต่ลูกค้าฟังไม่รู้เรื่องเพราะเจ๊พูด ร ล ไม่ชัด เลยต้องเขียนป้ายแทน พิมพ์ผิดทีปลาจะดิ้นแรงขึ้น',
    note: 'กลุ่มตัวที่มาคู่กันบ่อย ให้กดต่อเนื่องเป็นลูกเดียว เหมือนดีดนิ้ว',
    th: { drill: ['กร กล กว คร คล คว ปร ปล พร พล ตร', 'กลับ กว่า ครับ ใคร ปลา ตรง พระ เปล่า'], words: ['ปลากราย ปลาครีบ ปลาเปล่า ๆ', 'กล้วยกลม ครัวไกล ใครตรวจ'], lines: ['ปลาสดครับ สดกว่าคนขาย', 'ใครใคร่ค้าปลาค้า ใครใคร่นอนก็กลับไปนอน', 'ปลาตัวนี้ตาใสกว่าเจ๊ตอนเช้าวันจันทร์', 'กลิ่นคาวติดปีก กลับบ้านแมวเดินตามเป็นพรวน', 'ตาชั่งตรงครับ คนชั่งเอียงเอง'] },
    en: { drill: ['ing ing tion tion ed ed ly ly', 'going station wanted really thing'], words: ['selling, asking, looking, going', 'quickly, nearly, question, action'], lines: ['Selling fish is mostly shouting and smelling.', 'He wanted a discount and a conversation.', 'The cats are following me home, singing loudly.', 'Honestly, the fish looked better this morning.'] },
    end: [['ขายหมดตั้งแต่แปดโมง', 'ลูกค้าขอถ่ายรูปกับป้าย ปลาตัวสุดท้ายขอเซ็นชื่อ'], ['ขายได้ครึ่งแผง', 'อีกครึ่งแมวรับไปขายต่อ แบ่งกำไรกันคนละก้าง'], ['ปลาดิ้นกลับทะเล', 'ตลาดอยู่ห่างทะเลสองร้อยกิโล ปลาบอกว่าไหว']],
  },
  {
    scene: 'karaoke', title: 'คาราโอเกะซอยสาม', wall: '#d59bff', skill: { th: 'วรรณยุกต์', en: 'คำหน้าคล้ายกัน' },
    intro: 'เจ๊จองห้องสามชั่วโมง ร้องไปแล้วสี่ เพลงเดียว พิมพ์ผิดทีเสียงจะเพี้ยนขึ้นอีกครึ่งคีย์ แก้วเริ่มร้าวแล้ว',
    note: { th: 'ไม้เอกกับไม้โทเป็นของนิ้วชี้ขวา ไม้ตรีกับจัตวาต้องกด Shift ผิดตัวเดียวความหมายไปคนละทาง', en: 'คำหน้าตาคล้ายกัน มือชอบไปตามความเคยชิน อ่านให้จบคำก่อนกด' },
    th: { drill: ['ปา ป่า ป้า ป๊า ป๋า ขา ข่า ข้า', 'ไม่ ไม้ ไหม้ ใหม่ ไหม ใกล้ ไกล'], words: ['เสื้อ เสื่อ เสือ ข้าว ข่าว ขาว', 'โต๊ะจีน ก๋วยเตี๋ยว เดี๋ยวก่อน'], lines: ['ป้าพาป๋าเข้าป่า ป๊าบอกว่าเดี๋ยวไปด้วย', 'เสือนอนบนเสื่อ ใส่เสื้อตัวใหม่', 'ไม้ใหม่ไม่ไหม้ใช่ไหม ถามไฟดูก่อน', 'ข่าวบอกว่าข้าวขาวขึ้นราคาอีกแล้ว', 'ร้องเพี้ยนไม่ผิด ผิดที่ขอร้องอีกเพลง'] },
    en: { drill: ['loose lose quite quiet than then', 'their there three tree form from'], words: ['desert dessert, chose choose', 'though through thought tough'], lines: ['They are over there with their three trees.', 'I would rather lose the song than sing it quietly.', 'Though it was tough, I thought it through.', 'He chose a quiet desert, then a loud dessert.'] },
    end: [['ได้หนึ่งร้อยคะแนนเต็ม', 'เครื่องให้คะแนนเพราะอยากให้เจ๊พอใจแล้วกลับบ้าน'], ['ได้หกสิบเอ็ด', 'หนึ่งคะแนนมาจากช่วงดนตรีที่เจ๊ไม่ได้ร้อง'], ['แก้วแตกทั้งร้าน', 'ห้องข้าง ๆ ตบมือ เพราะนึกว่าจบแล้ว เจ๊กดเล่นซ้ำ']],
  },
  {
    scene: 'meter', title: 'บิลค่าไฟหน้าร้อน', wall: '#ff8a5c', skill: { th: 'ตัวเลขไทย', en: 'ตัวเลขกับเครื่องหมาย' },
    intro: 'เปิดพัดลมตัวเดียว แต่บิลมาเหมือนเปิดโรงหนัง เจ๊ต้องพิมพ์ใบร้องเรียนพร้อมหลักฐานตัวเลข พิมพ์ผิดทีมิเตอร์จะหมุนเร็วขึ้น',
    note: { th: 'แป้นไทยไม่มีเลขอารบิก มีแต่เลขไทย กด Shift ค้างแล้วจิกแถวบนสุด', en: 'มือออกจากแป้นเหย้าไปเอาตัวเลขแล้วกลับทันที อย่าจอดแช่แถวบน' },
    th: { drill: ['๑๒ ๒๓ ๓๔ ๔๕ ๕๖ ๖๗ ๗๘ ๘๙ ๙๐', '๑๐ บาท ๒๕ วัน ๓๖๕ คืน ๔/๗'], words: ['๑๒๐ หน่วย ๔๘๙ บาท ๙ วัน', 'ห้อง ๕๐๗ ชั้น ๕ โทร ๑๑๓๐'], lines: ['พัดลม ๑ ตัว ค่าไฟ ๓,๘๙๐ บาท', 'เปิดแอร์ ๒๗ องศา ๑๐ นาที แล้วปิดเลยค่ะ', 'เดือนที่แล้ว ๔๕๐ เดือนนี้ ๔,๕๐๐ ใครแอบเติมเลขศูนย์', 'มิเตอร์หมุน ๖๐ รอบต่อนาที เร็วกว่าเจ๊วิ่ง', 'ขอผ่อน ๑๒ งวด งวดละ ๓๒๔ บาท ๑๗ สตางค์'] },
    en: { drill: ['10 29 38 47 56 100 365 24/7', '$5 10% #3 (4) 6 + 7 = 13 8-9'], words: ['120 units, $48.90, 9 days', 'Room 507, floor 5, 24/7'], lines: ['1 fan, 30 days, and a bill for $3,890.', 'I ran the AC for 10 minutes at 27 degrees.', 'Last month: $45. This month: $450. Who added the 0?', 'Can I pay 12 times $32.17, or 1 egg per day?'] },
    end: [['มิเตอร์นับผิดจริง', 'ได้เงินคืน ๓,๘๐๐ บาท เจ๊เอาไปซื้อแอร์ตัวที่สอง'], ['ลดให้สิบบาท', 'พร้อมแม่เหล็กติดตู้เย็นรูปหลอดไฟหนึ่งอัน'], ['ห่านต่อไฟจากบ้านเจ๊', 'เปิดโรงน้ำแข็งมาสามเดือนแล้ว และบอกว่าไฟบ้านเจ๊ลื่นดี']],
  },
  {
    scene: 'names', title: 'ประชุมผู้ปกครองลูกเจี๊ยบ', wall: '#ffb3cf', skill: { th: 'ตัวอักษรที่ต้องกด Shift', en: 'ตัวใหญ่และชื่อคน' },
    intro: 'เด็กสมัยนี้ชื่อยาวกว่าตัว เจ๊เป็นครูประจำชั้น ต้องพิมพ์ชื่อให้ถูกทุกคน พิมพ์ผิดทีผู้ปกครองจะลุกขึ้นยืน',
    note: 'กด Shift ค้างก่อน แล้วค่อยกดตัวอักษร ปล่อยพร้อมกันได้ ไม่ต้องรีบปล่อย',
    th: { drill: ['ณ ญ ฐ ธ ศ ษ ฉ ซ ฮ ฎ โ ็', 'ณัฐ ธัญ ศิษย์ ฉัตร โชค เซ็น เฮง'], words: ['ณัฐธิดา ธัญญา ศักดิ์สิทธิ์', 'ฉัตรชัย ฐิติ โชคชัย ธนโชติ'], lines: ['เด็กหญิงณัฐธัญญาฐิติพร ชื่อเล่นว่าเอ', 'เด็กชายศักดิ์สิทธิ์ไม่ส่งการบ้าน เพราะศักดิ์สิทธิ์ไม่พอ', 'ผู้ปกครองของฉัตรชัยโปรดเซ็นชื่อ ห้ามจิกกระดาษ', 'ครูเรียกโชคดี เด็กลุกขึ้นมาเจ็ดคน', 'ธนโชติกินชอล์กอีกแล้ว ฝากคุณแม่ดูด้วย'] },
    en: { drill: ['Ann Bob Cy Dee Eve Flo Gus Hal', 'Ivy Jo Kim Lee May Ned Oz Pam'], words: ['Miss Hen, Mr. Goose, Dr. Duck', 'Anna-Maria, Von Egg, McNugget'], lines: ['Maximilian Alexander Egg answers only to Bob.', 'Dear Mr. and Mrs. Duck, Your Son Ate the Chalk.', 'Would Lucky please stand? No, only one Lucky.', 'Please Sign Here, and Do Not Peck the Paper.'] },
    end: [['อ่านถูกทุกชื่อ', 'ผู้ปกครองร้องไห้ เกิดมาเพิ่งเคยได้ยินชื่อลูกตัวเองแบบเต็ม ๆ'], ['ผิดไปหนึ่งชื่อ', 'เด็กชอบชื่อใหม่มากกว่า พรุ่งนี้ไปเปลี่ยนที่อำเภอ'], ['เรียกรวมว่าไข่', 'ทั้งห้องขานพร้อมกัน ประชุมจบในสองนาที เร็วที่สุดในประวัติโรงเรียน']],
  },
  {
    scene: 'dark', title: 'ไฟดับทั้งซอย', wall: '#6a6fd8', skill: { th: 'พิมพ์โดยไม่เห็นแป้น', en: 'พิมพ์โดยไม่เห็นแป้น' }, blind: true,
    intro: 'ไม่ได้จ่ายค่าไฟจากตอนที่แล้ว ทั้งซอยมืดสนิท แป้นก็มองไม่เห็น เหลือแต่นิ้วที่จำทางได้ พิมพ์ผิดทีฟ้าจะแลบให้เห็นปุ่มนั้น',
    note: 'คลำขีดนูนที่นิ้วชี้สองข้างก่อน แล้วเชื่อใจนิ้ว บอกแค่นิ้วไหน ไม่บอกว่าปุ่มไหน',
    th: { drill: ['ฟหกด ่าสว ดกหฟ วสา่ กา ด่า', 'มา ไป ดู นี่ ใคร อยู่ ตรงนั้น'], words: ['มองไม่เห็น คลำเอาก็ได้', 'เทียนอยู่ไหน ใครเหยียบเท้า'], lines: ['ใครอยู่ตรงนั้น ตอบด้วย อย่าหายใจอย่างเดียว', 'เจ๊จุดเทียนแล้ว เจอยายนั่งยิ้มอยู่ข้าง ๆ', 'เดินชนตู้เย็น ขอโทษตู้เย็นไปสองครั้ง', 'ไฟมาแล้ว แต่ทุกคนขอให้ปิดเหมือนเดิม', 'นิ้วจำทางได้หมดแล้ว ไม่ต้องใช้ตาอีกต่อไป'] },
    en: { drill: ['asdf jkl; fdsa ;lkj sad fall', 'who is it, can you see me'], words: ['no light, no labels, no fear', 'where is the candle, granny'], lines: ['Who is there? Please say more than breathing.', 'I said sorry to the fridge, twice.', 'The candle is lit, and granny is smiling.', 'My fingers know the way home without me.'] },
    end: [['จบซีซัน 1 แบบหลับตา', 'นิ้วคุณพิมพ์เองได้แล้ว เจ๊ขอลาออกจากการเป็นครู ไปใช้ชีวิตต่อในซีซัน 2'], ['คลำเจอเกือบหมด', 'มีสามปุ่มที่ไม่ใช่ปุ่ม เป็นข้าวโพดคั่ว'], ['พิมพ์ใส่เครื่องคิดเลข', 'ในความมืดมันก็คล้ายกัน ได้คำตอบมาเป็นแปดหลัก']],
  },
];
const FIRST = 9; // episodes before these
const skillOf = (e) => e.skill[save.lang], noteOf = (e) => (typeof e.note === 'string' ? e.note : e.note[save.lang]);
const nextMore = () => MORE.findIndex((_, k) => !save.more[save.lang][k]);
const moreHTML = () => { const got = save.more[save.lang], n = nextMore(), base = Object.keys(save.done[save.lang]).length === FIRST;
  return `<h3 class="half">ครึ่งหลัง ฝึกให้คล่อง ตอนที่ 10 ถึง 18</h3><p class="sub">รู้จักครบทุกปุ่มแล้ว คราวนี้ฝึกทีละทักษะ ตอนสุดท้ายแป้นจะมืดสนิท</p>
  <div class="eps">${MORE.map((e, k) => { const r = got[k]; return `<button class="ep ${base && k === n ? 'next' : ''}" data-more="${k}"><div class="thumb stage" style="${stageStyle(e, r ? [0.05, 0.5, 0.95][r.g] : 0.25)}">${sceneSVG(e.scene)}<span class="tag ${r ? GRADE[r.g][0] : ''}">${r ? `${GRADE[r.g][1]} ${r.acc}%` : 'ตอนที่ ' + (k + 1 + FIRST)}</span></div><div class="in"><h3>${e.title}</h3><p class="${r ? 'res' : ''}">${r ? e.end[r.g][0] : `ฝึก${skillOf(e)}`}</p></div></button>`; }).join('')}</div>`; };
function openMore(k) {
  const e = MORE[k], t = e[save.lang], no = k + 1 + FIRST, dark = !!e.blind && !TOUCH; // a finger on glass has nothing to feel for
  shell(`ตอนที่ ${no} ${e.title}`, e, e.scene); play.classList.toggle('blind', dark); if (dark) { $('.board').dataset.mode = 'blank'; $('#bm').hidden = $('#aid').hidden = true; }
  overlay(`<div class="in"><p class="sub" style="margin:0">ตอนที่ ${no} จาก ${FIRST + MORE.length} ฝึก${skillOf(e)}</p><h2>${e.title}</h2><p>${e.intro}</p><p class="sub" style="margin:10px 0 0">${noteOf(e)}</p>
    <div class="acts"><button class="btn" data-main>ช่วยเจ๊เลย <kbd>Enter</kbd></button><button class="btn alt" id="skip" data-key="KeyS">ข้ามอุ่นนิ้ว <kbd>S</kbd></button></div></div>`);
  const rest = [...t.words.map((x) => ['ซ้อมคำ', x]), ...t.lines.map((x) => ['ของจริง', x, true])];
  const go = (steps) => () => { closeOverlay(); run({ i: -8, mo: k, e, steps }); };
  $('[data-main]').onclick = go([...t.drill.map((x) => ['อุ่นนิ้ว', x]), ...rest]); $('#skip').onclick = go(rest);
}

/* ---------- scenes ---------- */
const flower = (x, y, s, f) => `<g transform="translate(${x} ${y}) scale(${s})">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-13" rx="8" ry="12" transform="rotate(${a})" fill="${f}"/>`).join('')}<circle r="7" fill="${YOLK}"/></g>`;
const fishy = (x, y, s, f, i) => `<g class="flop" style="animation-delay:-${i * 0.17}s"><g class="flip"><g transform="translate(${x} ${y}) scale(${s})"><path d="M-46 0Q-10-32 34-4L58-20V20L34 4Q-10 32-46 0Z" fill="${f}"/><circle cx="-26" cy="-4" r="6" fill="${PAPER}"/><circle cx="-27" cy="-4" r="2.8" fill="${INK}"/></g></g></g>`;
Object.assign(SCENES, {
  family: () => `${skyline([[tr('บ', 'H'), -170, 200], [tr('า', 'O'), 20, 200], [tr('น', 'M'), 700, 200], [tr('ๆ', 'E'), 900, 180]])}
    ${rect(56, -10, 290, 262, INK, 20)}${rect(70, 12, 262, 226, PAPER, 6)}${rect(70, 12, 262, 30, '#178a4f', 6)}${words(tr('ครอบครัวสุขสันต์ (๓๗)', 'Happy Family (37)'), 201, 33, 17, PAPER)}
    ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<g class="sheet" style="--i:${i - 1}"><g transform="translate(${82 + (i % 4) * 61} ${50 + Math.floor(i / 4) * 94}) rotate(${[-3, 2, -1, 3, 2, -2, 3, -1][i]} 28 40)">${rect(0, 0, 56, 84, [RED, '#7f8cff', '#bd9cff', '#ff9cc2'][(i * 3 + Math.floor(i / 4)) % 4], 4)}${flower(28, 34, 1.05, PAPER)}${words(tr('จันทร์', 'Mon'), 28, 73, 14, PAPER)}</g></g>`).join('')}
    ${actor(C.granny(), { x: 420, y: 288, h: 128, fill: PAPER, hat: 'bun', specs: true, mood: 'flirt', leg: 0.18 })}${bubble(398, 6, 178, tr('กินข้าวยัง', 'eaten yet?'), 24)}
    ${hen({ x: 640, y: 292, h: 170, leg: 0.26, mood: 'typing' })}`,

  bus: () => `<g class="scroll">${[-1, 0, 1, 2].map((i) => `<g transform="translate(${i * 640} 0)">${skyline([[tr('ป', 'B'), 0, 130], [tr('า', 'U'), 170, 100], [tr('ย', 'S'), 330, 150], [tr('ถ', 'T'), 500, 110]])}</g>`).join('')}</g>
    <g class="scroll fast"><path d="M-900 290H1900" stroke="var(--wall)" stroke-width="7" stroke-dasharray="52 52"/></g>
    <g class="away">${rect(20, 50, 440, 190, RED, 22)}${rect(20, 150, 440, 16, PAPER)}${[44, 130, 216].map((x) => rect(x, 72, 72, 62, PAPER, 8)).join('')}${rect(330, 72, 96, 158, INK, 6)}${words(tr('สาย ๘', 'No. 8'), 172, 214, 34, PAPER)}
    <g clip-path="inset(0)">${L(C.goose(), 150, 134, 50, INK)}<circle cx="162" cy="96" r="7" fill="${PAPER}"/><circle cx="160" cy="96" r="3" fill="${INK}"/></g>${L(tr('ย', 'n'), 236, 134, 44, INK)}
    ${[110, 380].map((x) => `<circle cx="${x}" cy="246" r="32" fill="${INK}"/><circle cx="${x}" cy="246" r="12" fill="${PAPER}"/>`).join('')}${rect(8, 196, 20, 18, YOLK, 4)}<g class="steam">${words(tr('ปรื้น', 'VROOM'), 540, 214, 36, INK)}</g></g>
    <g class="trip">${hen({ x: 640, y: 290, h: 156, mood: 'flee', leg: 0.3 })}</g>`,

  strike: () => `${skyline([[tr('ก', 'P'), -170, 200], [tr('อ', 'I'), 20, 200], [tr('ย', 'N'), 430, 200], [tr('!', 'K'), 900, 200]])}
    ${[[40, 104, tr('ก้อยก็เหนื่อย', 'pinkies hurt'), 0], [190, 118, tr('ขอถุงมือ', 'more gloves'), 1], [340, 100, tr('ไม่เอื้อมแล้ว', 'too far'), 2], [480, 114, tr('หยุดงาน', 'on strike'), 3]].map(([x, h, t, i]) => `<g class="placard">${rect(x + 58, 70, 9, 150, INK)}${rect(x - 2, 22 + (i % 2) * 20, 132, 50, i % 2 ? RED : PAPER, 4)}${words(t, x + 64, 55 + (i % 2) * 20, 20, i % 2 ? PAPER : INK)}</g>${actor(C.chick(), { x: x + 20, y: 290, h, fill: i % 2 ? PAPER : YOLK, leg: 0.24, legs: i % 2 ? RED : ORANGE, beak: RED, brow: 'mad', mood: 'hop' })}`).join('')}
    ${hen({ x: 700, y: 292, h: 166, leg: 0.26, mood: 'refuse' })}`,

  boba: () => `${skyline([[tr('ช', 'T'), -170, 200], [tr('า', 'E'), 20, 200], [tr('น', 'A'), 760, 200], [tr('ม', 'S'), 920, 200]])}
    <g class="tilt"><path d="M196 40L250-60H272L218 40Z" fill="${RED}"/><path d="M110 44H330L304 262H136Z" fill="${PAPER}"/><path d="M118 96H322L302 254H138Z" fill="#b9733b"/>${rect(98, 28, 244, 22, INK, 8)}
    ${[[160, 236], [192, 240], [226, 236], [258, 241], [284, 234], [174, 210], [210, 212], [246, 211], [276, 208], [196, 186], [262, 184]].map(([x, y], i) => `<g class="pearl" style="animation-delay:-${i * 0.21}s"><circle cx="${x}" cy="${y}" r="13" fill="${INK}"/></g>`).join('')}${rect(156, 116, 128, 42, PAPER, 6)}${words(tr('หวานน้อย', 'less sugar'), 220, 145, 24)}</g>
    <g class="steam">${words(tr('หกแล้ว', 'SPILL'), 400, 60, 38, RED)}</g>
    ${hen({ x: 500, y: 292, h: 172, leg: 0.26, mood: 'typing' })}`,

  fish: () => `${skyline([[tr('ป', 'F'), -170, 200], [tr('ล', 'I'), 40, 200], [tr('า', 'S'), 460, 200], [tr('ด', 'H'), 900, 200]])}
    <path d="M30-60H480V22Q452 48 424 22 396 48 368 22 340 48 312 22 284 48 256 22 228 48 200 22 172 48 144 22 116 48 88 22 60 48 30 22Z" fill="${RED}"/>${rect(42, 20, 10, 240, INK)}${rect(458, 20, 10, 240, INK)}
    ${rect(150, 56, 214, 48, PAPER, 4)}${words(tr('ปลาสดกว่าคนขาย', 'fresher than me'), 257, 87, 23)}
    <path d="M40 176H470L486 262H24Z" fill="${INK}"/><path d="M52 184H458L468 226H42Z" fill="${PAPER}"/>${fishy(118, 190, 0.95, '#2f7fd6', 0)}${fishy(244, 200, 1.05, RED, 1)}${fishy(376, 188, 0.95, '#2f7fd6', 2)}${fishy(186, 168, 0.8, ORANGE, 3)}${fishy(316, 166, 0.8, '#178a4f', 4)}
    ${hen({ x: 590, y: 292, h: 168, leg: 0.26, mood: 'sell' })}`,

  karaoke: () => `${skyline([[tr('ล', 'L'), -170, 200], [tr('า', 'A'), 20, 200], [tr('ล', 'L'), 700, 200], [tr('า', 'A'), 900, 200]])}
    ${rect(40, 20, 270, 170, INK, 10)}${rect(54, 34, 242, 142, '#2f7fd6', 4)}${words(tr('รักเธอหมดเล้า', 'My Coop Will'), 175, 88, 27, PAPER)}<g class="up">${words(tr('๑๐๐ คะแนน', '100 points'), 175, 144, 36, YOLK)}</g><g class="down">${words(tr('๓ คะแนน', '3 points'), 175, 144, 36, YOLK)}</g>${rect(150, 188, 50, 74, INK)}
    <g class="tunes">${[['๋', '~', 372, 86], ['๊', '^', 440, 46], ['้', '?', 446, 122], ['่', '!', 380, 160]].map(([a, b, x, y], i) => `<g class="pearl" style="animation-delay:-${i * 0.2}s"><circle cx="${x}" cy="${y}" r="25" fill="${[PAPER, YOLK, RED, PAPER][i]}"/>${TH() ? L(a, x - widthOf(a, [22, 20, 20, 24][i]) / 2, y + 11, [22, 20, 20, 24][i], i === 2 ? PAPER : INK) : words(b, x, y + 11, 32, i === 2 ? PAPER : INK)}</g>`).join('')}</g>
    ${rect(503, 150, 8, 116, INK)}<circle cx="507" cy="142" r="19" fill="${RED}"/>${hen({ x: 545, y: 292, h: 172, leg: 0.26, mood: 'bath' })}
    ${rect(780, 214, 160, 14, INK, 4)}${rect(854, 226, 12, 36, INK)}<path d="M828 150H886L876 214H838Z" fill="${PAPER}" opacity=".85"/><g class="alarm"><path d="M850 150L860 172 848 186 862 214" fill="none" stroke="${INK}" stroke-width="5"/></g>`,

  meter: () => `${skyline([[tr('ร', 'H'), -170, 200], [tr('อ', 'O'), 30, 200], [tr('น', 'T'), 440, 200], [tr('ๆ', '!'), 900, 180]])}
    ${rect(60, 0, 220, 252, INK, 18)}<circle cx="170" cy="96" r="80" fill="${PAPER}"/>${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => rect(167, 22, 6, 14, INK, 2, `transform="rotate(${a} 170 96)"`)).join('')}<g class="dial"><path d="M170 96L162 40 170 26 178 40Z" fill="${RED}"/></g><circle cx="170" cy="96" r="11" fill="${INK}"/>
    ${rect(88, 192, 164, 40, PAPER, 4)}<g class="up">${words(tr('๐๔๕๐', '0450'), 170, 224, 34)}</g><g class="down">${words(tr('๔๕๐๐', '4500'), 170, 224, 34, RED)}</g>
    ${rect(405, 130, 12, 132, INK)}<circle cx="411" cy="104" r="50" fill="${PAPER}" stroke="${INK}" stroke-width="8"/><g class="fan">${[0, 120, 240].map((a) => `<ellipse cx="411" cy="82" rx="12" ry="22" transform="rotate(${a} 411 104)" fill="${RED}"/>`).join('')}</g><circle cx="411" cy="104" r="8" fill="${INK}"/>
    ${hen({ x: 560, y: 292, h: 170, leg: 0.26, mood: 'hot' })}${rect(800, 44, 118, 78, PAPER, 4)}${words(tr('๔๑ องศา', '41 C'), 859, 92, 27, RED)}`,

  names: () => `${rect(40, -20, 500, 150, '#1f5b45', 6)}${rect(40, 126, 500, 12, '#8a5a2b', 3)}${words(tr('ณัฐธัญญาฐิติพร', 'Maximilian A. Egg'), 290, 52, 40, PAPER)}${words(tr('ชื่อเล่น เอ', 'call me Bob'), 290, 100, 28, YOLK)}
    ${[40, 150, 260, 370].map((x, i) => `<g class="stand" style="--i:${i}">${actor(C.chick(), { x: x + 14, y: 244, h: 82, fill: i % 2 ? PAPER : YOLK, leg: 0.1, legs: ORANGE, beak: RED, mood: i === 1 ? 'grumpy' : 'hop', brow: i === 1 ? 'mad' : undefined })}</g>${rect(x, 222, 92, 42, INK, 4)}${words(tr(['เอ', 'โชคดี', 'โชคดี', 'ไข่'][i], ['Bob', 'Lucky', 'Lucky', 'Egg'][i]), x + 46, 250, 21, PAPER)}`).join('')}
    ${hen({ x: 620, y: 292, h: 172, leg: 0.26, mood: 'scared' })}${rect(850, 214, 100, 14, INK, 4)}${rect(864, 226, 12, 36, INK)}${rect(926, 226, 12, 36, INK)}${rect(866, 200, 68, 14, RED, 2)}${rect(872, 187, 58, 13, PAPER, 2)}`,

  dark: () => `${skyline([[tr('ม', 'D'), -170, 200], [tr('ื', 'A'), 20, 150], [tr('ด', 'R'), 180, 200], [tr('ๆ', 'K'), 880, 180]])}
    <circle class="glow" cx="470" cy="130" r="230" fill="#ffe08a"/>
    ${[[70, 90], [60, 190], [800, 70], [900, 160], [250, 50]].map(([x, y], i) => `<g class="peep" style="animation-delay:-${i * 0.9}s"><circle cx="${x}" cy="${y}" r="13" fill="${PAPER}"/><circle cx="${x + 32}" cy="${y}" r="13" fill="${PAPER}"/><circle cx="${x + 4}" cy="${y}" r="5" fill="${INK}"/><circle cx="${x + 36}" cy="${y}" r="5" fill="${INK}"/></g>`).join('')}
    ${rect(400, 214, 140, 14, INK, 4)}${rect(464, 226, 12, 36, INK)}${rect(454, 140, 32, 74, PAPER, 3)}<g class="wick"><path class="flame" d="M470 138C444 112 466 98 470 70 492 98 498 114 470 138Z" fill="${RED}"/><path class="flame" d="M470 136C458 122 468 112 470 98 481 112 484 124 470 136Z" fill="${YOLK}"/></g>
    ${actor(C.granny(), { x: 250, y: 290, h: 136, fill: PAPER, hat: 'bun', specs: true, mood: 'flirt', leg: 0.18 })}
    ${hen({ x: 590, y: 292, h: 168, leg: 0.24, mood: 'scared' })}`,
});
if (typeof module !== 'undefined') module.exports = { MORE };
