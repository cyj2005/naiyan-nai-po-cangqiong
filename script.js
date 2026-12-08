/* ============================================================
 * 奶炎·奶破苍穹 —— Q版对话小游戏 · 剧情数据与角色立绘
 * （同人二创作品，仅供娱乐）主角：奶炎　｜　师父：药老（奶尘）
 * 剧情改编自漫画原著：废物少年 → 戒指拜师 → 退婚立约 → 药老特训
 * → 魔兽山脉紫晶翼狮王 → 塔戈尔沙漠美杜莎 → 炼药师大会岩枭
 * → 云岚宗三年之约大战 → 迦南学院 → 陨落心炎 → 黑角域韩枫
 * → 二上云岚宗（药老被魂殿所擒）→ 中州魂殿救师 → 星陨阁重立
 * → 丹塔大会/药族被灭 → 古族薰儿与古帝玉 → 陀舍古帝洞府
 * → 双帝之战 → 帝落之后 → 魂族余孽（魂灭生）
 * → 位面通道 → 万火归一 → 大结局
 * ============================================================ */

/* ---------- 背景图（本地资源，随部署包发布） ---------- */
const BACKGROUNDS = {
  bg_wutan:   { src: 'assets/scene_wutan.jpg',   fallback: 'linear-gradient(180deg,#7b5ea7,#c96f4a,#e8a15d)', integrated: true },
  bg_home:    { src: 'assets/scene_home.jpg',    fallback: 'linear-gradient(180deg,#5a3d2b,#8a5a3a,#c98a4b)', integrated: true },
  bg_ring:    { src: 'assets/scene_ring.jpg',    fallback: 'linear-gradient(180deg,#1d1033,#3b2360,#6a3fa0)', integrated: true },
  bg_training:{ src: 'assets/scene_training.jpg',fallback: 'linear-gradient(180deg,#173b4d,#4d7582,#d07b55)', integrated: true },
  bg_mountain:{ src: 'assets/scene_mountain.jpg',fallback: 'linear-gradient(180deg,#123b2e,#1f6b4f,#3fa06b)', integrated: true },
  bg_xuner:   { src: 'assets/scene_xuner.jpg',   fallback: 'linear-gradient(180deg,#17244d,#3b367a,#8068a8)', integrated: true },
  bg_yunlan:  { src: 'assets/scene_yunlan.jpg',  fallback: 'linear-gradient(180deg,#3b2a6b,#6b4fa0,#c9a0e8)', integrated: true },
  bg_desert:  { src: 'assets/scene_desert.jpg',  fallback: 'linear-gradient(180deg,#8b5a2b,#d4a574,#f4d89c)', integrated: true },
  bg_alchemy: { src: 'assets/scene_alchemy.jpg', fallback: 'linear-gradient(180deg,#2b1a4d,#5a3d8a,#a868d8)', integrated: true },
  bg_medicine:{ src: 'assets/scene_medicine.jpg',fallback: 'linear-gradient(180deg,#3b2a1a,#6b4a2a,#d0a07b)', integrated: true },
  bg_academy: { src: 'assets/scene_academy.jpg', fallback: 'linear-gradient(180deg,#8fb8d8,#d8c9a0,#f0e0b8)', integrated: true },
  bg_inner:   { src: 'assets/scene_inner.jpg',   fallback: 'linear-gradient(180deg,#3b1410,#8a2a18,#d85a2a)', integrated: true },
  bg_blackcorner:{ src: 'assets/scene_blackcorner.jpg', fallback: 'linear-gradient(180deg,#141424,#2a2440,#4a2a5a)', integrated: true },
  bg_yunlan2: { src: 'assets/scene_yunlan2.jpg', fallback: 'linear-gradient(180deg,#1a2a3a,#2a4a5a,#4a6a7a)', integrated: true },
  bg_zhongzhou:{ src: 'assets/scene_zhongzhou.jpg',fallback: 'linear-gradient(180deg,#f0b060,#d88a40,#8a4a2a)', integrated: true },
  bg_hundian: { src: 'assets/scene_hundian.jpg', fallback: 'linear-gradient(180deg,#1a0a24,#3a1a4a,#5a2a6a)', integrated: true },
  bg_xingyun: { src: 'assets/scene_xingyun.jpg', fallback: 'linear-gradient(180deg,#0b1030,#1e2a5a,#4a6aa8)', integrated: true },
  bg_yaozu:   { src: 'assets/scene_yaozu.jpg',   fallback: 'linear-gradient(180deg,#2a1a10,#5a3a20,#c07a3a)', integrated: true },
  bg_guzu:    { src: 'assets/scene_guzu.jpg',    fallback: 'linear-gradient(180deg,#101828,#2a3a5a,#6a8ac0)', integrated: true },
  bg_dongfu:  { src: 'assets/scene_dongfu.jpg',  fallback: 'linear-gradient(180deg,#1a0a10,#5a1a1a,#e06a2a)', integrated: true },
  bg_final:   { src: 'assets/scene_final.jpg',   fallback: 'linear-gradient(180deg,#1a1020,#4a2a5a,#d8a850)', integrated: true },
  bg_aftermath:{ src: 'assets/scene_aftermath.jpg', fallback: 'linear-gradient(180deg,#7ab0c8,#c8d8b0,#f0e0a8)', integrated: true },
  bg_rift:    { src: 'assets/scene_rift.jpg',    fallback: 'linear-gradient(180deg,#0a0812,#2a1a3a,#6a3a8a)', integrated: true },
  bg_upper:   { src: 'assets/scene_upper.jpg',   fallback: 'linear-gradient(180deg,#08080f,#1a1a2e,#3a3a6a)', integrated: true },
  bg_throne:  { src: 'assets/scene_throne.jpg',  fallback: 'linear-gradient(180deg,#0d0812,#2e1030,#7a2a5a)', integrated: true }
};

/* ---------- 角色立绘 ---------- */
const CHARACTERS = {
  naiyan: {
    name: '奶炎', color: '#ffb347', img: 'assets/naiyan.jpg'
  },
  yaolao: {
    name: '药老（奶尘）', color: '#9be8dd', img: 'assets/yaolao.jpg',
    svg: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><g opacity="0.94"><ellipse cx="100" cy="180" rx="62" ry="38" fill="#bff2ea"/><ellipse cx="100" cy="185" rx="34" ry="26" fill="#e8fbf8"/><circle cx="100" cy="82" r="50" fill="#cff4ee"/><path d="M52 62 Q100 30 148 62 Q140 40 100 36 Q60 40 52 62 Z" fill="#f4fbfa"/><ellipse cx="100" cy="34" rx="16" ry="10" fill="#dff6f2"/><circle cx="82" cy="80" r="8" fill="#2e5d5d"/><circle cx="118" cy="80" r="8" fill="#2e5d5d"/><circle cx="85" cy="77" r="2.6" fill="#ffffff"/><circle cx="121" cy="77" r="2.6" fill="#ffffff"/><path d="M96 94 Q100 98 104 94" stroke="#2e5d5d" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M72 100 Q100 112 128 100 Q124 134 100 138 Q76 134 72 100 Z" fill="#ffffff"/><path d="M92 118 Q100 126 108 118" stroke="#9be8dd" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M60 128 Q46 160 58 190 L74 184 Q66 158 72 132 Z" fill="#f4fbfa"/><path d="M140 128 Q154 160 142 190 L126 184 Q134 158 128 132 Z" fill="#f4fbfa"/><ellipse cx="66" cy="96" rx="8" ry="5" fill="#a9d9d2" opacity="0.8"/><ellipse cx="134" cy="96" rx="8" ry="5" fill="#a9d9d2" opacity="0.8"/><circle cx="152" cy="60" r="6" fill="#ffe9a0"/><circle cx="40" cy="140" r="5" fill="#ffe9a0"/><circle cx="160" cy="150" r="4" fill="#ffe9a0"/></g></svg>`
  },
  nalan: {
    name: '奶兰嫣然', color: '#c58bff', img: 'assets/nalan.jpg',
    svg: `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><path d="M148 60 Q180 90 172 150 Q160 130 150 120 Z" fill="#8f5fd6"/><path d="M52 60 Q20 90 28 150 Q40 130 50 120 Z" fill="#8f5fd6"/><circle cx="100" cy="78" r="52" fill="#ffe3d0"/><path d="M48 78 Q48 28 100 28 Q152 28 152 78 Q140 44 100 46 Q60 44 48 78 Z" fill="#a06ee0"/><path d="M88 30 Q100 12 112 30 Q106 24 100 26 Q94 24 88 30 Z" fill="#8f5fd6"/><circle cx="82" cy="80" r="9" fill="#4a2c7a"/><circle cx="118" cy="80" r="9" fill="#4a2c7a"/><circle cx="85" cy="77" r="3" fill="#ffffff"/><circle cx="121" cy="77" r="3" fill="#ffffff"/><path d="M70 68 Q82 62 92 68" stroke="#4a2c7a" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M108 68 Q118 62 130 68" stroke="#4a2c7a" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M92 100 Q100 96 108 100" stroke="#b0507c" stroke-width="3.5" fill="none" stroke-linecap="round"/><ellipse cx="66" cy="94" rx="8" ry="5" fill="#ffb3c1" opacity="0.8"/><ellipse cx="134" cy="94" rx="8" ry="5" fill="#ffb3c1" opacity="0.8"/><path d="M62 118 Q100 108 138 118 L142 190 Q100 204 58 190 Z" fill="#9d5fe0"/><path d="M84 116 Q100 124 116 116 L114 190 L86 190 Z" fill="#f3e8ff"/><circle cx="42" cy="128" r="11" fill="#ffe3d0"/><circle cx="158" cy="128" r="11" fill="#ffe3d0"/><circle cx="118" cy="140" r="6" fill="#ffd34d"/><path d="M118 134 L121 140 L118 146 L115 140 Z" fill="#fff2b0"/></svg>`
  },
  xuner: {
    name: '奶薰儿', color: '#ffd34d', img: 'assets/xuner.jpg'
  },
  medusa: {
    name: '奶杜莎', color: '#7be86c', img: 'assets/medusa.jpg'
  },
  hanfeng: {
    name: '韩枫', color: '#b06ee8', img: 'assets/hanfeng.jpg'
  },
  yunshan: {
    name: '云山', color: '#7ac8f0', img: 'assets/yunshan.jpg'
  },
  hundian: {
    name: '魂殿使者', color: '#c07ae8', img: 'assets/hundian.jpg'
  },
  huntiandi: {
    name: '魂天帝', color: '#8a6ae8', img: 'assets/huntiandi.jpg'
  },
  hunmie: {
    name: '魂灭生', color: '#9a7ae8', img: 'assets/hunmie.jpg'
  }
};

