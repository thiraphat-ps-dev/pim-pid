/* Chat: whatever is typed is what gets sent. ask: what they wrote; say: what the hen means;
   ok: reply when it arrives intact; slips: [what was sent, the reply, a clue for finding it] */
const CHATS = {
  boss: { name: ['หัวหน้า', 'The boss'], wall: '#ffb27a', th: [
    ['สายแล้วนะ อยู่ไหน', 'ใกล้ถึงแล้วค่ะ', 'พูดแบบนี้มาสามวันแล้ว', [['ใกล้ถุงแล้วค่ะ', 'ถุงอะไร ผมให้มาทำงาน', 'สระอึกับสระอุอยู่ติดกัน'], ['ไกลถึงแล้วค่ะ', 'ไกลแล้วถึงได้ยังไง', 'สลับไม้ม้วนเป็นไม้มลาย แล้วลืมไม้โท']]],
    ['รายงานมีที่ผิด', 'เดี๋ยวแก้ให้ค่ะ', 'ดี ขอก่อนเที่ยง', [['เดี๋ยวแก่ให้ค่ะ', 'ไม่ต้องรีบ ผมแก่ก่อนได้', 'ไม้เอกกับไม้โทอยู่ติดกัน'], ['เดี๋ยวแกให้ค่ะ', 'แกให้ใคร แล้วแกคือใคร', 'ลืมวรรณยุกต์ไปเลย']]],
    ['ไฟล์ล่ะ', 'ส่งงานแล้วค่ะ', 'เห็นแล้ว เปิดไม่ได้ แต่เห็นแล้ว', [['ส่งงาแล้วค่ะ', 'ผมสั่งรายงาน ไม่ได้สั่งงา', 'ตัวสะกดหายหนึ่งตัว'], ['ส่งานแล้วค่ะ', 'านคืออะไร คำใหม่ของวัยรุ่นเหรอ', 'ง สองตัวเหลือตัวเดียว']]],
    ['พรุ่งนี้มาเช้าหน่อยนะ', 'พรุ่งนี้ขอลาป่วยค่ะ', 'รู้ล่วงหน้าได้ยังไงว่าจะป่วย', [['พรุ่งนี้ขอลาป่วนค่ะ', 'ป่วนทุกวันอยู่แล้ว ไม่ต้องลา', 'ย กับ น อยู่ใกล้กัน'], ['พรุ่งนี้ขอลาบวชค่ะ', 'แม่ไก่บวชได้ด้วยเหรอ', 'ลาไปวัด']]],
    ['มีอะไรอีกไหม', 'ขอขึ้นเงินเดือนค่ะ', 'สัญญาณไม่ดี เมื่อกี้พูดว่าอะไรนะ', [['ขอคืนเงินเดือนค่ะ', 'อันนี้สัญญาณชัดมาก โอนมาเลย', 'เปลี่ยนจากขอเพิ่ม เป็นให้กลับไป'], ['ขอขึ้นเงินเดือดค่ะ', 'ใจเย็น เงินเดือดแล้วจับไม่ได้', 'น ท้ายคำ กลายเป็น ด']]],
    ['ล้อเล่น เดี๋ยวดูให้', 'ขอบคุณหัวหน้าค่ะ', 'ไม่เป็นไร แต่ยังไม่ได้บอกว่าให้', [['ขอบคุณหัวหนาค่ะ', 'หัวผมหนาตรงไหน', 'ลืมไม้โท หัวเปลี่ยนรูป'], ['ขอบคุณหัวหมาค่ะ', 'พรุ่งนี้พบฝ่ายบุคคล', 'น กลายเป็น ม และไม้โทหาย']]],
  ], en: [
    ['You are late. Where are you?', 'i am on the bus', 'You said that yesterday.', [['i am on the bun', 'Is it at least a big bun?', 'The last letter turns into food'], ['i am in the bus', 'I hope so. On it is worse.', 'One small word, one letter']]],
    ['The report is wrong.', 'i will fix the report', 'Good. Before lunch.', [['i will fox the report', 'No foxes. We talked about this.', 'i and o are neighbours'], ['i will fix the resort', 'We do not own a resort.', 'p becomes s']]],
    ['And the file?', 'i sent the file', 'I see it. It does not open, but I see it.', [['i dent the file', 'Please stop denting files.', 's and d are neighbours'], ['i sent the fire', 'So that was you.', 'One letter turns up the heat']]],
    ['Come early tomorrow.', 'i am sick tomorrow', 'How do you know already?', [['i am sock tomorrow', 'Left or right?', 'i and o again'], ['i am sick of tomorrow', 'So am I, hen. So am I.', 'Add one tiny word']]],
    ['Anything else?', 'can i get a raise', 'You are breaking up. Say again?', [['can i get a rise', 'Stand up, then.', 'Lose the a'], ['can i get a raisin', 'Yes. One. Do not tell the others.', 'It ends as a dry grape']]],
    ['I will think about it.', 'thank you, boss', 'I did not say yes.', [['tank you, boss', 'A tank is not in the budget.', 'Forget the h'], ['thank you, bows', 'I do not bow.', 's slips to w']]],
  ] },
  granny: { name: ['ยาย', 'Granny'], wall: '#8fd6b0', th: [
    ['กินข้าวหรือยังลูก', 'หนูกินข้าวแล้วค่ะ', 'กินอีกก็ได้ ยายทำไว้หม้อใหญ่', [['หนูกินข่าวแล้วค่ะ', 'ข่าวไหนอร่อยล่ะลูก', 'ไม้เอกแอบมาแทนไม้โท'], ['หนูกินขาวแล้วค่ะ', 'กินให้ครบทุกสีสิ', 'วรรณยุกต์หาย เหลือแต่สี']]],
    ['อยากกินอะไร ยายจะทำให้', 'อยากกินแกงยายค่ะ', 'เผ็ดนะ ยายไม่ออมมือ', [['อยากกินยายค่ะ', 'ยายเหนียว เคี้ยวไม่ไหวหรอก', 'กับข้าวหาย เหลือแต่คนทำ'], ['อยากกินแก้งยายค่ะ', 'แก้งไหน ยายไม่ได้อยู่แก้งใคร', 'มีไม้โทเกินมา']]],
    ['วันหยุดนี้มาไหม', 'เสาร์นี้หนูกลับบ้านค่ะ', 'เดี๋ยวยายซักผ้าห่มไว้ให้', [['เสาร์นี้หนูกลัวบ้านค่ะ', 'บ้านยายน่ากลัวตรงไหน ผีก็ใจดีทุกตัว', 'บ สะกด กลายเป็น ว'], ['เสานี้หนูกลับบ้านค่ะ', 'เสาต้นไหนลูก บ้านยายมีหลายต้น', 'วันหยุดหายไป เหลือของค้ำบ้าน']]],
    ['ยายทำผมมาใหม่', 'ยายสวยมากค่ะ', 'ปากหวาน เดี๋ยวให้ร้อยนึง', [['ยายซวยมากค่ะ', 'ซวยเพราะมีหลานแบบนี้นี่แหละ', 'ส เพี้ยนไปเป็นตัวที่โชคไม่ดี'], ['ยายรวยมากค่ะ', 'ใครบอก ห้ามไปบอกห่านนะ', 'เปลี่ยนตัวแรก แล้วได้เงิน']]],
    ['ยายคิดถึงนะ', 'หนูก็คิดถึงยายค่ะ', 'คิดถึงแล้วทำไมไม่โทร', [['หนูก็คิดถุงยายค่ะ', 'ถุงยายแขวนอยู่หลังประตู', 'สระอึกับสระอุอีกแล้ว'], ['หนูก็คิดหนี้ยายค่ะ', 'สามพันสอง ยายจำได้', 'ความรู้สึกกลายเป็นตัวเลข']]],
    ['ดึกแล้ว นอนได้แล้ว', 'ฝันดีนะคะยาย', 'ฝันดีลูก อย่าลืมปิดน้ำ', [['ฟันดีนะคะยาย', 'เหลือสองซี่ ดีทั้งคู่', 'ฝ กลายเป็นของในปาก'], ['ฝันดีนะค่ะยาย', 'คะไม่มีไม้เอก ยายจบ ป.4 ยังรู้', 'ข้อผิดยอดฮิตของคนไทย']]],
  ], en: [
    ['Did you eat, dear?', 'i ate my rice', 'Eat again. I made a big pot.', [['i ate my ride', 'You ate the bus?', 'c and d are close'], ['i ate my mice', 'As long as you are not hungry.', 'The grain grows a tail']]],
    ['I made soup for you.', 'your soup is good', 'It is the salt. All of it.', [['your soap is good', 'You ate that?', 'Wash your mouth with one vowel'], ['your soup is food', 'That was the plan, dear.', 'g and f are neighbours']]],
    ['Are you coming Saturday?', 'i will be home soon', 'I will wash your blanket.', [['i will be home spoon', 'Bring a fork too.', 'One extra letter, now it is cutlery'], ['i will be hole soon', 'I will put a plank over you.', 'm becomes l']]],
    ['I cut my hair.', 'you look great, granny', 'Flattery. Here is a coin.', [['you look grey, granny', 'I have earned every one.', 'A colour hides in there'], ['you cook great, granny', 'I know, dear.', 'The first letter of look']]],
    ['I miss you.', 'i miss you too', 'Then why do you never call?', [['i mess you too', 'So said my kitchen.', 'i turns into e'], ['i kiss you too', 'On the cheek. Not the beak.', 'm moves one step over']]],
    ['It is late. Go to bed.', 'good night, granny', 'Good night. Turn off the tap.', [['food night, granny', 'Now I am awake again.', 'g and f, once more'], ['good fight, granny', 'I won, as always.', 'n becomes f']]],
  ] },
  goose: { name: ['ห่านเจ้าหนี้', 'The goose'], wall: '#ff9b8a', th: [
    ['ครบกำหนดแล้วนะ', 'เดือนหน้าจ่ายแน่ค่ะ', 'เดือนที่แล้วก็พูดว่าเดือนหน้า', [['เดือนหน้าตายแน่ค่ะ', 'ตายไม่ได้ จ่ายก่อน', 'จ กับ ต อยู่ติดกัน และไม้เอกหาย'], ['เดือนหน้าจ่ายแน่นค่ะ', 'แน่นแค่ไหนก็รับ', 'มี น เกินมาหนึ่งตัว']]],
    ['หนีไปไหนมา', 'หนูไม่ได้หนีนะคะ', 'งั้นทำไมวิ่ง', [['หนูไม่ได้หนี้นะคะ', 'ได้สิ ห้าร้อยพอดี', 'มีไม้โทเกินมา'], ['หนูไม่ได้หมีนะคะ', 'ผมก็ไม่ได้ทวงหมี', 'น กลายเป็นสัตว์ป่า']]],
    ['จะเอายังไง', 'ขอผ่อนได้ไหมคะ', 'ผ่อนได้ แต่ผมไม่ผ่อนปรน', [['ขอผอมได้ไหมคะ', 'ผอมได้ แต่หนี้ไม่ผอมตาม', 'อยากลดอย่างอื่นแทน'], ['ขอพ่อได้ไหมคะ', 'พ่อผมไม่ให้ยืม', 'ผ เป็น พ แล้วตัวสะกดหาย']]],
    ['โอนหรือยัง', 'โอนให้แล้วค่ะ', 'ยังไม่เห็นเข้า', [['โดนให้แล้วค่ะ', 'โดนอะไรมา', 'อ กลายเป็น ด'], ['โอ่งให้แล้วค่ะ', 'ผมไม่รับเป็นโอ่ง', 'ส่งภาชนะใส่น้ำไปแทนเงิน']]],
    ['ขอหลักฐานด้วย', 'พี่ห่านหล่อมากค่ะ', 'เปลี่ยนเรื่องเก่งนะ แต่ขอบคุณ', [['พี่ห่านหลอมากค่ะ', 'ผมเป็นห่าน ไม่เคยมีฟัน', 'ลืมไม้เอก ฟันก็หาย'], ['พี่หวานหล่อมากค่ะ', 'หวานคือใคร มีหนี้ด้วยไหม', 'ห่านกลายเป็นรสชาติ']]],
    ['สรุปวันนี้มีเท่าไร', 'ขอยืมเพิ่มอีกร้อยค่ะ', 'กล้ามาก เอาไปสองร้อย', [['ขอลืมเพิ่มอีกร้อยค่ะ', 'ลืมไม่ได้ ผมจดไว้แล้ว', 'ย กลายเป็น ล'], ['ขอยิ้มเพิ่มอีกร้อยค่ะ', 'ยิ้มฟรี ร้อยนึงไม่ฟรี', 'คำว่ายืมทำหน้ามีความสุข']]],
  ], en: [
    ['Payment is due.', 'i will pay friday', 'You said that last Friday.', [['i will pat friday', 'I do not accept pats.', 'y and t are close'], ['i will play friday', 'Not with my money.', 'One extra letter, no work']]],
    ['Why did you run?', 'i have no cash', 'I saw you buy lunch.', [['i have no dash', 'I saw you run. You have plenty.', 'c slips to d'], ['i have no cast', 'Then nothing is broken. Pay.', 'h becomes t']]],
    ['So what now?', 'please wait one week', 'One. I am counting.', [['please wait one weep', 'Weeping is free. The debt is not.', 'The end of the week is sad'], ['please want one week', 'I want one payment.', 'i becomes n']]],
    ['Did you send it?', 'i sent the money', 'I see nothing.', [['i sent the monkey', 'He is here. He wants a room.', 'Add one letter, add a tail'], ['i sent the honey', 'Sticky. Not legal tender.', 'm becomes h']]],
    ['Show me proof.', 'you are a nice goose', 'Nice try. Go on.', [['you are a mice goose', 'One mouse. Two mice. Zero payments.', 'n and m are neighbours'], ['you are a nice moose', 'My antlers are lovely, thank you.', 'g becomes m']]],
    ['How much do you have today?', 'can i borrow ten more', 'Bold. Take twenty.', [['can i borrow hen more', 'One of you is enough.', 't becomes h'], ['can i borrow ten more eggs', 'Return them unbroken.', 'Say what the ten are']]],
  ] },
};
if (typeof module !== 'undefined') module.exports = { CHATS };