/* ---------- 剧情节点 ---------- */
const SCENES = {

  /* ==========================================================
   * 序章 · 废物少爷
   * ========================================================== */
  p1: {
    chapter: '序章 · 废物少爷', bg: 'bg_wutan', show: [],
    speaker: '', text: '传说，奶气大陆，强者为尊。这里没有花里胡哨的魔法，只有繁衍到巅峰的奶气！奶之气、奶者、奶师、奶王、奶斗……奶帝之下，万物皆为蝼蚁。',
    next: 'p2'
  },
  p2: {
    bg: 'bg_wutan', show: [],
    speaker: '', text: '乌坦城奶家，曾经出过一位百年难遇的天才——11岁突破奶者，被誉为"奶家百年一遇的希望"。然而三年之后……',
    next: 'p3'
  },
  p3: {
    bg: 'bg_wutan', show: [{ id: 'naiyan', side: 'left', act: 'shake' }],
    speaker: '奶炎', text: '……又睡了一下午。奶之气三段？呵，那是三年前的我。现在的我，连一缕奶之气都凝聚不出来。',
    next: 'p4'
  },
  p4: {
    bg: 'bg_wutan', show: [],
    speaker: '', text: '路人甲："快看，奶家那位废物少爷又睡了一下午！"路人乙："据说他的奶气三年前一夜之间就没了，从奶者跌回奶之气三段，真晦气。"',
    next: 'p5'
  },
  p5: {
    bg: 'bg_wutan', show: [{ id: 'naiyan', side: 'left' }],
    speaker: '奶炎', text: '废物……废物……废物！！（一拳砸在桌上）……难道我奶炎这辈子，真的要顶着这顶帽子活下去？',
    next: 'p6'
  },
  p6: {
    bg: 'bg_wutan', show: [{ id: 'naiyan', side: 'left' }],
    speaker: '', text: '他攥紧脖子上的戒指——那是母亲留下的唯一遗物。三年来，每次修炼时戒指都会微微发烫，而他的奶气，也会少上一点……',
    next: 'p7'
  },
  p7: {
    bg: 'bg_wutan', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '奶炎', text: '咦？今天这戒指烫得厉害……等等，这是怎么回事？！',
    next: 'p8'
  },
  p8: {
    bg: 'bg_ring', show: [],
    speaker: '', text: '奶炎刚碰戒指，一股金光爆发，他整个人被吸入了一个奇异的空间——',
    next: 'p9'
  },
  p9: {
    bg: 'bg_ring', show: [],
    speaker: '', text: '金色巨环悬浮，紫色星云流转，蓝色火莲绽放。奶炎：这……这是哪里？我是在做梦吗？',
    next: 'p10'
  },
  p10: {
    bg: 'bg_ring', show: [{ id: 'naiyan', side: 'left' }, { id: 'yaolao', side: 'right', act: 'bounce' }],
    speaker: '药老（奶尘）', text: '小家伙，别慌。老夫药老（奶尘）。看你骨骼清奇……呃，圆滚滚的，是万中无一的炼丹奇才。',
    next: 'p11'
  },
  p11: {
    bg: 'bg_ring', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'yaolao', side: 'right' }],
    speaker: '奶炎', text: '你……你一直在戒指里？我的奶气……是不是跟你有关？',
    next: 'p12'
  },
  p12: {
    bg: 'bg_ring', show: [{ id: 'naiyan', side: 'left' }, { id: 'yaolao', side: 'right', act: 'shake' }],
    speaker: '药老（奶尘）', text: '……是。老夫三年前灵魂重创，借着你的奶气养伤、炼药。如今老夫苏醒，这份债，老夫认。你可愿拜老夫为师？老夫倾囊相授，帮你重回巅峰！',
    next: 'p12c'
  },
  p12c: {
    choices: [
      { t: '扑通跪下：师父在上，请受徒儿一拜！', goto: 'p13a', fx: { douqi: 5 } },
      { t: '先别拜师！你这一看就是骗子，本少爷要吃辣条压压惊。', goto: 'p13b', fx: { fun: 10 } }
    ]
  },
  p13a: {
    bg: 'bg_ring', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'yaolao', side: 'right', act: 'bounce' }],
    speaker: '药老（奶尘）', text: '哈哈哈哈！爽快！从今日起，你便是老夫的关门弟子。',
    next: 'p14'
  },
  p13b: {
    bg: 'bg_ring', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'yaolao', side: 'right', act: 'shake' }],
    speaker: '药老（奶尘）', text: '……老夫纵横大陆数百年，头一回被人当成辣条贩子。罢了罢了，看在你圆得可爱的份上……拜师！',
    next: 'p14'
  },
  p14: {
    bg: 'bg_ring', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'yaolao', side: 'right' }],
    speaker: '奶炎', text: '好家伙！原来我不是废物，是被人偷了三年奶气！师父，你得连本带利赔我！',
    next: 'c1'
  },

  /* ==========================================================
   * 第一章 · 退婚风波
   * ========================================================== */
  c1: {
    chapter: '第一章 · 退婚风波', bg: 'bg_home', show: [],
    speaker: '', text: '翌日，奶家大厅。一位紫衣少女带着云岚宗的旗号，趾高气昂地走了进来。奶炎的父亲奶萧脸色一沉。',
    next: 'c2'
  },
  c2: {
    bg: 'bg_home', show: [{ id: 'naiyan', side: 'left' }, { id: 'nalan', side: 'right', act: 'bounce' }],
    speaker: '奶兰嫣然', text: '我乃云岚宗奶兰嫣然。今日，是来退婚的。让那个废物出来回话！',
    next: 'c3'
  },
  c3: {
    bg: 'bg_home', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'nalan', side: 'right' }],
    speaker: '奶炎', text: '退婚？本少爷奶炎！退婚可以，先把聘礼里的辣条还我！',
    next: 'c4'
  },
  c4: {
    bg: 'bg_home', show: [{ id: 'naiyan', side: 'left' }, { id: 'nalan', side: 'right', act: 'shake' }],
    speaker: '奶兰嫣然', text: '无礼！废物就是废物！云岚宗乃是加玛帝国第一宗门，不是你一个废材能高攀的！三年之后，云岚山巅，你可敢与我一战？',
    next: 'c5_c'
  },
  c5_c: {
    choices: [
      { t: '三十年河东，三十年河西，莫欺奶炎穷！', goto: 'c6a', fx: { douqi: 10, charm: 5 } },
      { t: '三年后？那天本少爷可能要吃席……啊不，是打你！', goto: 'c6b', fx: { fun: 10 } },
      { t: '躲到药老身后：老爷爷，她凶我！', goto: 'c6c', fx: { charm: -5, fun: 5 } }
    ]
  },
  c6a: {
    bg: 'bg_home', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'nalan', side: 'right', act: 'shake' }],
    speaker: '奶炎', text: '三十年河东，三十年河西！莫欺奶炎穷！',
    next: 'c6a2'
  },
  c6a2: {
    bg: 'bg_home', show: [{ id: 'naiyan', side: 'left' }, { id: 'nalan', side: 'right', act: 'shake' }],
    speaker: '奶兰嫣然', text: '好！三年之约，云岚宗见！若你敢不来，就做我云岚宗的看门少爷吧！',
    next: 'c7'
  },
  c6b: {
    bg: 'bg_home', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'nalan', side: 'right', act: 'shake' }],
    speaker: '奶炎', text: '三年后？那天本少爷可能要吃席……啊不，是打你！',
    next: 'c6b2'
  },
  c6b2: {
    bg: 'bg_home', show: [{ id: 'naiyan', side: 'left' }, { id: 'nalan', side: 'right', act: 'shake' }],
    speaker: '奶兰嫣然', text: '你！……哼，狂妄！三年之约，不见不散！',
    next: 'c7'
  },
  c6c: {
    bg: 'bg_home', show: [{ id: 'naiyan', side: 'left' }, { id: 'yaolao', side: 'right', act: 'bounce' }],
    speaker: '药老（奶尘）', text: '咳咳，小丫头，欺我弟子年幼？三年之后，他自会登门。',
    next: 'c6c2'
  },
  c6c2: {
    bg: 'bg_home', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'nalan', side: 'right', act: 'shake' }],
    speaker: '奶兰嫣然', text: '又来一个不知天高地厚的！……好，三年之约，云岚宗见！',
    next: 'c7'
  },
  c7: {
    bg: 'bg_home', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '奶炎', text: '呼——总算把嘴仗打完了。师父，我要变强！我要让全世界都知道：奶炎，惹不起！',
    next: 't1'
  },

  /* ==========================================================
   * 第二章 · 药老特训
   * ========================================================== */
  t1: {
    chapter: '第二章 · 药老特训', bg: 'bg_training', show: [{ id: 'naiyan', side: 'left' }, { id: 'yaolao', side: 'right', act: 'bounce' }],
    speaker: '药老（奶尘）', text: '想变强？老夫给你看两样东西。其一：焚决——老夫偶然获得的诡异功法，比天阶功法还要古怪。它可以进化，但条件是必须吞噬"异火"。',
    next: 't2'
  },
  t2: {
    bg: 'bg_training', show: [{ id: 'naiyan', side: 'left' }, { id: 'yaolao', side: 'right' }],
    speaker: '药老（奶尘）', text: '其二：炼丹之术。炼药师在大陆上地位尊崇，一枚丹药可以买到奶者梦寐以求的资源。',
    next: 't3'
  },
  t3: {
    bg: 'bg_training', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'yaolao', side: 'right' }],
    speaker: '药老（奶尘）', text: '另外，老夫教你玄阶高级斗技"八极崩"——近身搏斗，一拳爆发八次力量叠加，威力惊人。先修炼哪个？',
    next: 't3c'
  },
  t3c: {
    choices: [
      { t: '焚决+八极崩，先把战斗力拉满！', goto: 't4a', fx: { douqi: 15 } },
      { t: '炼丹好玩！我要当炼药师！', goto: 't4b', fx: { douqi: 8, charm: 8 } },
      { t: '能不能边吃辣条边修炼？', goto: 't4c', fx: { fun: 12, douqi: 5 } }
    ]
  },
  t4a: {
    bg: 'bg_training', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'yaolao', side: 'right' }],
    speaker: '奶炎', text: '轰——！奶之气四段！五段！六段！七段！本少爷一年连破四段！',
    next: 't4a2'
  },
  t4a2: {
    bg: 'bg_training', show: [{ id: 'naiyan', side: 'left' }, { id: 'yaolao', side: 'right', act: 'shake' }],
    speaker: '药老（奶尘）', text: '……刚起步就嘚瑟，等你突破奶者再笑吧。不过……你确实天赋卓绝，比老夫预想的快了一倍。',
    next: 't5'
  },
  t4b: {
    bg: 'bg_training', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'yaolao', side: 'right', act: 'bounce' }],
    speaker: '药老（奶尘）', text: '不错！你炼出的第一炉丹药……居然是辣条味的回气丹。老夫活了三百年，头一回见炼药炼出孜然香的。',
    next: 't4b2'
  },
  t4b2: {
    bg: 'bg_training', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'yaolao', side: 'right' }],
    speaker: '奶炎', text: '独一无二！全大陆限定款！师父你也来一根？',
    next: 't5'
  },
  t4c: {
    bg: 'bg_training', show: [{ id: 'naiyan', side: 'left' }, { id: 'yaolao', side: 'right', act: 'shake' }],
    speaker: '药老（奶尘）', text: '修行最忌贪嘴……罢了，你竟真练成了"辣条回气法"，奶气里带着一股孜然味。老夫……服气。',
    next: 't5'
  },
  t5: {
    bg: 'bg_training', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '', text: '一年后，成年仪式。奶炎七段奶气，一招八极崩直接击退了奶家所有挑战者，震惊全场。那些曾经嘲笑他的人，如今连抬头看他的勇气都没有。',
    next: 't6'
  },
  t6: {
    bg: 'bg_training', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'yaolao', side: 'right', act: 'bounce' }],
    speaker: '药老（奶尘）', text: '好徒儿！你已突破奶者，焚决也进化了一级。但窝在乌坦城永远没法成长。迦南学院正在招生，魔兽山脉和塔戈尔沙漠，有你需要的东西。敢去吗？',
    next: 't6c'
  },
  t6c: {
    choices: [
      { t: '敢！本少爷的字典里就没有"怂"字！', goto: 't6x', fx: { douqi: 10 } },
      { t: '字典忘在山下没带来……但还是要去！', goto: 't6x', fx: { fun: 8, douqi: 5 } }
    ]
  },
  t6x: {
    bg: 'bg_training', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'yaolao', side: 'right' }],
    speaker: '药老（奶尘）', text: '嘴硬。行吧，那就让老夫看看——你这点胆子，够不够魔兽塞牙缝。',
    next: 'm1'
  },

  /* ==========================================================
   * 第三章 · 魔兽山脉（紫晶翼狮王）
   * ========================================================== */
  m1: {
    chapter: '第三章 · 魔兽山脉', bg: 'bg_mountain', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '', text: '魔兽山脉，古木参天，妖气弥漫。奶炎第一次独自深入，遇到了他修炼以来最强的对手——',
    next: 'm2'
  },
  m2: {
    bg: 'bg_mountain', show: [{ id: 'naiyan', side: 'left', act: 'shake' }],
    speaker: '奶炎', text: '这股威压……是斗王级魔兽！！',
    next: 'm3'
  },
  m3: {
    bg: 'bg_mountain', show: [{ id: 'naiyan', side: 'left', act: 'shake' }, { id: 'yaolao', side: 'right' }],
    speaker: '药老（奶尘）', text: '紫晶翼狮王！它的紫火正好可以让你的焚决进化！不过……以你现在的实力，硬拼是找死。',
    next: 'm4'
  },
  m4: {
    bg: 'bg_mountain', show: [{ id: 'naiyan', side: 'left' }, { id: 'yaolao', side: 'right', act: 'shake' }],
    speaker: '药老（奶尘）', text: '用八极崩打它的伤口，引它发狂让它自损，然后趁机取它的紫火！记住，你只有一次机会！',
    next: 'm5c'
  },
  m5c: {
    choices: [
      { t: '好！就按师父说的来！', goto: 'm5a', fx: { douqi: 12 } },
      { t: '师父，你能不能直接把它烤了？', goto: 'm5b', fx: { fun: 10 } }
    ]
  },
  m5a: {
    bg: 'bg_mountain', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '', text: '奶炎硬扛了紫晶翼狮王三招，用八极崩狠狠打在它的旧伤上。狮王暴怒，自损一半实力，奶炎趁机吞噬了它的紫火——',
    next: 'm6'
  },
  m5b: {
    bg: 'bg_mountain', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'yaolao', side: 'right', act: 'shake' }],
    speaker: '药老（奶尘）', text: '……你以为老夫是厨子？！行吧，老夫给你搭把手，一次！仅此一次！',
    next: 'm5a'
  },
  m6: {
    bg: 'bg_mountain', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'yaolao', side: 'right' }],
    speaker: '药老（奶尘）', text: '好！焚决进化！从黄阶低级变成黄阶中级！你的奶气也暴涨了一大截！',
    next: 'm7'
  },
  m7: {
    bg: 'bg_mountain', show: [{ id: 'naiyan', side: 'left' }, { id: 'yaolao', side: 'right', act: 'bounce' }],
    speaker: '药老（奶尘）', text: '接下来，塔戈尔大沙漠。那里有一朵真正的异火——青莲地心火，还有一位老熟人在等你。',
    next: 'd1'
  },

  /* ==========================================================
   * 第四章 · 塔戈尔沙漠（美杜莎女王）
   * ========================================================== */
  d1: {
    chapter: '第四章 · 塔戈尔沙漠', bg: 'bg_desert', show: [],
    speaker: '', text: '塔戈尔大沙漠，黄沙漫天，赤日炎炎。蛇人部落的神殿深处，一股恐怖的气息正在酝酿——',
    next: 'd2'
  },
  d2: {
    bg: 'bg_desert', show: [{ id: 'medusa', side: 'right', act: 'bounce' }],
    speaker: '奶杜莎', text: '青莲地心火……本王已等待百年。今日，便是本王突破斗宗之时！',
    next: 'd3'
  },
  d3: {
    bg: 'bg_desert', show: [{ id: 'medusa', side: 'right', act: 'shake' }],
    speaker: '', text: '另一边，加玛帝国的炼药师古河也带人来抢异火。双方大打出手，神殿戒备松懈——',
    next: 'd4'
  },
  d4: {
    bg: 'bg_desert', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '奶炎', text: '师父！机会来了！',
    next: 'd5'
  },
  d5: {
    bg: 'bg_desert', show: [{ id: 'naiyan', side: 'left' }, { id: 'medusa', side: 'right', act: 'shake' }],
    speaker: '奶杜莎', text: '小东西，你敢闯本王的神殿？！……什么？青莲地心火不见了！！',
    next: 'd6c'
  },
  d6c: {
    choices: [
      { t: '火我拿走了！姐姐你好漂亮！', goto: 'd6a', fx: { charm: 10, douqi: 5 } },
      { t: '（卷起火苗就跑，顺便带走沙漠特产辣条）', goto: 'd6b', fx: { fun: 12 } }
    ]
  },
  d6a: {
    bg: 'bg_desert', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'medusa', side: 'right', act: 'bounce' }],
    speaker: '奶杜莎', text: '噗……哈哈哈！数百年来，你还是头一个敢当面夸本王的圆脸团子。火，你拿去吧。记住，你欠本王一个人情。',
    next: 'd7'
  },
  d6b: {
    bg: 'bg_desert', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '', text: '奶炎抱着青莲地心火，在沙漠里滚出一道黄线。奶杜莎盯着远去的黄色背影：这小子……有点意思。',
    next: 'd7'
  },
  d7: {
    bg: 'bg_desert', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'yaolao', side: 'right', act: 'bounce' }],
    speaker: '药老（奶尘）', text: '好徒儿！青莲地心火到手！焚决再次进化——从黄阶中级直接跳到玄阶低级！你的实力，已经是大斗师了！',
    next: 'y1'
  },

  /* ==========================================================
   * 第五章 · 炼药师大会（岩枭身份）
   * ========================================================== */
  y1: {
    chapter: '第五章 · 炼药师大会', bg: 'bg_alchemy', show: [],
    speaker: '', text: '半年后，加玛帝国炼药师大会。一位蒙面的神秘炼药师横空出世——岩枭。',
    next: 'y2'
  },
  y2: {
    bg: 'bg_alchemy', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '', text: '岩枭以精湛的炼药术震惊全场，一路碾压所有对手，最终击败炼药师公会会长，夺得头筹！',
    next: 'y3'
  },
  y3: {
    bg: 'bg_alchemy', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '奶炎', text: '（自言自语）太好了，有了四品炼药师的身份，纳兰家那笔佣金（七幻青灵涎）应该稳了。药老的灵魂力量能恢复了！',
    next: 'y4'
  },
  y4: {
    bg: 'bg_medicine', show: [{ id: 'nalan', side: 'right' }, { id: 'naiyan', side: 'left' }],
    speaker: '奶兰嫣然', text: '岩枭先生！请留步！纳兰家重金聘请，我爷爷被烙毒毒倒……不知您可有解法？',
    next: 'y5c'
  },
  y5c: {
    choices: [
      { t: '能解！但报酬里我要七幻青灵涎。', goto: 'y5a', fx: { douqi: 10, charm: 5 } },
      { t: '（故意不接话，假装高冷）', goto: 'y5b', fx: { charm: 10 } }
    ]
  },
  y5a: {
    bg: 'bg_medicine', show: [{ id: 'nalan', side: 'right' }, { id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '奶兰嫣然', text: '成交！只要能治好我爷爷，什么条件都答应！',
    next: 'y6'
  },
  y5b: {
    bg: 'bg_medicine', show: [{ id: 'nalan', side: 'right', act: 'bounce' }, { id: 'naiyan', side: 'left' }],
    speaker: '奶兰嫣然', text: '岩枭先生……难道是我唐突了？！（脸红）',
    next: 'y6'
  },
  y6: {
    bg: 'bg_medicine', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '', text: '奶炎用青莲地心火的高温成功解了纳兰桀的烙毒。纳兰家上下千恩万谢，奶兰嫣然更是对岩枭——这个神秘炼药师——暗生情愫。',
    next: 'y7'
  },
  y7: {
    bg: 'bg_alchemy', show: [{ id: 'yaolao', side: 'right' }, { id: 'naiyan', side: 'left' }],
    speaker: '药老（奶尘）', text: '好徒儿！七幻青灵涎到手，老夫的灵魂力量恢复了大半！……不过，你的岩枭身份越来越像纸包不住火。三年之约快到了，你准备好了吗？',
    next: 'x1'
  },

  /* ==========================================================
   * 第六章 · 薰儿送别
   * ========================================================== */
  x1: {
    chapter: '第六章 · 薰儿送别', bg: 'bg_xuner', show: [{ id: 'naiyan', side: 'left' }, { id: 'xuner', side: 'right', act: 'bounce' }],
    speaker: '奶薰儿', text: '奶炎哥哥……你真的要去云岚宗吗？三年之约……那可是九死一生。',
    next: 'x1_c'
  },
  x1_c: {
    choices: [
      { t: '等我赢了，给你带云岚宗特产辣条！', goto: 'x2a', fx: { charm: 10 } },
      { t: '薰儿，等我成为奶帝，就让你看到最耀眼的奶炎！', goto: 'x2b', fx: { douqi: 8, charm: 5 } }
    ]
  },
  x2a: {
    bg: 'bg_xuner', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'xuner', side: 'right', act: 'bounce' }],
    speaker: '奶薰儿', text: '噗嗤……好呀，拉钩！一百年不许变！',
    next: 'f1'
  },
  x2b: {
    bg: 'bg_xuner', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'xuner', side: 'right' }],
    speaker: '奶薰儿', text: '嗯！薰儿相信你。到那时，薰儿会站在最高的地方看你。',
    next: 'f1'
  },

  /* ==========================================================
   * 第七章 · 三年之约（云岚宗大战）
   * ========================================================== */
  f1: {
    chapter: '第七章 · 三年之约', bg: 'bg_yunlan', show: [],
    speaker: '', text: '三年后，云岚山巅。云海翻涌，云岚宗数千弟子列阵，三大长老齐至。三年之约，今日了结！',
    next: 'f2'
  },
  f2: {
    bg: 'bg_yunlan', show: [{ id: 'naiyan', side: 'left' }, { id: 'nalan', side: 'right', act: 'bounce' }],
    speaker: '奶兰嫣然', text: '你真的来了。当年那个圆滚滚的小废物……如今气度不凡。废话少说，出手吧！',
    next: 'f3'
  },
  f3: {
    bg: 'bg_yunlan', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'nalan', side: 'right' }],
    speaker: '奶炎', text: '奶兰嫣然！当年被你叫作废物的人，回来了！本少爷奶炎——这一战，为了三年前的尊严！',
    next: 'f4'
  },
  f4: {
    bg: 'bg_yunlan', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'nalan', side: 'right', act: 'bounce' }],
    speaker: '', text: '奶炎率先出手！八极崩直取纳兰嫣然肩头——',
    next: 'f5'
  },
  f5: {
    bg: 'bg_yunlan', show: [{ id: 'naiyan', side: 'left' }, { id: 'nalan', side: 'right', act: 'shake' }],
    speaker: '奶兰嫣然', text: '好！有点东西！……这一拳，我替当年退婚的不礼貌受着！',
    next: 'f6'
  },
  f6: {
    bg: 'bg_yunlan', show: [{ id: 'naiyan', side: 'left' }, { id: 'nalan', side: 'right' }],
    speaker: '', text: '第一回合：纳兰嫣然故意受了这一拳，奶炎也自废一臂表示公平。两人势均力敌。',
    next: 'f7'
  },
  f7: {
    bg: 'bg_yunlan', show: [{ id: 'nalan', side: 'right', act: 'bounce' }],
    speaker: '奶兰嫣然', text: '第二轮！云岚宗绝技——风之极·落日耀！',
    next: 'f8'
  },
  f8: {
    bg: 'bg_yunlan', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '奶炎', text: '焰分噬浪尺！！',
    next: 'f9'
  },
  f9: {
    branch: [
      { min: 65, goto: 'fw1' },
      { min: 45, goto: 'fw4' },
      { goto: 'fl' }
    ]
  },

  /* ---------- 完美线：佛怒火莲 ---------- */
  fw1: {
    bg: 'bg_yunlan', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'nalan', side: 'right' }],
    speaker: '奶炎', text: '（心中）纯力量拼不过……只能动用那招了！青莲地心火，给我出来！',
    next: 'fw2'
  },
  fw2: {
    bg: 'bg_yunlan', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '奶炎', text: '佛怒火莲——绽放！！',
    next: 'fw3'
  },
  fw3: {
    bg: 'bg_yunlan', show: [],
    speaker: '', text: '一朵青色火莲在云海之上轰然盛开！爆炸威力让整座云岚山都在颤抖。',
    next: 'fw3b'
  },
  fw3b: {
    bg: 'bg_yunlan', show: [{ id: 'nalan', side: 'right', act: 'shake' }],
    speaker: '奶兰嫣然', text: '这……这是什么火？！青莲地心火！你竟然……竟然吞噬了异火！！原来你就是岩枭……',
    next: 'fw3c'
  },
  fw3c: {
    bg: 'bg_yunlan', show: [{ id: 'nalan', side: 'right', act: 'shake' }],
    speaker: '', text: '纳兰嫣然力竭倒地，嘴角溢血。三年之约，她输得心服口服。',
    next: 'fw4p'
  },
  fw4p: {
    bg: 'bg_yunlan', show: [{ id: 'nalan', side: 'right', act: 'bounce' }],
    speaker: '奶兰嫣然', text: '三年之约，我输了……云岚宗弟子听着，这一战是我纳兰嫣然个人的事，与宗门无关……',
    next: 'fw5p'
  },
  fw5p: {
    bg: 'bg_yunlan', show: [{ id: 'nalan', side: 'right', act: 'shake' }],
    speaker: '', text: '她缓缓拔剑——三年之约"生死各安天命"，败者自刎。',
    next: 'fw6p'
  },
  fw6p: {
    bg: 'bg_yunlan', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'nalan', side: 'right', act: 'shake' }],
    speaker: '奶炎', text: '住手！！这一战，我赢的是尊严，不是你的命！',
    next: 'fw7p'
  },
  fw7p: {
    bg: 'bg_yunlan', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '', text: '奶炎上前，一掌拍掉嫣然手中的剑，又取出当年的婚约书，当众烧掉！',
    next: 'fw8p'
  },
  fw8p: {
    bg: 'bg_yunlan', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'nalan', side: 'right', act: 'shake' }],
    speaker: '奶炎', text: '从今天起，我奶炎与纳兰家、与云岚宗，再无瓜葛。三年之约，到此了结！',
    next: 'end1'
  },

  /* ---------- 险胜线 ---------- */
  fw4: {
    bg: 'bg_yunlan', show: [{ id: 'naiyan', side: 'left', act: 'shake' }, { id: 'nalan', side: 'right' }],
    speaker: '奶炎', text: '呼……哈……这就是奶师的极限吗……焰分噬浪尺……碎了……',
    next: 'fw5'
  },
  fw5: {
    bg: 'bg_yunlan', show: [{ id: 'naiyan', side: 'left' }, { id: 'yaolao', side: 'right', act: 'bounce' }],
    speaker: '药老（奶尘）', text: '小家伙，用老夫教你的最后一招——辣条回气丹，燃烧！！',
    next: 'fw6'
  },
  fw6: {
    bg: 'bg_yunlan', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'nalan', side: 'right', act: 'shake' }],
    speaker: '奶兰嫣然', text: '这股孜然味的奶气……！好，是我输了。三年之约，你胜了。',
    next: 'end2'
  },

  /* ---------- 搞笑线 ---------- */
  fl: {
    bg: 'bg_yunlan', show: [],
    speaker: '', text: '轰——！奶炎被一掌拍飞，在天上划出一道黄色抛物线……',
    next: 'fl2'
  },
  fl2: {
    bg: 'bg_yunlan', show: [{ id: 'naiyan', side: 'left', act: 'shake' }],
    speaker: '奶炎', text: '师父救命啊——！本少爷要摔成奶炎酥啦——！',
    next: 'fl3'
  },
  fl3: {
    bg: 'bg_yunlan', show: [{ id: 'naiyan', side: 'left' }, { id: 'yaolao', side: 'right', act: 'bounce' }],
    speaker: '药老（奶尘）', text: '咳咳，小丫头，老夫药老（奶尘），可愿讲和？',
    next: 'fl4'
  },
  fl4: {
    bg: 'bg_yunlan', show: [{ id: 'naiyan', side: 'left' }, { id: 'nalan', side: 'right', act: 'shake' }],
    speaker: '奶兰嫣然', text: '药老（奶尘）前辈？！……和、和谈！马上和谈！',
    next: 'end3'
  },

  /* ---------- 三年之约结算 ---------- */
  end1: {
    bg: 'bg_yunlan', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '', text: '青莲火莲惊天下。烧掉休书的那一幕，被云岚宗弟子传了整整三年。奶炎，从此名动加玛帝国。',
    next: 'j1'
  },
  end2: {
    bg: 'bg_yunlan', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '', text: '险胜亦是胜，辣条记首功！云海之上飘着淡淡的孜然香，奶炎扶着膝盖喘了半炷香，然后挺直了腰。',
    next: 'j1'
  },
  end3: {
    bg: 'bg_yunlan', show: [{ id: 'naiyan', side: 'left' }, { id: 'yaolao', side: 'right', act: 'bounce' }],
    speaker: '', text: '靠着"药老（奶尘）弟子"的名号，奶炎在云岚宗白吃白住了三天。临走时，他抹了抹嘴：下一站，本少爷要变强！',
    next: 'j1'
  },

  /* ==========================================================
   * 第八章 · 迦南学院
   * ========================================================== */
  j1: {
    chapter: '第八章 · 迦南学院', bg: 'bg_academy', show: [],
    speaker: '', text: '三年之约后，云岚宗递来客卿之位，加玛帝国皇室许他爵位，奶炎全摇头。他要去的，是大陆第一学府——迦南学院。',
    next: 'j2'
  },
  j2: {
    bg: 'bg_academy', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '奶炎', text: '哇——！这山门比奶家大门高一百倍！师父，这里的食堂管饭吗？',
    next: 'j3'
  },
  j3: {
    bg: 'bg_academy', show: [{ id: 'naiyan', side: 'left' }, { id: 'yaolao', side: 'right', act: 'shake' }],
    speaker: '药老（奶尘）', text: '……你眼里除了吃还能有点别的吗？记住，迦南学院内院，斗灵满地走，斗王多如狗。你要找的"陨落心炎"，就压在天焚炼气塔最底层。',
    next: 'j4'
  },
  j4: {
    bg: 'bg_academy', show: [{ id: 'naiyan', side: 'left' }],
    speaker: '', text: '入学考核。导师随手一探——火属性，大斗师？！满场哗然。这个圆脸少年，看着还没断奶，修为却已经压过半个内院。',
    next: 'j5c'
  },
  j5c: {
    choices: [
      { t: '低调点，装成刚突破斗者的新生。', goto: 'j5a', fx: { charm: 8, douqi: 4 } },
      { t: '高调！本少爷就是来砸场子的！', goto: 'j5b', fx: { douqi: 10, fun: 6 } },
      { t: '先问食堂在哪个方向。', goto: 'j5x', fx: { fun: 12 } }
    ]
  },
  j5x: {
    bg: 'bg_academy', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'yaolao', side: 'right', act: 'shake' }],
    speaker: '药老（奶尘）', text: '……你考核还没开始，先问食堂？老夫这张老脸，今天是彻底不要了。',
    next: 'j6'
  },
  j5a: {
    bg: 'bg_academy', show: [{ id: 'naiyan', side: 'left' }, { id: 'yaolao', side: 'right' }],
    speaker: '药老（奶尘）', text: '不错，懂得藏拙了。木秀于林，风必摧之——尤其你现在还背着异火的秘密。',
    next: 'j6'
  },
  j5b: {
    bg: 'bg_academy', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '', text: '奶炎当众一掌拍碎了考核石碑。全场死寂三息，随后爆发出震耳的欢呼——"内院要变天了！"',
    next: 'j6'
  },
  j6: {
    bg: 'bg_inner', show: [],
    speaker: '', text: '内院，天焚炼气塔。塔分九层，越往下火焰越烈。塔底，封印着一朵暴走百年的异火——陨落心炎。',
    next: 'j7'
  },
  j7: {
    bg: 'bg_inner', show: [{ id: 'naiyan', side: 'left', act: 'shake' }],
    speaker: '奶炎', text: '这火……比我体内的青莲地心火还暴躁！隔着八层楼都能感觉到它在撞封印！',
    next: 'j8'
  },
  j8: {
    bg: 'bg_inner', show: [{ id: 'naiyan', side: 'left' }, { id: 'yaolao', side: 'right' }],
    speaker: '药老（奶尘）', text: '陨落心炎，异火榜第十四。它被镇压百年，早已生出灵智。想吞它，硬抢不行——得先让它"服"你。',
    next: 'j9c'
  },
  j9c: {
    choices: [
      { t: '那就下去，跟它讲道理。', goto: 'j9a', fx: { douqi: 6, charm: 6 } },
      { t: '讲什么道理，直接吞！', goto: 'j9b', fx: { douqi: 12, fun: 4 } },
      { t: '师父，你先下去探探路？', goto: 'j9x', fx: { fun: 10 } }
    ]
  },
  j9x: {
    bg: 'bg_inner', show: [{ id: 'naiyan', side: 'left' }, { id: 'yaolao', side: 'right', act: 'shake' }],
    speaker: '药老（奶尘）', text: '让师父先去喂火？好徒弟！老夫当年真是看错你了……（话虽如此，他还是先下去了）',
    next: 'yx1'
  },
  j9a: {
    bg: 'bg_inner', show: [{ id: 'naiyan', side: 'left' }, { id: 'yaolao', side: 'right', act: 'bounce' }],
    speaker: '药老（奶尘）', text: '……跟一团火讲道理？罢了，你身上那股"不讲理"的奶气，说不定真能镇住它。去吧。',
    next: 'yx1'
  },
  j9b: {
    bg: 'bg_inner', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'yaolao', side: 'right', act: 'shake' }],
    speaker: '药老（奶尘）', text: '莽夫！……不过话说回来，当年老夫收你，看中的就是这股莽劲。走，老夫替你压阵。',
    next: 'yx1'
  },

  /* ==========================================================
   * 第九章 · 陨落心炎
   * ========================================================== */
  yx1: {
    chapter: '第九章 · 陨落心炎', bg: 'bg_inner', show: [],
    speaker: '', text: '塔底。赤红火海翻涌，一头由火焰凝成的巨蟒盘踞其中，双瞳如两轮落日——陨落心炎的本体。',
    next: 'yx2'
  },
  yx2: {
    bg: 'bg_inner', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '奶炎', text: '好家伙，还会变身？那本少爷就陪你玩到底！',
    next: 'yx3'
  },
  yx3: {
    bg: 'bg_inner', show: [{ id: 'naiyan', side: 'left' }],
    speaker: '', text: '奶炎以青莲地心火护住全身，一步步踏进火海。脚下的石板，被烧成了流动的岩浆。',
    next: 'yx4'
  },
  yx4: {
    bg: 'bg_inner', show: [{ id: 'naiyan', side: 'left' }, { id: 'yaolao', side: 'right', act: 'shake' }],
    speaker: '药老（奶尘）', text: '徒儿！两种异火相冲，稍有不慎就是爆体而亡！记住焚决的口诀——不是压制，是"引导"！',
    next: 'yx5c'
  },
  yx5c: {
    choices: [
      { t: '用焚决引导，慢慢炼化。', goto: 'yx5a', fx: { douqi: 14, charm: 4 } },
      { t: '佛怒火莲压服它！', goto: 'yx5b', fx: { douqi: 16, fun: 6 } }
    ]
  },
  yx5a: {
    bg: 'bg_inner', show: [{ id: 'naiyan', side: 'left' }],
    speaker: '', text: '奶炎盘膝而坐，一缕缕引导赤红火焰顺着经脉游走。青莲与陨落心炎在他体内缓慢交融。',
    next: 'yx6'
  },
  yx5b: {
    bg: 'bg_inner', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '奶炎', text: '青莲为芯，紫火为瓣——佛怒火莲！！给我——压！！',
    next: 'yx6'
  },
  yx6: {
    bg: 'bg_inner', show: [{ id: 'naiyan', side: 'left', act: 'shake' }],
    speaker: '', text: '赤红火焰顺着经脉涌入体内，与青色火莲狠狠撞在一起！奶炎全身爆出紫金色的光。',
    next: 'yx7'
  },
  yx7: {
    bg: 'bg_inner', show: [{ id: 'naiyan', side: 'left', act: 'shake' }],
    speaker: '奶炎', text: '啊啊啊——！！给我……臣服！！',
    next: 'yx8'
  },
  yx8: {
    bg: 'bg_inner', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'yaolao', side: 'right', act: 'bounce' }],
    speaker: '药老（奶尘）', text: '成了！焚决进化——玄阶中级！你的修为……斗王！二十岁的斗王！整个加玛帝国都要抖三抖！',
    next: 'yx9'
  },
  yx9: {
    bg: 'bg_inner', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '奶炎', text: '斗王！本少爷终于不是那个"废物少爷"了！师父，我要吃三碗饭庆祝！',
    next: 'yx10'
  },
  yx10: {
    bg: 'bg_inner', show: [{ id: 'naiyan', side: 'left' }, { id: 'yaolao', side: 'right', act: 'shake' }],
    speaker: '药老（奶尘）', text: '……先别急着吃。黑角域传来消息——那个叛徒，出现了。',
    next: 'h1'
  },

  /* ==========================================================
   * 第九章 · 黑角域·韩枫
   * ========================================================== */
  h1: {
    chapter: '第十章 · 黑角域·韩枫', bg: 'bg_blackcorner', show: [],
    speaker: '', text: '黑角域，无主之地，强者为王。枫城城主韩枫，六品炼药师，人称"药皇"，一手海心焰烧穿半座黑角域。',
    next: 'h2'
  },
  h2: {
    bg: 'bg_blackcorner', show: [{ id: 'yaolao', side: 'right', act: 'shake' }],
    speaker: '药老（奶尘）', text: '韩枫……这个畜生！当年老夫把他从雪地里捡回来，教他识字、炼药，他却为了骨灵冷火，在老夫背后捅了一刀！',
    next: 'h3'
  },
  h3: {
    bg: 'bg_blackcorner', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'yaolao', side: 'right' }],
    speaker: '奶炎', text: '师父，就是他把您害成这样的？那今天，徒儿替您把这笔账讨回来。',
    next: 'h4'
  },
  h4: {
    bg: 'bg_blackcorner', show: [{ id: 'naiyan', side: 'left' }, { id: 'hanfeng', side: 'right', act: 'bounce' }],
    speaker: '韩枫', text: '哦？哪儿来的圆脸小胖子，也敢在枫城撒野？是来送死，还是来送辣条？',
    next: 'h5'
  },
  h5: {
    bg: 'bg_blackcorner', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'hanfeng', side: 'right' }],
    speaker: '奶炎', text: '奶炎。来取你狗命的。顺便，替师父问一句：这十几年，你晚上睡得着吗？',
    next: 'h6'
  },
  h6: {
    bg: 'bg_blackcorner', show: [{ id: 'hanfeng', side: 'right', act: 'shake' }],
    speaker: '韩枫', text: '哈哈哈！就凭你？（脸色骤变）等等……你身上那股火——青莲地心火？！药尘那个老东西，还活着？',
    next: 'h7c'
  },
  h7c: {
    choices: [
      { t: '佛怒火莲，一击定胜负。', goto: 'h7a', fx: { douqi: 12 } },
      { t: '先嘴炮：师父让我带句话给你。', goto: 'h7b', fx: { charm: 10, fun: 6 } }
    ]
  },
  h7a: {
    bg: 'bg_blackcorner', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '', text: '奶炎双掌一合，青莲与陨落心炎同时腾起，一朵双色火莲在掌心缓缓成形。',
    next: 'h8'
  },
  h7b: {
    bg: 'bg_blackcorner', show: [{ id: 'naiyan', side: 'left' }, { id: 'hanfeng', side: 'right', act: 'shake' }],
    speaker: '奶炎', text: '师父说：他这辈子最后悔的，不是被你背叛，是那天没让你冻死在雪地里。',
    next: 'h8'
  },
  h8: {
    bg: 'bg_blackcorner', show: [{ id: 'naiyan', side: 'left' }, { id: 'hanfeng', side: 'right' }],
    speaker: '', text: '韩枫祭出海心焰，蓝紫色的火焰与双色火莲在半空相撞。枫城上空，炸开一片燃烧的火云。',
    next: 'h9'
  },
  h9: {
    bg: 'bg_blackcorner', show: [{ id: 'hanfeng', side: 'right', act: 'shake' }],
    speaker: '韩枫', text: '不可能……你明明只是斗王！怎么可能挡得住六品炼药师的全力一击！！',
    next: 'h10'
  },
  h10: {
    bg: 'bg_blackcorner', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'hanfeng', side: 'right', act: 'shake' }],
    speaker: '奶炎', text: '斗王怎么了？本少爷的斗王，是带孜然味的！佛怒火莲——绽放！',
    next: 'h11'
  },
  h11: {
    bg: 'bg_blackcorner', show: [{ id: 'hanfeng', side: 'right', act: 'shake' }],
    speaker: '', text: '火莲轰然炸开。韩枫的护体斗气寸寸碎裂，整个人被掀飞出去，重重砸进枫城的城墙里。',
    next: 'h12'
  },
  h12: {
    bg: 'bg_blackcorner', show: [{ id: 'hanfeng', side: 'right' }],
    speaker: '韩枫', text: '饶……饶命……我背后是魂殿！你杀了我，魂殿绝不会放过你……他们已经盯上你身上的异火了！',
    next: 'h13'
  },
  h13: {
    bg: 'bg_blackcorner', show: [{ id: 'naiyan', side: 'left' }, { id: 'yaolao', side: 'right', act: 'shake' }],
    speaker: '药老（奶尘）', text: '魂殿……（长久沉默）徒儿，留他一口气。老夫要问清楚——他们为什么找上你。',
    next: 'h14'
  },
  h14: {
    bg: 'bg_blackcorner', show: [{ id: 'naiyan', side: 'left' }, { id: 'yaolao', side: 'right' }],
    speaker: '药老（奶尘）', text: '问出来了。魂殿在收集大陆上所有异火……而他们下一个目标，是云岚宗。徒儿，云山出关了。',
    next: 'e1'
  },

  /* ==========================================================
   * 第十一章 · 二上云岚宗
   * ========================================================== */
  e1: {
    chapter: '第十一章 · 二上云岚宗', bg: 'bg_yunlan2', show: [],
    speaker: '', text: '云岚宗，大殿。闭关多年的上任宗主云山，破关而出。斗宗之威，压得满殿弟子不敢抬头。',
    next: 'e2'
  },
  e2: {
    bg: 'bg_yunlan2', show: [{ id: 'yunshan', side: 'right', act: 'bounce' }],
    speaker: '云山', text: '何人伤我云岚宗弟子，还敢在我山门前放肆？报上名来。',
    next: 'e3'
  },
  e3: {
    bg: 'bg_yunlan2', show: [{ id: 'naiyan', side: 'left' }, { id: 'yunshan', side: 'right' }],
    speaker: '奶炎', text: '奶炎。云山前辈，三年之约已了，我与云岚宗两清。今日前来，只是想提醒一句——魂殿盯上你们了。',
    next: 'e4'
  },
  e4: {
    bg: 'bg_yunlan2', show: [{ id: 'yunshan', side: 'right', act: 'shake' }],
    speaker: '云山', text: '两清？（冷笑）你伤我宗门颜面，夺我弟子婚约，如今还想拿魂殿来吓唬老夫？留下异火，饶你不死。',
    next: 'e5c'
  },
  e5c: {
    choices: [
      { t: '据理力争：我是来帮忙的。', goto: 'e5a', fx: { charm: 8, douqi: 4 } },
      { t: '那就打！本少爷今天不讲道理。', goto: 'e5b', fx: { douqi: 12 } }
    ]
  },
  e5a: {
    bg: 'bg_yunlan2', show: [{ id: 'naiyan', side: 'left' }, { id: 'yunshan', side: 'right' }],
    speaker: '云山', text: '帮忙？凭你一个斗王？（拂袖）老夫活了这么多年，头一次见有人把"抢异火"说得这么理直气壮。',
    next: 'e6'
  },
  e5b: {
    bg: 'bg_yunlan2', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'yunshan', side: 'right', act: 'shake' }],
    speaker: '奶炎', text: '道理讲不通，那就用拳头讲！',
    next: 'e6'
  },
  e6: {
    bg: 'bg_yunlan2', show: [{ id: 'naiyan', side: 'left' }, { id: 'yaolao', side: 'right', act: 'bounce' }],
    speaker: '药老（奶尘）', text: '云山！欺负小辈算什么本事？要打，冲老夫来！',
    next: 'e7'
  },
  e7: {
    bg: 'bg_yunlan2', show: [{ id: 'yunshan', side: 'right', act: 'bounce' }],
    speaker: '云山', text: '药尘？原来你没死……正好。当年你压我一头，今日，老夫连本带利讨回来。',
    next: 'e8'
  },
  e8: {
    bg: 'bg_yunlan2', show: [],
    speaker: '', text: '就在此时，大殿穹顶骤然裂开。一道黑袍身影，裹着浓重的死气，缓缓落下。',
    next: 'e9'
  },
  e9: {
    bg: 'bg_yunlan2', show: [{ id: 'hundian', side: 'right', act: 'bounce' }],
    speaker: '魂殿使者', text: '药尘，魂殿找了你很多年。今日，随我走吧。至于这朵异火——稍后再取。',
    next: 'e10'
  },
  e10: {
    bg: 'bg_yunlan2', show: [{ id: 'naiyan', side: 'left', act: 'shake' }],
    speaker: '奶炎', text: '放开我师父！！',
    next: 'e11'
  },
  e11: {
    bg: 'bg_yunlan2', show: [],
    speaker: '', text: '黑袍人一挥手，黑色锁链破空而出，将药老的灵魂生生缚住。奶炎拼命冲上去，却被云山一掌拍落山崖。',
    next: 'e12'
  },
  e12: {
    bg: 'bg_yunlan2', show: [{ id: 'naiyan', side: 'left', act: 'shake' }],
    speaker: '奶炎', text: '师父——！！',
    next: 'e13'
  },
  e13: {
    bg: 'bg_yunlan2', show: [{ id: 'naiyan', side: 'left' }],
    speaker: '', text: '云海翻涌，少年的吼声被风声吞没。那一夜，奶炎跪在山下，跪了整整一夜。',
    next: 'e14'
  },
  e14: {
    bg: 'bg_yunlan2', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '奶炎', text: '我一定会把你救回来。哪怕……踏平整个魂殿。',
    next: 'z1'
  },

  /* ==========================================================
   * 第十二章 · 中州·魂殿
   * ========================================================== */
  z1: {
    chapter: '第十二章 · 中州·魂殿', bg: 'bg_zhongzhou', show: [],
    speaker: '', text: '三年后。中州，丹塔。一个戴银色面具的年轻炼药师横扫丹会，夺得丹塔冠军——名号"岩枭"，再次震动大陆。',
    next: 'z2'
  },
  z2: {
    bg: 'bg_zhongzhou', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '奶炎', text: '（摘下面具）师父，徒儿来了。这三年，我一口辣条都没舍得吃，全换成了修炼资源。',
    next: 'z3'
  },
  z3: {
    bg: 'bg_zhongzhou', show: [{ id: 'naiyan', side: 'left' }, { id: 'xuner', side: 'right', act: 'bounce' }],
    speaker: '奶薰儿', text: '奶炎哥哥！我查到了——魂殿在中州的分殿，就在落魂涧底。我陪你一起去。',
    next: 'z4c'
  },
  z4c: {
    choices: [
      { t: '太危险，薰儿你在外面等我。', goto: 'z4a', fx: { charm: 12 } },
      { t: '一起！谁也别想拦我们！', goto: 'z4b', fx: { douqi: 12, charm: 6 } }
    ]
  },
  z4a: {
    bg: 'bg_zhongzhou', show: [{ id: 'naiyan', side: 'left' }, { id: 'xuner', side: 'right', act: 'shake' }],
    speaker: '奶薰儿', text: '……你每次都这样。（把玉佩塞进他手里）那这个戴上。你要是敢死在里面，我就把整个魂殿拆了。',
    next: 'z5'
  },
  z4b: {
    bg: 'bg_zhongzhou', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'xuner', side: 'right', act: 'bounce' }],
    speaker: '奶薰儿', text: '嗯！（握拳）这一次，薰儿不会再只是站在原地看着你了。',
    next: 'z5'
  },
  z5: {
    bg: 'bg_hundian', show: [],
    speaker: '', text: '落魂涧底，魂殿分殿。阴风阵阵，白骨为阶，殿中悬着无数黑色的锁链，每一根都锁着一缕魂魄。',
    next: 'z6'
  },
  z6: {
    bg: 'bg_hundian', show: [{ id: 'hundian', side: 'right', act: 'bounce' }],
    speaker: '魂殿使者', text: '区区斗宗，也敢闯魂殿？小子，你师父的魂魄，就在这些锁链里——你救得走吗？',
    next: 'z7'
  },
  z7: {
    bg: 'bg_hundian', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '奶炎', text: '我是来带我师父回家的。',
    next: 'z8'
  },
  z8: {
    bg: 'bg_hundian', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '', text: '青莲地心火、陨落心炎、骨灵冷火——三火齐出！一朵三色火莲在魂殿上空缓缓盛开，整座大殿都在颤抖。',
    next: 'z9'
  },
  z9: {
    bg: 'bg_hundian', show: [],
    speaker: '', text: '轰——！火光冲天，白骨成灰，魂殿分殿在一声闷响中塌了半边。废墟之中，一道虚弱的灵魂缓缓浮现。',
    next: 'z10'
  },
  z10: {
    bg: 'bg_hundian', show: [{ id: 'yaolao', side: 'right', act: 'bounce' }],
    speaker: '药老（奶尘）', text: '徒儿……三年不见，你竟然……长这么大了。',
    next: 'z11'
  },
  z11: {
    bg: 'bg_hundian', show: [{ id: 'naiyan', side: 'left', act: 'shake' }, { id: 'yaolao', side: 'right' }],
    speaker: '奶炎', text: '师父，我来晚了。',
    next: 'z12'
  },
  z12: {
    bg: 'bg_hundian', show: [{ id: 'naiyan', side: 'left' }, { id: 'yaolao', side: 'right', act: 'bounce' }],
    speaker: '药老（奶尘）', text: '不晚。正好——赶上你成帝。',
    next: 'z13'
  },
  z13: {
    bg: 'bg_hundian', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '', text: '那一刻，天地间的奶气疯狂涌动，九彩云霞自四面八方汇聚于奶炎头顶。整个中州，都看见了那道冲天的光柱。',
    next: 'z14'
  },
  z14: {
    branch: [
      { min: 95, goto: 'zend1' },
      { min: 70, goto: 'zend2' },
      { goto: 'zend3' }
    ]
  },
  zend1: {
    bg: 'bg_hundian', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'yaolao', side: 'right' }],
    speaker: '', text: '魂殿分殿在火光中塌了半边。奶炎背着师父走出废墟，九彩云霞一路跟着他，像在给他撑伞。',
    next: 'xs1'
  },
  zend2: {
    bg: 'bg_hundian', show: [{ id: 'naiyan', side: 'left' }, { id: 'yaolao', side: 'right' }],
    speaker: '', text: '分殿烧成灰，药老的魂魄终于脱了锁链。师徒俩坐在废墟上喘气，谁都没说话，只是笑。',
    next: 'xs1'
  },
  zend3: {
    bg: 'bg_hundian', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'yaolao', side: 'right', act: 'shake' }],
    speaker: '', text: '三色火莲顺手烤熟了他随身带的一百串辣条。药老一边吃一边骂，骂完又问：还有吗？',
    next: 'xs1'
  },

  /* ==========================================================
   * 第十三章 · 星陨阁
   * ========================================================== */
  xs1: {
    chapter: '第十三章 · 星陨阁', bg: 'bg_xingyun', show: [],
    speaker: '', text: '中州三大势力之一，星陨阁。百年前由药尘一手创立，如今只剩残阁断柱，悬在云海之上。',
    next: 'xs2'
  },
  xs2: {
    bg: 'bg_xingyun', show: [{ id: 'naiyan', side: 'left' }, { id: 'yaolao', side: 'right' }],
    speaker: '药老（奶尘）', text: '老夫的肉身毁了十几年，如今灵魂归位，也该重铸一具了。星陨阁的丹房，还留着半座。',
    next: 'xs3'
  },
  xs3: {
    bg: 'bg_xingyun', show: [{ id: 'yaolao', side: 'right', act: 'bounce' }],
    speaker: '', text: '七品丹药"生骨融血丹"入炉。三日三夜，丹香冲霄。丹成之时，药老重新有了手、有了脚、有了心跳。',
    next: 'xs4'
  },
  xs4: {
    bg: 'bg_xingyun', show: [{ id: 'yaolao', side: 'right', act: 'bounce' }],
    speaker: '药老（奶尘）', text: '哈哈哈！老夫又有手有脚了！（摸脸）……这张脸，怎么还是这么老？',
    next: 'xs5'
  },
  xs5: {
    bg: 'bg_xingyun', show: [{ id: 'naiyan', side: 'left' }, { id: 'yaolao', side: 'right' }],
    speaker: '奶炎', text: '师父，您本来就很老啊。',
    next: 'xs6'
  },
  xs6: {
    bg: 'bg_xingyun', show: [{ id: 'naiyan', side: 'left', act: 'shake' }, { id: 'yaolao', side: 'right', act: 'shake' }],
    speaker: '药老（奶尘）', text: '孽徒！老夫今日就清理门户！',
    next: 'xs7'
  },
  xs7: {
    bg: 'bg_xingyun', show: [{ id: 'naiyan', side: 'left' }, { id: 'yaolao', side: 'right' }],
    speaker: '', text: '半月后，星陨阁重开山门。药尘重掌阁主之位，奶炎被封为少阁主。这个消息，震动了整个中州。',
    next: 'xs8c'
  },
  xs8c: {
    choices: [
      { t: '闭关修炼，先把斗尊坐稳。', goto: 'xs8a', fx: { douqi: 14, charm: 4 } },
      { t: '游历中州，多认识些朋友。', goto: 'xs8b', fx: { charm: 12, douqi: 6 } }
    ]
  },
  xs8a: {
    bg: 'bg_xingyun', show: [{ id: 'naiyan', side: 'left' }],
    speaker: '', text: '奶炎把自己关进星陨阁的星阵里，一坐就是三个月。星辉入体，斗气如江河般在经脉中奔涌。',
    next: 'xs9'
  },
  xs8b: {
    bg: 'bg_xingyun', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '', text: '奶炎一路游历，交了不少朋友，也顺手拆了三个魂殿据点。中州人给他起了个新外号：奶阁主。',
    next: 'xs9'
  },
  xs9: {
    bg: 'bg_xingyun', show: [{ id: 'naiyan', side: 'left' }],
    speaker: '奶炎', text: '斗尊……还不够。魂殿能抓走师父一次，就能抓第二次。我得走到更高的地方去。',
    next: 'xs10'
  },
  xs10: {
    bg: 'bg_xingyun', show: [{ id: 'naiyan', side: 'left' }, { id: 'xuner', side: 'right', act: 'bounce' }],
    speaker: '奶薰儿', text: '奶炎哥哥……古族来人了。他们说要接我回去。',
    next: 'dz1'
  },

  /* ==========================================================
   * 第十四章 · 丹塔·药族
   * ========================================================== */
  dz1: {
    chapter: '第十四章 · 丹塔·药族', bg: 'bg_zhongzhou', show: [],
    speaker: '', text: '丹塔大会。中州炼药师云集，塔前广场人山人海。奶炎以八品炼药师的身份，登上了最中央的高台。',
    next: 'dz2'
  },
  dz2: {
    bg: 'bg_zhongzhou', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '奶炎', text: '八品丹药，九转还魂丹——出炉！',
    next: 'dz3'
  },
  dz3: {
    bg: 'bg_zhongzhou', show: [{ id: 'naiyan', side: 'left' }],
    speaker: '', text: '全场沸腾。可就在丹香冲上云霄的那一瞬，天际骤然暗了下来。',
    next: 'dz4'
  },
  dz4: {
    bg: 'bg_zhongzhou', show: [{ id: 'hundian', side: 'right', act: 'bounce' }],
    speaker: '魂殿使者', text: '药族……今日，灭族。',
    next: 'dz5'
  },
  dz5: {
    bg: 'bg_zhongzhou', show: [{ id: 'naiyan', side: 'left', act: 'shake' }, { id: 'hundian', side: 'right' }],
    speaker: '奶炎', text: '你们敢！',
    next: 'dz6c'
  },
  dz6c: {
    choices: [
      { t: '立刻驰援药族。', goto: 'dz6a', fx: { douqi: 10, charm: 6 } },
      { t: '先护住丹塔众人，再追。', goto: 'dz6b', fx: { charm: 12, douqi: 6 } }
    ]
  },
  dz6a: {
    bg: 'bg_zhongzhou', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '奶炎', text: '药族是师父的根！我先走一步！',
    next: 'dz7'
  },
  dz6b: {
    bg: 'bg_zhongzhou', show: [{ id: 'naiyan', side: 'left' }],
    speaker: '奶炎', text: '所有人退到塔里！丹塔大阵，起——！',
    next: 'dz7'
  },
  dz7: {
    bg: 'bg_yaozu', show: [],
    speaker: '', text: '药族山谷。药园成了焦土，千年药田被黑雾吞没。魂殿所过之处，寸草不生。',
    next: 'dz8'
  },
  dz8: {
    bg: 'bg_yaozu', show: [{ id: 'naiyan', side: 'left', act: 'shake' }],
    speaker: '奶炎', text: '……来晚了。',
    next: 'dz9'
  },
  dz9: {
    bg: 'bg_yaozu', show: [{ id: 'huntiandi', side: 'right', act: 'bounce' }],
    speaker: '魂天帝', text: '不晚。刚好，让你亲眼看看——什么叫"帝"。',
    next: 'dz10'
  },
  dz10: {
    bg: 'bg_yaozu', show: [],
    speaker: '', text: '一道黑光自天而降。奶炎连火莲都没来得及凝出，就被生生轰进山壁，砸穿了整座山峰。',
    next: 'dz11'
  },
  dz11: {
    bg: 'bg_yaozu', show: [{ id: 'naiyan', side: 'left', act: 'shake' }],
    speaker: '奶炎', text: '这就是……斗帝？',
    next: 'gz1'
  },

  /* ==========================================================
   * 第十五章 · 古族·薰儿
   * ========================================================== */
  gz1: {
    chapter: '第十五章 · 古族·薰儿', bg: 'bg_guzu', show: [],
    speaker: '', text: '古族，远古八族之首。薰儿站在祭坛中央，脚下的古纹流转了千年。',
    next: 'gz2'
  },
  gz2: {
    bg: 'bg_guzu', show: [{ id: 'xuner', side: 'right' }],
    speaker: '奶薰儿', text: '奶炎哥哥，对不起，我一直没告诉你——我是古族的人。',
    next: 'gz3'
  },
  gz3: {
    bg: 'bg_guzu', show: [{ id: 'naiyan', side: 'left' }, { id: 'xuner', side: 'right' }],
    speaker: '奶炎', text: '我早就知道了。你每次偷偷帮我，都露馅。',
    next: 'gz4'
  },
  gz4: {
    bg: 'bg_guzu', show: [{ id: 'xuner', side: 'right', act: 'shake' }],
    speaker: '奶薰儿', text: '……那你还装作不知道？',
    next: 'gz5'
  },
  gz5: {
    bg: 'bg_guzu', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'xuner', side: 'right' }],
    speaker: '奶炎', text: '因为不管你是什么族的，你都是薰儿啊。',
    next: 'gz6'
  },
  gz6: {
    bg: 'bg_guzu', show: [{ id: 'naiyan', side: 'left' }],
    speaker: '', text: '古族族长缓步而来，苍老的声音在大殿中回荡：交出陀舍古帝玉，否则，古族也保不住你。',
    next: 'gz7c'
  },
  gz7c: {
    choices: [
      { t: '交出去，先保住性命。', goto: 'gz7a', fx: { charm: 8 } },
      { t: '不交。我的路，自己走。', goto: 'gz7b', fx: { douqi: 14, charm: 6 } }
    ]
  },
  gz7a: {
    bg: 'bg_guzu', show: [{ id: 'naiyan', side: 'left' }, { id: 'xuner', side: 'right' }],
    speaker: '奶薰儿', text: '（小声）奶炎哥哥……古玉不是死物，它认主的。你越怕，它越不说话。',
    next: 'gz8'
  },
  gz7b: {
    bg: 'bg_guzu', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '奶炎', text: '这玉是我自己挣来的。想拿，先问问我的火莲答不答应。',
    next: 'gz8'
  },
  gz8: {
    bg: 'bg_guzu', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '', text: '古玉在奶炎掌心骤然发烫。玉中，一道沉睡万年的残魂缓缓睁开了眼。',
    next: 'gz9'
  },
  gz9: {
    bg: 'bg_guzu', show: [],
    speaker: '', text: '祭坛轰然裂开，一道通往地底的古老石阶现出。那是陀舍古帝留下的洞府——斗气大陆最后的秘密。',
    next: 'gz10'
  },
  gz10: {
    bg: 'bg_guzu', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '奶炎', text: '走！成帝的路，我自己去闯。',
    next: 'df1'
  },

  /* ==========================================================
   * 第十六章 · 陀舍古帝洞府
   * ========================================================== */
  df1: {
    chapter: '第十六章 · 陀舍古帝洞府', bg: 'bg_dongfu', show: [],
    speaker: '', text: '洞府深处，异火如星河倒悬。万年以来，所有被吞噬的异火，都在这条火河里静静地烧。',
    next: 'df2'
  },
  df2: {
    bg: 'bg_dongfu', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '奶炎', text: '三种异火……还不够。这里有一整条火河！',
    next: 'df3'
  },
  df3: {
    bg: 'bg_dongfu', show: [{ id: 'naiyan', side: 'left' }],
    speaker: '', text: '奶炎纵身跃入火河。焚决疯狂运转，第四种、第五种、第六种……异火像认主一样，一层层缠上他的身体。',
    next: 'df4'
  },
  df4: {
    bg: 'bg_dongfu', show: [{ id: 'naiyan', side: 'left', act: 'shake' }],
    speaker: '奶炎', text: '啊啊啊——！！',
    next: 'df5'
  },
  df5: {
    bg: 'bg_dongfu', show: [],
    speaker: '', text: '就在此时，洞府穹顶崩塌。黑雾灌入，魂天帝追了进来。',
    next: 'df6'
  },
  df6: {
    bg: 'bg_dongfu', show: [{ id: 'huntiandi', side: 'right', act: 'bounce' }],
    speaker: '魂天帝', text: '小子，把古帝传承交出来。本帝可以留你全尸。',
    next: 'df7'
  },
  df7: {
    bg: 'bg_dongfu', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'huntiandi', side: 'right' }],
    speaker: '奶炎', text: '全尸？本少爷要的是——整条命！',
    next: 'df8'
  },
  df8: {
    bg: 'bg_dongfu', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '', text: '火河倒卷。九色异火在他身后凝成一朵遮天火莲。那一刻，洞府里的每一块古碑，都亮了起来。',
    next: 'fz1'
  },

  /* ==========================================================
   * 第十七章 · 双帝之战
   * ========================================================== */
  fz1: {
    chapter: '第十七章 · 双帝之战', bg: 'bg_final', show: [],
    speaker: '', text: '天空裂开一道口子。双帝对峙，中州千万人抬头仰望，连呼吸都不敢出声。',
    next: 'fz2'
  },
  fz2: {
    bg: 'bg_final', show: [{ id: 'huntiandi', side: 'right', act: 'bounce' }],
    speaker: '魂天帝', text: '区区新晋斗帝，也敢与本帝争锋？',
    next: 'fz3'
  },
  fz3: {
    bg: 'bg_final', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'huntiandi', side: 'right' }],
    speaker: '奶炎', text: '我不是来争锋的。我是来收账的——药族的账、星陨阁的账，还有我师父那十几年的账。',
    next: 'fz4'
  },
  fz4: {
    bg: 'bg_final', show: [],
    speaker: '', text: '双帝一击。中州大地裂开千里，云海被掀成两半，日月在天上同时亮了起来。',
    next: 'fz5c'
  },
  fz5c: {
    choices: [
      { t: '九火齐出，正面硬拼。', goto: 'fz5a', fx: { douqi: 16 } },
      { t: '引他入阵，以巧破力。', goto: 'fz5b', fx: { douqi: 12, charm: 8 } }
    ]
  },
  fz5a: {
    bg: 'bg_final', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '奶炎', text: '九种异火，一朵莲。够不够？',
    next: 'fz6'
  },
  fz5b: {
    bg: 'bg_final', show: [{ id: 'naiyan', side: 'left' }],
    speaker: '奶炎', text: '你打了半天，都没发现脚下是什么吗？整座中州，都是我的丹阵。',
    next: 'fz6'
  },
  fz6: {
    bg: 'bg_final', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '奶炎', text: '佛怒火莲——九色版！',
    next: 'fz7'
  },
  fz7: {
    bg: 'bg_final', show: [],
    speaker: '', text: '九色火莲升空，照亮了整个中州。魂天帝的黑光，被一寸一寸地烧穿。',
    next: 'fz8'
  },
  fz8: {
    bg: 'bg_final', show: [{ id: 'huntiandi', side: 'right', act: 'shake' }],
    speaker: '魂天帝', text: '不可能……本帝……不会败……',
    next: 'fz9'
  },
  fz9: {
    bg: 'bg_final', show: [],
    speaker: '', text: '黑光散尽。云开日出。中州第一次这么多年来，安静得能听见风声。',
    next: 'fz10'
  },
  fz10: {
    branch: [
      { min: 95, goto: 'fend1' },
      { min: 70, goto: 'fend2' },
      { goto: 'fend3' }
    ]
  },

  /* ---------- 双帝之战结算 ---------- */
  fend1: {
    bg: 'bg_final', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '', text: '九色火莲焚尽黑光。中州万里无云，奶炎把火莲收成一颗小火苗，塞进口袋。这一战，成了传说。',
    next: 'ph1'
  },
  fend2: {
    bg: 'bg_final', show: [{ id: 'naiyan', side: 'left' }],
    speaker: '', text: '魂天帝败了，奶炎也脱了力，从天上直直掉下来，正好砸进星陨阁的药田。药老一边骂一边给他喂丹。',
    next: 'ph1'
  },
  fend3: {
    bg: 'bg_final', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'yaolao', side: 'right', act: 'shake' }],
    speaker: '', text: '九色火莲把三大山脉烤成了焦土。奶炎看着满地焦黑，眼睛一亮：这地方，开烤串店正好。',
    next: 'ph1'
  },

  /* ==========================================================
   * 第十八章 · 帝落之后
   * ========================================================== */
  ph1: {
    chapter: '第十八章 · 帝落之后', bg: 'bg_aftermath', show: [],
    speaker: '', text: '双帝之战三个月后，中州重建。奶炎拒绝了一切尊号，只在星陨阁后院，亲手种了一片药田。',
    next: 'ph2'
  },
  ph2: {
    bg: 'bg_aftermath', show: [{ id: 'naiyan', side: 'left' }, { id: 'yaolao', side: 'right' }],
    speaker: '药老（奶尘）', text: '你小子现在是斗帝了，怎么还天天惦记着辣条？',
    next: 'ph3'
  },
  ph3: {
    bg: 'bg_aftermath', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'yaolao', side: 'right' }],
    speaker: '奶炎', text: '帝也得吃饭啊，师父。再说了——种地比打架舒服多了。',
    next: 'ph4'
  },
  ph4: {
    bg: 'bg_aftermath', show: [{ id: 'naiyan', side: 'left' }, { id: 'xuner', side: 'right' }],
    speaker: '奶薰儿', text: '奶炎哥哥，古族那边说……想把族长之位给你。',
    next: 'ph5'
  },
  ph5: {
    bg: 'bg_aftermath', show: [{ id: 'naiyan', side: 'left', act: 'shake' }, { id: 'xuner', side: 'right' }],
    speaker: '奶炎', text: '不要。我这人当不了族长——开会会睡着的。',
    next: 'ph6c'
  },
  ph6c: {
    choices: [
      { t: '留下来，重建中州。', goto: 'ph6a', fx: { charm: 12, douqi: 6 } },
      { t: '去位面之外看看。', goto: 'ph6b', fx: { douqi: 12, fun: 6 } }
    ]
  },
  ph6a: {
    bg: 'bg_aftermath', show: [{ id: 'naiyan', side: 'left' }],
    speaker: '', text: '奶炎把星陨阁的丹方抄了三百份，分给中州所有小宗门。半年后，焦土里长出了新的药苗。',
    next: 'ph7'
  },
  ph6b: {
    bg: 'bg_aftermath', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '', text: '奶炎把中州交给了药老和古族，自己背着一袋辣条，往大陆边缘走了一趟。',
    next: 'ph7'
  },
  ph7: {
    bg: 'bg_aftermath', show: [],
    speaker: '', text: '就在此时，天边裂开一道细缝。不是魂天帝留下的——是新的。',
    next: 'ph8'
  },
  ph8: {
    bg: 'bg_aftermath', show: [{ id: 'naiyan', side: 'left', act: 'shake' }],
    speaker: '奶炎', text: '……还有人来？',
    next: 'ph9'
  },
  ph9: {
    bg: 'bg_rift', show: [],
    speaker: '', text: '裂缝中伸出一只手，五指缠满黑色魂纹。那一刻，奶炎体内的帝炎，自己亮了起来。',
    next: 'hy1'
  },

  /* ==========================================================
   * 第十九章 · 魂族余孽
   * ========================================================== */
  hy1: {
    chapter: '第十九章 · 魂族余孽', bg: 'bg_rift', show: [],
    speaker: '', text: '魂天帝，只是魂族放在人间的一枚棋子。真正的魂族，在九天之上。',
    next: 'hy2'
  },
  hy2: {
    bg: 'bg_rift', show: [{ id: 'hunmie', side: 'right', act: 'bounce' }],
    speaker: '魂灭生', text: '人间的斗帝？呵。杀了本族一条走狗，就以为赢了？',
    next: 'hy3'
  },
  hy3: {
    bg: 'bg_rift', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'hunmie', side: 'right' }],
    speaker: '奶炎', text: '你是来收尸的，还是来送死的？',
    next: 'hy4'
  },
  hy4: {
    bg: 'bg_rift', show: [{ id: 'hunmie', side: 'right' }],
    speaker: '魂灭生', text: '本座魂灭生。来取这一界的火。',
    next: 'hy5'
  },
  hy5: {
    bg: 'bg_rift', show: [],
    speaker: '', text: '一掌落下，中州千里山河瞬间灰白。那是"魂蚀"——连斗气本身，都会被吃掉。',
    next: 'hy6c'
  },
  hy6c: {
    choices: [
      { t: '硬接这一掌，护住身后。', goto: 'hy6a', fx: { douqi: 12, charm: 6 } },
      { t: '先带百姓撤，再回头打。', goto: 'hy6b', fx: { charm: 14, douqi: 6 } }
    ]
  },
  hy6a: {
    bg: 'bg_rift', show: [{ id: 'naiyan', side: 'left', act: 'shake' }],
    speaker: '', text: '奶炎双掌一推，九色帝炎凝成一面火墙。灰白的山河，硬生生被挡在了墙外。',
    next: 'hy7'
  },
  hy6b: {
    bg: 'bg_rift', show: [{ id: 'naiyan', side: 'left' }],
    speaker: '', text: '奶炎分出七朵火莲，把三座城的百姓托上高空，自己才转身迎上那一掌。',
    next: 'hy7'
  },
  hy7: {
    bg: 'bg_rift', show: [{ id: 'naiyan', side: 'left', act: 'shake' }],
    speaker: '奶炎', text: '帝炎……被压住了？',
    next: 'hy8'
  },
  hy8: {
    bg: 'bg_rift', show: [{ id: 'naiyan', side: 'left' }, { id: 'yaolao', side: 'right', act: 'shake' }],
    speaker: '药老（奶尘）', text: '徒儿！他不是这一界的人——他的力量，不归这一界的规则管！',
    next: 'hy9'
  },
  hy9: {
    bg: 'bg_rift', show: [{ id: 'hunmie', side: 'right', act: 'bounce' }],
    speaker: '魂灭生', text: '三日。三日后，本座来收这一界的火。连同你。',
    next: 'hy10'
  },
  hy10: {
    bg: 'bg_rift', show: [{ id: 'naiyan', side: 'left' }],
    speaker: '', text: '黑雾散去。奶炎站在废墟里，第一次觉得"斗帝"这两个字，这么轻。',
    next: 'wp1'
  },

  /* ==========================================================
   * 第二十章 · 位面通道
   * ========================================================== */
  wp1: {
    chapter: '第二十章 · 位面通道', bg: 'bg_upper', show: [],
    speaker: '', text: '药老翻遍古籍，只找到一条路——陀舍古帝当年留下的位面通道。',
    next: 'wp2'
  },
  wp2: {
    bg: 'bg_upper', show: [{ id: 'naiyan', side: 'left' }, { id: 'yaolao', side: 'right' }],
    speaker: '药老（奶尘）', text: '这条路，古帝走过。他回来了，可他从没说过，是怎么回来的。',
    next: 'wp3'
  },
  wp3: {
    bg: 'bg_upper', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '奶炎', text: '那我就去走一遍。',
    next: 'wp4'
  },
  wp4: {
    bg: 'bg_upper', show: [],
    speaker: '', text: '通道里没有光，只有无数破碎的位面残片。每一片里，都有一个被抽干的世界。',
    next: 'wp5'
  },
  wp5: {
    bg: 'bg_upper', show: [{ id: 'naiyan', side: 'left' }, { id: 'medusa', side: 'right', act: 'bounce' }],
    speaker: '奶杜莎', text: '我跟你去。',
    next: 'wp6'
  },
  wp6: {
    bg: 'bg_upper', show: [{ id: 'naiyan', side: 'left', act: 'shake' }, { id: 'medusa', side: 'right' }],
    speaker: '奶炎', text: '……你怎么来了？',
    next: 'wp7'
  },
  wp7: {
    bg: 'bg_upper', show: [{ id: 'medusa', side: 'right' }],
    speaker: '奶杜莎', text: '你欠我一条命，还没还。想死在别的地方，先把账结清。',
    next: 'wp8c'
  },
  wp8c: {
    choices: [
      { t: '带她一起去。', goto: 'wp8a', fx: { charm: 12, douqi: 6 } },
      { t: '让她守在通道口。', goto: 'wp8b', fx: { douqi: 10 } }
    ]
  },
  wp8a: {
    bg: 'bg_upper', show: [{ id: 'naiyan', side: 'left' }, { id: 'medusa', side: 'right' }],
    speaker: '奶炎', text: '行。那你站我后面，别乱来。',
    next: 'wp9'
  },
  wp8b: {
    bg: 'bg_upper', show: [{ id: 'naiyan', side: 'left' }],
    speaker: '奶炎', text: '通道不能没人守。要是我回不来，就把这条路毁掉。',
    next: 'wp9'
  },
  wp9: {
    bg: 'bg_throne', show: [],
    speaker: '', text: '通道尽头，是一座悬在虚空中的黑色王座。魂灭生坐在那里，身后是整片被抽干的世界。',
    next: 'wh1'
  },

  /* ==========================================================
   * 第二十一章 · 万火归一
   * ========================================================== */
  wh1: {
    chapter: '第二十一章 · 万火归一', bg: 'bg_throne', show: [],
    speaker: '', text: '王座之后，漂着九十九个被抽干斗气的世界。它们像熄灭的灯，一颗一颗挂在虚空里。',
    next: 'wh2'
  },
  wh2: {
    bg: 'bg_throne', show: [{ id: 'hunmie', side: 'right', act: 'bounce' }],
    speaker: '魂灭生', text: '你来晚了。这一界的火，本座已经收了一半。',
    next: 'wh3'
  },
  wh3: {
    bg: 'bg_throne', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }, { id: 'hunmie', side: 'right' }],
    speaker: '奶炎', text: '那就把另一半，连本带利烧回来。',
    next: 'wh4'
  },
  wh4: {
    bg: 'bg_throne', show: [],
    speaker: '', text: '决战。九色帝炎对魂蚀黑海，虚空被撕开又合上，九十九个世界的残影在两人身后亮起。',
    next: 'wh5c'
  },
  wh5c: {
    choices: [
      { t: '引爆帝炎，同归于尽。', goto: 'wh5a', fx: { douqi: 10, fun: 8 } },
      { t: '融合所有异火——万火归一。', goto: 'wh5b', fx: { douqi: 16, charm: 8 } }
    ]
  },
  wh5a: {
    bg: 'bg_throne', show: [{ id: 'naiyan', side: 'left', act: 'shake' }],
    speaker: '奶炎', text: '你不是要火吗？我全给你——！',
    next: 'wh6'
  },
  wh5b: {
    bg: 'bg_throne', show: [{ id: 'naiyan', side: 'left' }],
    speaker: '奶炎', text: '九火不够……那就把整条火河，都唤来！',
    next: 'wh6'
  },
  wh6: {
    bg: 'bg_throne', show: [{ id: 'naiyan', side: 'left', act: 'bounce' }],
    speaker: '', text: '陀舍古帝洞府的火河，跨越位面而来。万火归一，凝成一朵白金色的莲。',
    next: 'wh7'
  },
  wh7: {
    bg: 'bg_throne', show: [{ id: 'hunmie', side: 'right', act: 'shake' }],
    speaker: '魂灭生', text: '不可能……这是……帝炎之上？！',
    next: 'wh8'
  },
  wh8: {
    bg: 'bg_throne', show: [],
    speaker: '', text: '白金色的火莲轻轻一碰。九十九个世界的黑雾，同时散了。',
    next: 'wh9'
  },
  wh9: {
    bg: 'bg_throne', show: [{ id: 'naiyan', side: 'left' }],
    speaker: '奶炎', text: '回家。',
    next: 'wh10'
  },
  wh10: {
    branch: [
      { min: 110, goto: 'pend1' },
      { min: 85, goto: 'pend2' },
      { goto: 'pend3' }
    ]
  },

  /* ---------- 终局 ---------- */
  pend1: { ending: 'perfect' },
  pend2: { ending: 'normal' },
  pend3: { ending: 'funny' }
};

const ENDINGS = {
  perfect: {
    title: '大结局 · 万火归一',
    badge: '★★★',
    text: '白金色的火莲照亮了整片虚空，九十九个熄灭的世界，一个接一个重新亮了起来。奶炎揣着那颗小小的火苗回了家，星陨阁的药田里，辣条和药材一起长得正旺。有人问他成帝是什么感觉，他想了想：就是终于能安心吃饭了。',
    tone: '#ffd34d'
  },
  normal: {
    title: '结局 · 位面守望者',
    badge: '★★☆',
    text: '魂灭生败了，虚空重新归于寂静。奶炎没有回中州，他坐在通道口，成了这一界的守门人。每年春天，药老会提着一坛酒来看他，骂他两句，然后一起看星星。',
    tone: '#9be8dd'
  },
  funny: {
    title: '搞笑结局 · 万火归一麻辣烫',
    badge: '★☆☆',
    text: '万火归一那一炸，把虚空烧出了个洞，也顺手熬了一锅宇宙级高汤。奶炎当场决定不回去了——在通道口开了家"万火归一麻辣烫"，九十九个世界的客人排队来吃。魂灭生的残魂负责烧火，工资是一碗清汤。',
    tone: '#c58bff'
  }
};
