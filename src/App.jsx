import { useState, useEffect, useRef, useReducer, createContext, useContext } from "react";

// ═══════════════════════════════════════════════════════════
// KAWIARNIA NA CHMURZE — Cloud Café • 8 Languages • TON
// ═══════════════════════════════════════════════════════════

const DEV_WALLET = "UQA50gOdRw2c2brVVu76xkp0RUtWr4R5pxB3_Q2JzPQNGZn0";

// ─── i18n SYSTEM ─────────────────────────────────────────
const LANGS = [
  { code:"pl", name:"Polski", flag:"🇵🇱" },
  { code:"en", name:"English", flag:"🇬🇧" },
  { code:"ru", name:"Русский", flag:"🇷🇺" },
  { code:"es", name:"Español", flag:"🇪🇸" },
  { code:"zh", name:"中文", flag:"🇨🇳" },
  { code:"ko", name:"한국어", flag:"🇰🇷" },
  { code:"ja", name:"日本語", flag:"🇯🇵" },
  { code:"vi", name:"Tiếng Việt", flag:"🇻🇳" },
];

const TX = {
  // ── App ──
  title:{ pl:"Kawiarnia na Chmurze",en:"Cloud Café",ru:"Кафе на Облаке",es:"Café en la Nube",zh:"云端咖啡馆",ko:"구름 카페",ja:"雲のカフェ",vi:"Quán Cà Phê Trên Mây" },
  subtitle:{ pl:"Latająca kawiarnia między wyspami w chmurach ☁️",en:"A flying café among islands in the clouds ☁️",ru:"Летающее кафе среди островов в облаках ☁️",es:"Una cafetería voladora entre islas en las nubes ☁️",zh:"漂浮在云端岛屿间的飞行咖啡馆 ☁️",ko:"구름 속 섬들 사이의 하늘을 나는 카페 ☁️",ja:"雲の中の島々を巡る空飛ぶカフェ ☁️",vi:"Quán cà phê bay giữa các hòn đảo trên mây ☁️" },
  start:{ pl:"✨ Rozpocznij Przygodę",en:"✨ Start Adventure",ru:"✨ Начать Приключение",es:"✨ Iniciar Aventura",zh:"✨ 开始冒险",ko:"✨ 모험 시작",ja:"✨ 冒険を始める",vi:"✨ Bắt Đầu Phiêu Lưu" },
  // ── Nav ──
  guests:{ pl:"Goście",en:"Guests",ru:"Гости",es:"Huéspedes",zh:"客人",ko:"손님",ja:"お客さん",vi:"Khách" },
  whoVisits:{ pl:"Kto odwiedza kawiarnię?",en:"Who's visiting?",ru:"Кто сегодня в гостях?",es:"¿Quién visita?",zh:"谁来了？",ko:"누가 방문했나요?",ja:"誰が来てる？",vi:"Ai đang ghé thăm?" },
  serve:{ pl:"Serwuj",en:"Serve",ru:"Подать",es:"Servir",zh:"上菜",ko:"서빙",ja:"提供",vi:"Phục vụ" },
  brew:{ pl:"Parz",en:"Brew",ru:"Варить",es:"Preparar",zh:"冲泡",ko:"추출",ja:"淹れる",vi:"Pha" },
  explore:{ pl:"Eksploruj",en:"Explore",ru:"Исследовать",es:"Explorar",zh:"探索",ko:"탐험",ja:"探検",vi:"Khám phá" },
  shop:{ pl:"Sklep",en:"Shop",ru:"Магазин",es:"Tienda",zh:"商店",ko:"상점",ja:"ショップ",vi:"Cửa hàng" },
  back:{ pl:"← Powrót",en:"← Back",ru:"← Назад",es:"← Volver",zh:"← 返回",ko:"← 뒤로",ja:"← 戻る",vi:"← Quay lại" },
  backCafe:{ pl:"← Kawiarnia",en:"← Café",ru:"← Кафе",es:"← Café",zh:"← 咖啡馆",ko:"← 카페",ja:"← カフェ",vi:"← Quán" },
  backMap:{ pl:"← Mapa",en:"← Map",ru:"← Карта",es:"← Mapa",zh:"← 地图",ko:"← 지도",ja:"← マップ",vi:"← Bản đồ" },
  // ── Map ──
  mapTitle:{ pl:"Mapa Wysp",en:"Island Map",ru:"Карта Островов",es:"Mapa de Islas",zh:"岛屿地图",ko:"섬 지도",ja:"島マップ",vi:"Bản Đồ Đảo" },
  mapSub:{ pl:"Archipelag Niebios",en:"Sky Archipelago",ru:"Небесный Архипелаг",es:"Archipiélago Celeste",zh:"天空群岛",ko:"하늘 군도",ja:"天空諸島",vi:"Quần Đảo Bầu Trời" },
  unlockFor:{ pl:"aby odblokować",en:"to unlock",ru:"чтобы открыть",es:"para desbloquear",zh:"解锁",ko:"잠금해제",ja:"解放する",vi:"để mở khóa" },
  // ── Island ──
  collect:{ pl:"Zbieraj składniki",en:"Collect ingredients",ru:"Собирать ингредиенты",es:"Recolectar ingredientes",zh:"收集食材",ko:"재료 수집",ja:"材料を集める",vi:"Thu thập nguyên liệu" },
  searching:{ pl:"Szukam...",en:"Searching...",ru:"Ищу...",es:"Buscando...",zh:"搜索中...",ko:"검색 중...",ja:"探索中...",vi:"Đang tìm..." },
  // ── Crafting ──
  craftTitle:{ pl:"Crafting",en:"Crafting",ru:"Крафтинг",es:"Elaboración",zh:"制作",ko:"제작",ja:"クラフト",vi:"Chế biến" },
  recipes:{ pl:"przepisów",en:"recipes",ru:"рецептов",es:"recetas",zh:"配方",ko:"레시피",ja:"レシピ",vi:"công thức" },
  brewBtn:{ pl:"Zaparz!",en:"Brew!",ru:"Сварить!",es:"¡Preparar!",zh:"冲泡！",ko:"추출!",ja:"淹れる！",vi:"Pha!" },
  brewing:{ pl:"Parzę...",en:"Brewing...",ru:"Варю...",es:"Preparando...",zh:"冲泡中...",ko:"추출 중...",ja:"淹れてる...",vi:"Đang pha..." },
  noIng:{ pl:"Brak składników",en:"No ingredients",ru:"Нет ингредиентов",es:"Sin ingredientes",zh:"缺少食材",ko:"재료 부족",ja:"材料不足",vi:"Thiếu nguyên liệu" },
  perfect:{ pl:"Doskonałe!",en:"Perfect!",ru:"Превосходно!",es:"¡Perfecto!",zh:"完美！",ko:"완벽!",ja:"完璧！",vi:"Hoàn hảo!" },
  good:{ pl:"Udane!",en:"Good!",ru:"Хорошо!",es:"¡Bien!",zh:"不错！",ko:"좋아요!",ja:"良い！",vi:"Tốt!" },
  undiscovered:{ pl:"Nieodkryte",en:"Undiscovered",ru:"Не открыты",es:"No descubiertas",zh:"未发现",ko:"미발견",ja:"未発見",vi:"Chưa khám phá" },
  experiment:{ pl:"Eksperymentuj!",en:"Experiment!",ru:"Экспериментируй!",es:"¡Experimenta!",zh:"实验！",ko:"실험!",ja:"実験！",vi:"Thí nghiệm!" },
  mixIng:{ pl:"Łącz składniki",en:"Mix ingredients",ru:"Смешать",es:"Mezclar",zh:"混合食材",ko:"재료 혼합",ja:"材料を混ぜる",vi:"Trộn nguyên liệu" },
  expOrBuy:{ pl:"eksperymentuj lub kup!",en:"experiment or buy!",ru:"экспериментируй или купи!",es:"¡experimenta o compra!",zh:"实验或购买！",ko:"실험하거나 구매!",ja:"実験か購入！",vi:"thí nghiệm hoặc mua!" },
  // ── Serve ──
  menu:{ pl:"Menu",en:"Menu",ru:"Меню",es:"Menú",zh:"菜单",ko:"메뉴",ja:"メニュー",vi:"Thực đơn" },
  loves:{ pl:"Uwielbia to!",en:"Loves it!",ru:"Обожает!",es:"¡Le encanta!",zh:"太爱了！",ko:"좋아해요!",ja:"大好き！",vi:"Yêu thích!" },
  tasty:{ pl:"Smakuje!",en:"Tasty!",ru:"Вкусно!",es:"¡Rico!",zh:"好吃！",ko:"맛있어요!",ja:"おいしい！",vi:"Ngon!" },
  great:{ pl:"Świetnie!",en:"Great!",ru:"Отлично!",es:"¡Genial!",zh:"太棒了！",ko:"좋아요!",ja:"すごい！",vi:"Tuyệt!" },
  favorites:{ pl:"Ulubione",en:"Favorites",ru:"Любимое",es:"Favoritos",zh:"最爱",ko:"즐겨찾기",ja:"お気に入り",vi:"Yêu thích" },
  noIngCollect:{ pl:"Brak składników!",en:"No ingredients!",ru:"Нет ингредиентов!",es:"¡Sin ingredientes!",zh:"没有食材！",ko:"재료가 없어요!",ja:"材料がない！",vi:"Hết nguyên liệu!" },
  goCollect:{ pl:"Zbieraj",en:"Collect",ru:"Собирать",es:"Recolectar",zh:"收集",ko:"수집",ja:"集める",vi:"Thu thập" },
  // ── Inventory ──
  invTitle:{ pl:"Ekwipunek",en:"Inventory",ru:"Инвентарь",es:"Inventario",zh:"背包",ko:"인벤토리",ja:"インベントリ",vi:"Kho đồ" },
  types:{ pl:"rodzajów",en:"types",ru:"видов",es:"tipos",zh:"种类",ko:"종류",ja:"種類",vi:"loại" },
  common:{ pl:"Pospolity",en:"Common",ru:"Обычный",es:"Común",zh:"普通",ko:"일반",ja:"一般",vi:"Thường" },
  rare:{ pl:"Rzadki",en:"Rare",ru:"Редкий",es:"Raro",zh:"稀有",ko:"희귀",ja:"レア",vi:"Hiếm" },
  // ── Shop ──
  shopTitle:{ pl:"Sklep Premium",en:"Premium Shop",ru:"Премиум Магазин",es:"Tienda Premium",zh:"高级商店",ko:"프리미엄 상점",ja:"プレミアムショップ",vi:"Cửa Hàng Cao Cấp" },
  shopSub:{ pl:"Kupuj za TON",en:"Buy with TON",ru:"Покупай за TON",es:"Compra con TON",zh:"用TON购买",ko:"TON으로 구매",ja:"TONで購入",vi:"Mua bằng TON" },
  buySuccess:{ pl:"Zakup udany!",en:"Purchase complete!",ru:"Покупка успешна!",es:"¡Compra exitosa!",zh:"购买成功！",ko:"구매 완료!",ja:"購入完了！",vi:"Mua thành công!" },
  buyError:{ pl:"Błąd",en:"Error",ru:"Ошибка",es:"Error",zh:"错误",ko:"오류",ja:"エラー",vi:"Lỗi" },
  connectFirst:{ pl:"Połącz portfel TON aby kupować",en:"Connect TON wallet to buy",ru:"Подключите кошелёк TON",es:"Conecta tu wallet TON",zh:"连接TON钱包购买",ko:"TON 지갑을 연결하세요",ja:"TONウォレットを接続",vi:"Kết nối ví TON để mua" },
  unlockIslands:{ pl:"Odblokuj Wyspy",en:"Unlock Islands",ru:"Открыть Острова",es:"Desbloquear Islas",zh:"解锁岛屿",ko:"섬 잠금해제",ja:"島を解放",vi:"Mở Khóa Đảo" },
  // ── Wallet ──
  walletTitle:{ pl:"Portfel",en:"Wallet",ru:"Кошелёк",es:"Billetera",zh:"钱包",ko:"지갑",ja:"ウォレット",vi:"Ví" },
  connectWallet:{ pl:"Połącz TON Wallet",en:"Connect TON Wallet",ru:"Подключить TON Кошелёк",es:"Conectar TON Wallet",zh:"连接TON钱包",ko:"TON 지갑 연결",ja:"TONウォレット接続",vi:"Kết Nối Ví TON" },
  walletDesc:{ pl:"Połącz portfel aby kupować przedmioty premium, ulepszać kawiarnię i odblokowywać wyspy.",en:"Connect your wallet to buy premium items, upgrade your café, and unlock islands.",ru:"Подключите кошелёк для покупки премиум-предметов, улучшения кафе и открытия островов.",es:"Conecta tu billetera para comprar artículos premium, mejorar tu café y desbloquear islas.",zh:"连接钱包购买高级物品、升级咖啡馆和解锁岛屿。",ko:"지갑을 연결하여 프리미엄 아이템 구매, 카페 업그레이드, 섬 잠금해제를 하세요.",ja:"ウォレットを接続してプレミアムアイテムの購入、カフェのアップグレード、島の解放を行いましょう。",vi:"Kết nối ví để mua vật phẩm cao cấp, nâng cấp quán và mở khóa đảo." },
  connecting:{ pl:"Łączenie...",en:"Connecting...",ru:"Подключение...",es:"Conectando...",zh:"连接中...",ko:"연결 중...",ja:"接続中...",vi:"Đang kết nối..." },
  connected:{ pl:"Połączono",en:"Connected",ru:"Подключено",es:"Conectado",zh:"已连接",ko:"연결됨",ja:"接続済み",vi:"Đã kết nối" },
  disconnect:{ pl:"Rozłącz",en:"Disconnect",ru:"Отключить",es:"Desconectar",zh:"断开",ko:"연결 해제",ja:"切断",vi:"Ngắt kết nối" },
  stats:{ pl:"Statystyki",en:"Stats",ru:"Статистика",es:"Estadísticas",zh:"统计",ko:"통계",ja:"統計",vi:"Thống kê" },
  spent:{ pl:"Wydano TON",en:"TON Spent",ru:"Потрачено TON",es:"TON Gastados",zh:"已花费TON",ko:"사용한 TON",ja:"使用したTON",vi:"TON đã chi" },
  level:{ pl:"Poziom",en:"Level",ru:"Уровень",es:"Nivel",zh:"等级",ko:"레벨",ja:"レベル",vi:"Cấp" },
  coinsLabel:{ pl:"Monet",en:"Coins",ru:"Монет",es:"Monedas",zh:"金币",ko:"코인",ja:"コイン",vi:"Xu" },
  // ── Achievements ──
  achTitle:{ pl:"Osiągnięcia",en:"Achievements",ru:"Достижения",es:"Logros",zh:"成就",ko:"업적",ja:"実績",vi:"Thành tích" },
  // ── Language ──
  langTitle:{ pl:"Język",en:"Language",ru:"Язык",es:"Idioma",zh:"语言",ko:"언어",ja:"言語",vi:"Ngôn ngữ" },
  // ── VIP ──
  vipActive:{ pl:"VIP 2× monety!",en:"VIP 2× coins!",ru:"VIP 2× монет!",es:"¡VIP 2× monedas!",zh:"VIP 2倍金币！",ko:"VIP 2배 코인!",ja:"VIP 2倍コイン！",vi:"VIP 2× xu!" },
  tables:{ pl:"stolików",en:"tables",ru:"столиков",es:"mesas",zh:"桌子",ko:"테이블",ja:"テーブル",vi:"bàn" },
};

// ── Ingredient names ──
const ING_N = {
  coffee:{pl:"Ziarna Kawy",en:"Coffee Beans",ru:"Кофейные Зёрна",es:"Granos de Café",zh:"咖啡豆",ko:"커피 원두",ja:"コーヒー豆",vi:"Hạt Cà Phê"},
  milk:{pl:"Mleko",en:"Milk",ru:"Молоко",es:"Leche",zh:"牛奶",ko:"우유",ja:"ミルク",vi:"Sữa"},
  lemon:{pl:"Cytryna",en:"Lemon",ru:"Лимон",es:"Limón",zh:"柠檬",ko:"레몬",ja:"レモン",vi:"Chanh"},
  honey:{pl:"Miód",en:"Honey",ru:"Мёд",es:"Miel",zh:"蜂蜜",ko:"꿀",ja:"はちみつ",vi:"Mật Ong"},
  cream:{pl:"Śmietana Obłoczna",en:"Cloud Cream",ru:"Облачные Сливки",es:"Crema de Nube",zh:"云朵奶油",ko:"구름 크림",ja:"雲クリーム",vi:"Kem Mây"},
  dust:{pl:"Pył Gwiezdny",en:"Stardust",ru:"Звёздная Пыль",es:"Polvo Estelar",zh:"星尘",ko:"별 먼지",ja:"星の粉",vi:"Bụi Sao"},
};

// ── Recipe names ──
const REC_N = {
  black:{pl:"Czarna Kawa",en:"Black Coffee",ru:"Чёрный Кофе",es:"Café Negro",zh:"黑咖啡",ko:"블랙 커피",ja:"ブラックコーヒー",vi:"Cà Phê Đen"},
  latte:{pl:"Latte",en:"Latte",ru:"Латте",es:"Latte",zh:"拿铁",ko:"라떼",ja:"ラテ",vi:"Latte"},
  cap:{pl:"Cappuccino",en:"Cappuccino",ru:"Капучино",es:"Cappuccino",zh:"卡布奇诺",ko:"카푸치노",ja:"カプチーノ",vi:"Cappuccino"},
  lemon_l:{pl:"Latte Cytrynowe",en:"Lemon Latte",ru:"Лимонный Латте",es:"Latte de Limón",zh:"柠檬拿铁",ko:"레몬 라떼",ja:"レモンラテ",vi:"Latte Chanh"},
  honey_c:{pl:"Miodowa Kawa",en:"Honey Coffee",ru:"Медовый Кофе",es:"Café con Miel",zh:"蜂蜜咖啡",ko:"허니 커피",ja:"ハニーコーヒー",vi:"Cà Phê Mật Ong"},
};

// ── Island names ──
const ISL_N = {
  start:{n:{pl:"Startowa Wyspa",en:"Start Island",ru:"Стартовый Остров",es:"Isla Inicial",zh:"起始岛",ko:"시작 섬",ja:"スタート島",vi:"Đảo Khởi Đầu"},d:{pl:"Twoja pierwsza wyspa.",en:"Your first island.",ru:"Ваш первый остров.",es:"Tu primera isla.",zh:"你的第一座岛。",ko:"당신의 첫 번째 섬.",ja:"最初の島。",vi:"Hòn đảo đầu tiên."}},
  lemon:{n:{pl:"Cytrynowy Szczyt",en:"Lemon Peak",ru:"Лимонная Вершина",es:"Cima de Limón",zh:"柠檬峰",ko:"레몬 봉우리",ja:"レモンピーク",vi:"Đỉnh Chanh"},d:{pl:"Świecące drzewa cytrusowe.",en:"Glowing citrus trees.",ru:"Светящиеся цитрусовые деревья.",es:"Árboles cítricos brillantes.",zh:"闪闪发光的柑橘树。",ko:"빛나는 감귤나무.",ja:"輝く柑橘の木。",vi:"Cây cam quýt phát sáng."}},
  cloud:{n:{pl:"Chmurna Łąka",en:"Cloud Meadow",ru:"Облачный Луг",es:"Pradera Nubosa",zh:"云朵草地",ko:"구름 초원",ja:"雲の草原",vi:"Đồng Cỏ Mây"},d:{pl:"Puszysta łąka z chmury.",en:"A fluffy cloud meadow.",ru:"Пушистый луг из облаков.",es:"Un prado esponjoso de nubes.",zh:"蓬松的云朵草地。",ko:"푹신한 구름 초원.",ja:"ふわふわの雲の草原。",vi:"Đồng cỏ mây bồng bềnh."}},
};

// ── Guest data ──
const GUEST_N = {
  zef:{n:{pl:"Pani Zefiryna",en:"Mrs. Zephyrina",ru:"Госпожа Зефирина",es:"Señora Cefirina",zh:"泽菲莉娜夫人",ko:"제피리나 부인",ja:"ゼフィリーナ夫人",vi:"Bà Zephyrina"},
    d:{0:{pl:"Szukam kawy jak za dawnych lat...",en:"I'm looking for coffee like the old days...",ru:"Ищу кофе как в старые времена...",es:"Busco café como antaño...",zh:"在找记忆中的咖啡...",ko:"옛날 같은 커피를 찾고 있어요...",ja:"昔の味のコーヒーを探してるの...",vi:"Tôi tìm cà phê ngày xưa..."},
      25:{pl:"Twoja kawiarnia taka przytulna!",en:"Your café is so cozy!",ru:"Твоё кафе такое уютное!",es:"¡Tu café es tan acogedor!",zh:"你的咖啡馆好温馨！",ko:"카페가 정말 아늑해요!",ja:"あなたのカフェ、とても居心地がいいわ！",vi:"Quán của bạn thật ấm cúng!"},
      50:{pl:"Kiedyś latałam na obłoczku...",en:"I used to fly on a cloud...",ru:"Когда-то я летала на облачке...",es:"Solía volar en una nube...",zh:"我曾在云上飞翔...",ko:"예전엔 구름 위를 날았어요...",ja:"昔は雲の上を飛んでたの...",vi:"Tôi từng bay trên mây..."},
      75:{pl:"Mam przepis babci!",en:"I have grandma's recipe!",ru:"У меня рецепт бабушки!",es:"¡Tengo la receta de abuela!",zh:"我有奶奶的配方！",ko:"할머니의 레시피가 있어요!",ja:"おばあちゃんのレシピがあるの！",vi:"Tôi có công thức của bà!"}}},
  wia:{n:{pl:"Młody Wiater",en:"Young Gust",ru:"Юный Ветерок",es:"Joven Ventisco",zh:"小风弟",ko:"바람 소년",ja:"若き風",vi:"Cậu Bé Gió"},
    d:{0:{pl:"Szybko! Potrzebuję energii!",en:"Quick! I need energy!",ru:"Быстро! Мне нужна энергия!",es:"¡Rápido! ¡Necesito energía!",zh:"快！我需要能量！",ko:"빨리! 에너지가 필요해!",ja:"早く！エネルギーが必要！",vi:"Nhanh! Tôi cần năng lượng!"},
      25:{pl:"Mogę tu chwilę posiedzieć...",en:"Maybe I can stay a bit...",ru:"Может, посижу немного...",es:"Quizá me quede un rato...",zh:"也许我可以坐一会儿...",ko:"잠깐 있어도 될까...",ja:"ちょっといてもいいかな...",vi:"Có lẽ tôi ngồi chút..."},
      50:{pl:"Ta kawiarnia jest fajna.",en:"This café is cool.",ru:"Это кафе классное.",es:"Este café es genial.",zh:"这个咖啡馆很酷。",ko:"이 카페 멋져요.",ja:"このカフェ、いいね。",vi:"Quán này hay đấy."},
      75:{pl:"Znalazłem coś na wyspie!",en:"I found something on the island!",ru:"Нашёл кое-что на острове!",es:"¡Encontré algo en la isla!",zh:"我在岛上发现了东西！",ko:"섬에서 뭔가 찾았어!",ja:"島で何か見つけた！",vi:"Tôi tìm thấy thứ gì đó trên đảo!"}}},
  mig:{n:{pl:"Profesor Migawka",en:"Prof. Snapshot",ru:"Профессор Мигалка",es:"Prof. Destello",zh:"闪光教授",ko:"스냅 교수",ja:"スナップ教授",vi:"Giáo Sư Chớp"},
    d:{0:{pl:"Fascynujące! Jakie pH wody?",en:"Fascinating! What's the water's pH?",ru:"Поразительно! Какой pH воды?",es:"¡Fascinante! ¿Cuál es el pH?",zh:"太有趣了！水的pH值是多少？",ko:"놀라워! 물의 pH가 뭐예요?",ja:"素晴らしい！水のpHは？",vi:"Thú vị! pH nước là bao nhiêu?"},
      25:{pl:"Kawa = szczęście!",en:"Coffee = happiness!",ru:"Кофе = счастье!",es:"¡Café = felicidad!",zh:"咖啡=幸福！",ko:"커피 = 행복!",ja:"コーヒー＝幸せ！",vi:"Cà phê = hạnh phúc!"},
      50:{pl:"Więcej składników, więcej radości!",en:"More ingredients, more joy!",ru:"Больше ингредиентов, больше радости!",es:"¡Más ingredientes, más alegría!",zh:"食材越多，快乐越多！",ko:"재료가 많을수록 즐거워요!",ja:"材料が多いほど楽しい！",vi:"Càng nhiều nguyên liệu, càng vui!"},
      75:{pl:"Eureka! Nowy przepis!",en:"Eureka! New recipe!",ru:"Эврика! Новый рецепт!",es:"¡Eureka! ¡Nueva receta!",zh:"尤里卡！新配方！",ko:"유레카! 새 레시피!",ja:"ユーレカ！新レシピ！",vi:"Eureka! Công thức mới!"}}},
  tec:{n:{pl:"Panna Tęcza",en:"Miss Rainbow",ru:"Мисс Радуга",es:"Señorita Arcoíris",zh:"彩虹小姐",ko:"무지개 양",ja:"レインボーさん",vi:"Cô Cầu Vồng"},
    d:{0:{pl:"Masz coś kolorowego?",en:"Got anything colorful?",ru:"Есть что-то цветное?",es:"¿Tienes algo colorido?",zh:"有什么色彩缤纷的吗？",ko:"색깔 있는 거 있어요?",ja:"カラフルなものある？",vi:"Có gì sắc màu không?"},
      25:{pl:"Twoja kawa jest złota!",en:"Your coffee is golden!",ru:"Твой кофе золотой!",es:"¡Tu café es dorado!",zh:"你的咖啡是金色的！",ko:"커피가 황금색이에요!",ja:"コーヒーが金色！",vi:"Cà phê của bạn vàng óng!"},
      50:{pl:"Namalowałam twój balon!",en:"I painted your balloon!",ru:"Я нарисовала твой шар!",es:"¡Pinté tu globo!",zh:"我画了你的气球！",ko:"풍선을 그렸어요!",ja:"バルーンを描いたよ！",vi:"Tôi vẽ khinh khí cầu của bạn!"},
      75:{pl:"Mam pomysł na tęczowy napój!",en:"I have a rainbow drink idea!",ru:"Придумала радужный напиток!",es:"¡Tengo idea para bebida arcoíris!",zh:"我有彩虹饮品的创意！",ko:"무지개 음료 아이디어가 있어요!",ja:"虹ドリンクのアイデアがある！",vi:"Tôi có ý tưởng đồ uống cầu vồng!"}}},
};

// ── Shop items ──
const SHOP_N = {
  starter:{n:{pl:"Paczka Startowa",en:"Starter Pack",ru:"Стартовый Набор",es:"Pack Inicial",zh:"新手礼包",ko:"스타터 팩",ja:"スターターパック",vi:"Gói Khởi Đầu"},d:{pl:"5× każdy składnik + 200 monet",en:"5× each ingredient + 200 coins",ru:"5× каждый ингредиент + 200 монет",es:"5× cada ingrediente + 200 monedas",zh:"每种食材5个+200金币",ko:"각 재료 5개 + 200 코인",ja:"各材料5個 + 200コイン",vi:"5× mỗi nguyên liệu + 200 xu"}},
  rare:{n:{pl:"Rzadka Paczka",en:"Rare Pack",ru:"Редкий Набор",es:"Pack Raro",zh:"稀有礼包",ko:"레어 팩",ja:"レアパック",vi:"Gói Hiếm"},d:{pl:"3× Pył + 3× Śmietana",en:"3× Stardust + 3× Cream",ru:"3× Пыль + 3× Сливки",es:"3× Polvo + 3× Crema",zh:"3×星尘+3×奶油",ko:"3×별먼지+3×크림",ja:"3×星の粉+3×クリーム",vi:"3× Bụi Sao + 3× Kem"}},
  coins_s:{n:{pl:"500 Monet",en:"500 Coins",ru:"500 Монет",es:"500 Monedas",zh:"500金币",ko:"500 코인",ja:"500コイン",vi:"500 Xu"},d:{pl:"Paczka monet",en:"Coin pack",ru:"Набор монет",es:"Pack de monedas",zh:"金币包",ko:"코인 팩",ja:"コインパック",vi:"Gói xu"}},
  coins_l:{n:{pl:"2000 Monet",en:"2000 Coins",ru:"2000 Монет",es:"2000 Monedas",zh:"2000金币",ko:"2000 코인",ja:"2000コイン",vi:"2000 Xu"},d:{pl:"Mega paczka",en:"Mega pack",ru:"Мега набор",es:"Mega pack",zh:"超级包",ko:"메가 팩",ja:"メガパック",vi:"Gói lớn"}},
  recipe:{n:{pl:"Odblokuj Przepis",en:"Unlock Recipe",ru:"Открыть Рецепт",es:"Desbloquear Receta",zh:"解锁配方",ko:"레시피 해금",ja:"レシピ解放",vi:"Mở Công Thức"},d:{pl:"Odkryj nowy przepis",en:"Discover new recipe",ru:"Откройте новый рецепт",es:"Descubre nueva receta",zh:"发现新配方",ko:"새 레시피 발견",ja:"新レシピ発見",vi:"Khám phá công thức mới"}},
  vip:{n:{pl:"VIP Pass 24h",en:"VIP Pass 24h",ru:"VIP Пропуск 24ч",es:"Pase VIP 24h",zh:"VIP通行证24h",ko:"VIP 패스 24h",ja:"VIPパス24h",vi:"VIP 24h"},d:{pl:"2× monety ze sprzedaży",en:"2× coins from sales",ru:"2× монет с продаж",es:"2× monedas de ventas",zh:"销售2倍金币",ko:"판매 2배 코인",ja:"販売2倍コイン",vi:"2× xu từ bán hàng"}},
};

// ── Achievement names ──
const ACH_N = {
  brew1:{n:{pl:"Witaj w Chmurach",en:"Welcome to Clouds",ru:"Добро пожаловать в Облака",es:"Bienvenido a las Nubes",zh:"欢迎来到云端",ko:"구름에 오신 걸 환영해요",ja:"雲へようこそ",vi:"Chào Mừng Lên Mây"},c:{pl:"Zaparz napój",en:"Brew a drink",ru:"Свари напиток",es:"Prepara una bebida",zh:"冲泡饮品",ko:"음료 추출",ja:"飲み物を淹れる",vi:"Pha một ly"}},
  guest1:{n:{pl:"Pierwszy Gość",en:"First Guest",ru:"Первый Гость",es:"Primer Huésped",zh:"第一位客人",ko:"첫 손님",ja:"初めてのお客さん",vi:"Khách Đầu Tiên"},c:{pl:"Obsłuż gościa",en:"Serve a guest",ru:"Обслужи гостя",es:"Sirve a un huésped",zh:"服务客人",ko:"손님 서빙",ja:"お客さんに提供",vi:"Phục vụ khách"}},
  expl:{n:{pl:"Odkrywca",en:"Explorer",ru:"Исследователь",es:"Explorador",zh:"探索者",ko:"탐험가",ja:"探検家",vi:"Nhà Thám Hiểm"},c:{pl:"Odwiedź 3 wyspy",en:"Visit 3 islands",ru:"Посети 3 острова",es:"Visita 3 islas",zh:"访问3座岛",ko:"3개 섬 방문",ja:"3つの島を訪問",vi:"Thăm 3 đảo"}},
  master:{n:{pl:"Mistrz Kawy",en:"Coffee Master",ru:"Мастер Кофе",es:"Maestro del Café",zh:"咖啡大师",ko:"커피 마스터",ja:"コーヒーマスター",vi:"Bậc Thầy Cà Phê"},c:{pl:"5 przepisów",en:"5 recipes",ru:"5 рецептов",es:"5 recetas",zh:"5个配方",ko:"5개 레시피",ja:"5つのレシピ",vi:"5 công thức"}},
  friend:{n:{pl:"Przyjaciel",en:"Friend",ru:"Друг",es:"Amigo",zh:"朋友",ko:"친구",ja:"フレンド",vi:"Bạn Bè"},c:{pl:"Relacja 50+",en:"Relation 50+",ru:"Отношения 50+",es:"Relación 50+",zh:"关系50+",ko:"관계 50+",ja:"関係50+",vi:"Quan hệ 50+"}},
  rich:{n:{pl:"Bogacz",en:"Rich",ru:"Богач",es:"Rico",zh:"富翁",ko:"부자",ja:"リッチ",vi:"Giàu Có"},c:{pl:"500 monet",en:"500 coins",ru:"500 монет",es:"500 monedas",zh:"500金币",ko:"500 코인",ja:"500コイン",vi:"500 xu"}},
  web3:{n:{pl:"Web3 Barista",en:"Web3 Barista",ru:"Web3 Бариста",es:"Barista Web3",zh:"Web3咖啡师",ko:"Web3 바리스타",ja:"Web3バリスタ",vi:"Barista Web3"},c:{pl:"Połącz TON",en:"Connect TON",ru:"Подключи TON",es:"Conecta TON",zh:"连接TON",ko:"TON 연결",ja:"TON接続",vi:"Kết nối TON"}},
};

// ─── GAME DATA (language-independent) ────────────────────
const ING_D={coffee:{emoji:"☕",rarity:"common",island:"start"},milk:{emoji:"🥛",rarity:"common",island:"start"},lemon:{emoji:"🍋",rarity:"common",island:"lemon"},honey:{emoji:"🍯",rarity:"common",island:"cloud"},cream:{emoji:"☁️",rarity:"rare",island:"cloud"},dust:{emoji:"✨",rarity:"rare",island:"lemon"}};
const REC_D={black:{emoji:"☕",ing:{coffee:1},price:10,cat:"Kawa",prem:false},latte:{emoji:"🥛",ing:{coffee:1,milk:1},price:15,cat:"Kawa",prem:false},cap:{emoji:"🫧",ing:{coffee:1,milk:1},price:18,cat:"Kawa",prem:false},lemon_l:{emoji:"🍋",ing:{coffee:1,milk:1,lemon:1},price:25,cat:"Special",prem:true},honey_c:{emoji:"🍯",ing:{coffee:1,honey:1},price:22,cat:"Special",prem:true}};
const ISL_D={start:{emoji:"🏡",color:"#a8d5a2",ing:["coffee","milk"],free:true,ton:0},lemon:{emoji:"🍋",color:"#f7e98e",ing:["lemon","dust"],free:false,ton:0.05},cloud:{emoji:"☁️",color:"#d4e5f7",ing:["honey","cream"],free:false,ton:0.05}};
const GUEST_D={zef:{emoji:"👵",fav:["latte","honey_c"]},wia:{emoji:"🌬️",fav:["black","lemon_l"]},mig:{emoji:"🦉",fav:["cap","lemon_l"]},tec:{emoji:"🌈",fav:["lemon_l","honey_c"]}};
const SHOP_D=[{id:"starter",emoji:"🎁",ton:0.1},{id:"rare",emoji:"💎",ton:0.2},{id:"coins_s",emoji:"💰",ton:0.15},{id:"coins_l",emoji:"💰",ton:0.5},{id:"recipe",emoji:"📜",ton:0.08},{id:"vip",emoji:"👑",ton:0.25}];
const CLVL=[{lv:1,cost:0,ton:0,tbl:3},{lv:2,cost:500,ton:0.15,tbl:5},{lv:3,cost:1000,ton:0.3,tbl:5},{lv:4,cost:2000,ton:0.5,tbl:7}];
const ACH_D=[{id:"brew1",rw:50,ic:"☕"},{id:"guest1",rw:50,ic:"👋"},{id:"expl",rw:100,ic:"🗺️"},{id:"master",rw:200,ic:"⭐"},{id:"friend",rw:100,ic:"💕"},{id:"rich",rw:150,ic:"💰"},{id:"web3",rw:100,ic:"🔗"}];

const INIT={coins:30,cafeLv:1,inv:{coffee:3,milk:2,lemon:0,honey:0,cream:0,dust:0},recipes:["black","latte"],rels:{zef:0,wia:0,mig:0,tec:0},visited:["start"],unlocked:["start"],achs:[],served:0,brewed:0,wallet:null,vipUntil:null,tonSpent:0,lang:null,streak:0,lastLogin:null,energy:10,lastEnergy:null};

// ─── STYLES ──────────────────────────────────────────────
const CSS=`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Quicksand:wght@400;500;600;700&family=Noto+Sans+SC:wght@400;600&family=Noto+Sans+KR:wght@400;600&family=Noto+Sans+JP:wght@400;600&display=swap');
*{margin:0;padding:0;box-sizing:border-box}
:root{--ease-out:cubic-bezier(.23,1,.32,1);--ease-in-out:cubic-bezier(.77,0,.175,1)}
body{font-family:'Quicksand','Noto Sans SC','Noto Sans KR','Noto Sans JP',sans-serif;color:#4a3728;overflow:hidden;user-select:none;-webkit-tap-highlight-color:transparent}
@keyframes fl{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
@keyframes fi{from{opacity:0;transform:translateY(12px) scale(.98)}to{opacity:1;transform:translateY(0) scale(1)}}
@keyframes su{from{opacity:0;transform:translateY(24px) scale(.97)}to{opacity:1;transform:translateY(0) scale(1)}}
@keyframes cb{0%{transform:scale(1)}40%{transform:translateY(-16px) scale(1.15)}100%{transform:scale(1)}}
@keyframes dr{0%{transform:translateX(-80px);opacity:0}10%{opacity:.5}90%{opacity:.5}100%{transform:translateX(calc(100vw+80px));opacity:0}}
@keyframes tp{0%,100%{box-shadow:0 0 0 0 rgba(0,152,234,.35)}70%{box-shadow:0 0 0 10px rgba(0,152,234,0)}}
@keyframes bw{0%{opacity:.8;transform:translateY(0) scale(1)}100%{opacity:0;transform:translateY(-25px) scale(1.4)}}
.tap{transition:transform 160ms var(--ease-out),box-shadow 200ms var(--ease-out),filter 200ms var(--ease-out)}
.tap:active{transform:scale(.97)}
@media (hover:hover) and (pointer:fine){.tap:not(:active):hover{transform:translateY(-1px)}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:80ms!important}.tap:not(:active):hover{transform:none}.tap:active{transform:scale(.99)}}`;

// ─── LANG CONTEXT ────────────────────────────────────────
const LangCtx = createContext("en");
const useLang = () => useContext(LangCtx);
const t = (key, lang) => TX[key]?.[lang] || TX[key]?.en || key;
const ingN = (id, lang) => ING_N[id]?.[lang] || ING_N[id]?.en || id;
const recN = (id, lang) => REC_N[id]?.[lang] || REC_N[id]?.en || id;
const islN = (id, lang) => ISL_N[id]?.n?.[lang] || ISL_N[id]?.n?.en || id;
const islD = (id, lang) => ISL_N[id]?.d?.[lang] || ISL_N[id]?.d?.en || "";
const gstN = (id, lang) => GUEST_N[id]?.n?.[lang] || GUEST_N[id]?.n?.en || id;
const gstD = (id, lv, lang) => GUEST_N[id]?.d?.[lv]?.[lang] || GUEST_N[id]?.d?.[lv]?.en || "";
const shpN = (id, lang) => SHOP_N[id]?.n?.[lang] || SHOP_N[id]?.n?.en || id;
const shpD = (id, lang) => SHOP_N[id]?.d?.[lang] || SHOP_N[id]?.d?.en || "";
const achN = (id, lang) => ACH_N[id]?.n?.[lang] || ACH_N[id]?.n?.en || id;
const achC = (id, lang) => ACH_N[id]?.c?.[lang] || ACH_N[id]?.c?.en || "";

// ─── UI PRIMITIVES ───────────────────────────────────────
const Cl=({p,d})=><div style={{position:"absolute",top:p,left:0,fontSize:40,opacity:.35,animation:`dr ${22+d*5}s linear ${d}s infinite`,pointerEvents:"none",zIndex:0}}>☁️</div>;
const BG=({ch,v})=>{const g={day:"linear-gradient(180deg,#7ec8e3,#aed9ea 30%,#d4eaf7 60%,#fef9ef)",warm:"linear-gradient(180deg,#f7c59f,#f4d9c6 30%,#fef3e8 60%,#fff9f0)",isl:"linear-gradient(180deg,#89CFF0,#b8e0f7 40%,#e8f4f8)"};
return<div style={{width:"100vw",height:"100vh",background:g[v||"day"],position:"relative",overflow:"hidden",display:"flex",flexDirection:"column"}}><Cl p="6%" d={0}/><Cl p="18%" d={4}/><Cl p="28%" d={9}/>{ch}</div>};
const B=({ch,oc,c,sm,dis,gl,s})=><button className={dis?undefined:"tap"} onClick={dis?undefined:oc} style={{fontFamily:"inherit",fontSize:sm?13:15,fontWeight:600,padding:sm?"8px 16px":"12px 24px",borderRadius:20,border:"2px solid rgba(255,255,255,.4)",background:dis?"#ccc":(c||"linear-gradient(135deg,#e8a87c,#d4a574)"),color:"#fff",cursor:dis?"not-allowed":"pointer",boxShadow:gl?"0 4px 15px rgba(232,168,124,.4)":"0 3px 10px rgba(74,55,40,.12)",opacity:dis?.6:1,textShadow:"0 1px 2px rgba(0,0,0,.15)",...s}}>{ch}</button>;
const TB=({ch,oc,sm,dis})=><button className={dis?undefined:"tap"} onClick={dis?undefined:oc} style={{fontFamily:"inherit",fontSize:sm?12:14,fontWeight:700,padding:sm?"6px 14px":"10px 20px",borderRadius:16,border:"2px solid rgba(0,152,234,.3)",background:dis?"#ccc":"linear-gradient(135deg,#0098EA,#0077b8)",color:"#fff",cursor:dis?"not-allowed":"pointer",boxShadow:"0 3px 12px rgba(0,152,234,.3)",opacity:dis?.6:1,animation:dis?"none":"tp 2s infinite"}}>{ch}</button>;
const C=({ch,s,oc})=><div onClick={oc} className={oc?"tap":undefined} style={{background:"rgba(255,255,255,.85)",backdropFilter:"blur(10px)",borderRadius:18,padding:16,boxShadow:"0 4px 20px rgba(74,55,40,.12),inset 0 1px 0 rgba(255,255,255,.8)",border:"1px solid rgba(255,255,255,.6)",cursor:oc?"pointer":"default",animation:"fi .4s var(--ease-out)",...s}}>{ch}</div>;
const TT=({ch,sub})=><div style={{textAlign:"center",marginBottom:14,animation:"fi .5s var(--ease-out)"}}><h2 style={{fontFamily:"'Playfair Display',serif",fontSize:24,fontWeight:700,color:"#7c5e47",marginBottom:4}}>{ch}</h2>{sub&&<p style={{fontSize:12,color:"#7c6a5a",fontWeight:500}}>{sub}</p>}</div>;

const HUD=({coins,scr,go,wa,lang,setLang})=>{
  const[lp,setLp]=useState(false);
  return<div style={{position:"absolute",top:0,left:0,right:0,zIndex:100,padding:"10px 14px",display:"flex",justifyContent:"space-between",alignItems:"center",background:"linear-gradient(180deg,rgba(255,255,255,.92),rgba(255,255,255,0))",backdropFilter:"blur(5px)"}}>
    <div style={{display:"flex",alignItems:"center",gap:6}}>
      <span style={{fontSize:20}}>💰</span><span style={{fontWeight:700,fontSize:16,color:"#7c5e47"}}>{coins}</span>
      {wa&&<span style={{fontSize:9,color:"#0098EA",fontWeight:700,background:"rgba(0,152,234,.1)",padding:"2px 6px",borderRadius:6}}>TON</span>}
    </div>
    <div style={{display:"flex",gap:5}}>
      {[{k:"cafe",e:"🏠"},{k:"map",e:"🗺️"},{k:"inv",e:"🎒"},{k:"craft",e:"⚗️"},{k:"shop",e:"💎"},{k:"wall",e:"💳"}].map(({k,e})=>
        <button key={k} className="tap" onClick={()=>go(k)} style={{width:32,height:32,borderRadius:9,border:scr===k?"2px solid #e8a87c":"1px solid rgba(255,255,255,.5)",background:scr===k?"#fff5e1":"rgba(255,255,255,.85)",fontSize:15,cursor:"pointer",boxShadow:"0 2px 6px rgba(74,55,40,.12)",display:"flex",alignItems:"center",justifyContent:"center"}}>{e}</button>)}
      <div style={{position:"relative"}}>
        <button className="tap" onClick={()=>setLp(!lp)} style={{width:32,height:32,borderRadius:9,border:"1px solid rgba(255,255,255,.5)",background:lp?"#fff5e1":"rgba(255,255,255,.85)",fontSize:14,cursor:"pointer",boxShadow:"0 2px 6px rgba(74,55,40,.12)",display:"flex",alignItems:"center",justifyContent:"center"}}>{LANGS.find(l=>l.code===lang)?.flag||"🌐"}</button>
        {lp&&<div style={{position:"absolute",right:0,top:38,background:"#fff",borderRadius:14,boxShadow:"0 8px 30px rgba(0,0,0,.15)",padding:6,zIndex:200,minWidth:140,transformOrigin:"top right",animation:"fi .18s var(--ease-out)"}}>
          {LANGS.map(l=><button key={l.code} className="tap" onClick={()=>{setLang(l.code);setLp(false)}} style={{display:"flex",alignItems:"center",gap:8,width:"100%",padding:"8px 12px",border:"none",background:lang===l.code?"rgba(232,168,124,.15)":"transparent",borderRadius:10,cursor:"pointer",fontSize:13,fontWeight:lang===l.code?700:500,fontFamily:"inherit",color:"#4a3728"}}><span>{l.flag}</span>{l.name}</button>)}
        </div>}
      </div>
    </div>
  </div>};

// ─── WALLET HOOK ─────────────────────────────────────────
const useW=()=>{const[a,sA]=useState(null);const[b,sB]=useState(false);
  const conn=async ()=>{sB(true);await new Promise(r=>setTimeout(r,1500));const x="UQ"+Array.from({length:46},()=>"0123456789ABCDEFabcdef"[Math.floor(Math.random()*22)]).join("");sA(x);sB(false);return x};
  const disc=()=>sA(null);
  const send=async ()=>{await new Promise(r=>setTimeout(r,1800));return{ok:true,h:"tx_"+Date.now().toString(36)}};
  return{a,b,conn,disc,send}};

// ─── REDUCER ─────────────────────────────────────────────
function ckA(s){const a=[...s.achs];let b=0;const c=(id,ok)=>{if(!a.includes(id)&&ok){a.push(id);b+=(ACH_D.find(x=>x.id===id)?.rw||0)}};
c("brew1",s.brewed>=1);c("guest1",s.served>=1);c("expl",s.visited.length>=3);c("master",s.recipes.length>=5);c("friend",Object.values(s.rels).some(r=>r>=50));c("rich",s.coins>=500);c("web3",!!s.wallet);return{...s,achs:a,coins:s.coins+b}}

function red(s,a){let n={...s};switch(a.type){
case"AI":n.inv={...n.inv,[a.id]:(n.inv[a.id]||0)+(a.q||1)};break;
case"AC":n.coins+=a.v;break;
case"CR":{const r=REC_D[a.id];if(!r)break;const iv={...n.inv};for(const[k,v]of Object.entries(r.ing))iv[k]=Math.max(0,(iv[k]||0)-v);n.inv=iv;n.brewed+=1;break}
case"DR":if(!n.recipes.includes(a.id))n.recipes=[...n.recipes,a.id];break;
case"VI":if(!n.visited.includes(a.id))n.visited=[...n.visited,a.id];break;
case"UL":if(!n.unlocked.includes(a.id)){n.unlocked=[...n.unlocked,a.id];n.tonSpent=(n.tonSpent||0)+(a.t||0)}break;
case"RL":n.rels={...n.rels,[a.id]:Math.min(100,(n.rels[a.id]||0)+a.v)};break;
case"SV":n.served+=1;break;
case"UP":{const nl=CLVL[n.cafeLv];if(nl&&n.coins>=nl.cost){n.coins-=nl.cost;n.cafeLv+=1}break}
case"UT":n.cafeLv=Math.min(n.cafeLv+1,CLVL.length);n.tonSpent=(n.tonSpent||0)+(a.t||0);break;
case"WA":n.wallet=a.v;break;case"SG":n.aG=a.v;break;case"SI":n.aI=a.v;break;case"SL":n.lang=a.v;break;
case"BY":{n.tonSpent=(n.tonSpent||0)+(a.t||0);
if(a.id==="starter"){const iv={...n.inv};Object.keys(ING_D).forEach(k=>iv[k]=(iv[k]||0)+5);n.inv=iv;n.coins+=200}
if(a.id==="rare")n.inv={...n.inv,dust:(n.inv.dust||0)+3,cream:(n.inv.cream||0)+3};
if(a.id==="coins_s")n.coins+=500;if(a.id==="coins_l")n.coins+=2000;
if(a.id==="recipe"){const u=Object.keys(REC_D).filter(k=>!n.recipes.includes(k));if(u.length)n.recipes=[...n.recipes,u[0]]}
if(a.id==="vip")n.vipUntil=Date.now()+86400000;break}
case"LD":return a.st;
case"STREAK":{const today=new Date().toDateString();if(n.lastLogin!==today){const yesterday=new Date(Date.now()-86400000).toDateString();n.streak=(n.lastLogin===yesterday)?(n.streak||0)+1:1;n.lastLogin=today;const rewards=[20,40,60,100,150,200,300];n.coins+=(rewards[Math.min(n.streak-1,6)]||20)}break}
case"USE_NRG":if((n.energy||0)>0)n.energy-=1;break;
case"REGEN_NRG":{const now=Date.now();const last=n.lastEnergy||now;const mins=Math.floor((now-last)/60000);if(mins>0){n.energy=Math.min(10,(n.energy||0)+mins);n.lastEnergy=now}break}
default:break}return ckA(n)}

// ─── SCREENS ─────────────────────────────────────────────
const Splash=({go,L})=><BG v="warm" ch={<div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:20,padding:30}}>
  <div style={{fontSize:80,animation:"fl 4s ease-in-out infinite"}}>☕</div>
  <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:32,fontWeight:700,color:"#7c5e47",textAlign:"center",lineHeight:1.2,animation:"fi 1s"}}>{t("title",L)}</h1>
  <p style={{fontSize:14,color:"#7c6a5a",textAlign:"center",maxWidth:300,lineHeight:1.6,animation:"fi 1.2s"}}>{t("subtitle",L)}</p>
  <div style={{animation:"fi 1.5s"}}><B oc={go} gl ch={t("start",L)} s={{fontSize:17,padding:"14px 36px"}}/></div>
  <span style={{fontSize:11,color:"#7c6a5a"}}><span style={{color:"#0098EA",fontWeight:700}}>TON</span> Powered</span>
</div>}/>;

const Cafe=({s,d,go,L,sL})=>{const lv=CLVL[s.cafeLv-1],gs=Object.keys(GUEST_D).filter((_,i)=>i<Math.min(lv.tbl,4)),vip=s.vipUntil&&Date.now()<s.vipUntil;
  const[showStreak,setShowStreak]=useState(false);
  useEffect(()=>{const today=new Date().toDateString();if(s.lastLogin!==today){d({type:"STREAK"});setShowStreak(true)}d({type:"REGEN_NRG"})},[]);
return<BG v="warm" ch={<><HUD coins={s.coins} scr="cafe" go={go} wa={s.wallet} lang={L} setLang={sL}/>
<div style={{flex:1,padding:"66px 16px 20px",overflow:"auto",display:"flex",flexDirection:"column",gap:14}}>
  {showStreak&&<C s={{textAlign:"center",background:"linear-gradient(135deg,rgba(212,165,116,.2),rgba(255,245,225,.95))",border:"2px solid #d4a574",animation:"su .4s ease-out",position:"relative",zIndex:10}} ch={<>
    <div style={{fontSize:48,marginBottom:6,animation:"cb .6s"}}>🔥</div>
    <div style={{fontFamily:"'Playfair Display',serif",fontSize:22,fontWeight:700,color:"#7c5e47",marginBottom:4}}>{s.streak} {s.streak===1?"Day":"Days"}!</div>
    <div style={{fontSize:13,color:"#7c6a5a",marginBottom:4}}>Daily login streak</div>
    <div style={{fontSize:18,fontWeight:700,color:"#d4a574",marginBottom:10}}>+{[20,40,60,100,150,200,300][Math.min((s.streak||1)-1,6)]} 💰</div>
    <div style={{display:"flex",justifyContent:"center",gap:4,marginBottom:12}}>{[1,2,3,4,5,6,7].map(d=><div key={d} style={{width:28,height:28,borderRadius:8,background:d<=s.streak?"linear-gradient(135deg,#e8a87c,#d4a574)":"#e8e0d5",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,color:d<=s.streak?"#fff":"#aaa"}}>{d}</div>)}</div>
    <B sm oc={()=>setShowStreak(false)} gl ch="🎉 Claim!"/>
  </>}/>}
  <div style={{display:"flex",gap:8,alignItems:"center",padding:"6px 12px",borderRadius:12,background:"rgba(255,255,255,.6)"}}>
    <span style={{fontSize:14}}>⚡</span>
    <div style={{flex:1,height:8,borderRadius:4,background:"#e8e0d5",overflow:"hidden"}}><div style={{width:`${(s.energy||0)*10}%`,height:"100%",borderRadius:4,background:(s.energy||0)>3?"linear-gradient(90deg,#7ec8e3,#5ba8c8)":"linear-gradient(90deg,#e88,#c55)",transition:"width .5s"}}/></div>
    <span style={{fontSize:12,fontWeight:700,color:"#7c6a5a"}}>{s.energy||0}/10</span>
    <span style={{fontSize:10,color:"#aaa"}}>⏱ 1/min</span>
  </div>
  <C s={{textAlign:"center",background:"linear-gradient(135deg,rgba(255,245,225,.95),rgba(254,249,239,.95))",position:"relative"}} ch={<>
    {vip&&<div style={{position:"absolute",top:8,right:12,fontSize:11,fontWeight:700,color:"#d4a574",background:"rgba(212,165,116,.15)",padding:"3px 8px",borderRadius:8}}>👑 {t("vipActive",L)}</div>}
    <div style={{fontSize:50,marginBottom:8,animation:"fl 5s ease-in-out infinite"}}>🎈</div>
    <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:20,fontWeight:700,color:"#7c5e47",marginBottom:4}}>{t("title",L)}</h3>
    <p style={{fontSize:12,color:"#7c6a5a"}}>Lvl {s.cafeLv} • {lv.tbl} {t("tables",L)}</p>
    <div style={{marginTop:12,display:"flex",gap:8,justifyContent:"center",flexWrap:"wrap"}}>
      <B sm oc={()=>go("craft")} c="linear-gradient(135deg,#a8c5a0,#8bb580)" ch={`⚗️ ${t("brew",L)}`}/>
      <B sm oc={()=>go("map")} c="linear-gradient(135deg,#7ec8e3,#5ba8c8)" ch={`🗺️ ${t("explore",L)}`}/>
      <B sm oc={()=>go("shop")} c="linear-gradient(135deg,#0098EA,#0077b8)" ch={`💎 ${t("shop",L)}`}/>
    </div></>}/>
  <TT ch={`👥 ${t("guests",L)}`} sub={t("whoVisits",L)}/>
  {gs.map((gk,i)=>{const rel=s.rels[gk]||0,dk=rel>=75?75:rel>=50?50:rel>=25?25:0;
    return<C key={gk} s={{display:"flex",gap:12,alignItems:"flex-start"}} ch={<>
      <div style={{fontSize:38,width:52,height:52,borderRadius:14,background:"linear-gradient(135deg,#fff5e1,#fef9ef)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,animation:`fl ${3+i*.5}s ease-in-out infinite`}}>{GUEST_D[gk].emoji}</div>
      <div style={{flex:1,minWidth:0}}>
        <div style={{fontWeight:700,fontSize:14,marginBottom:2}}>{gstN(gk,L)}</div>
        <div style={{fontSize:11,color:"#7c6a5a",marginBottom:6,lineHeight:1.4}}>"{gstD(gk,dk,L)}"</div>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <div style={{flex:1,height:6,borderRadius:3,background:"#e8e0d5",overflow:"hidden"}}><div style={{width:`${rel}%`,height:"100%",borderRadius:3,background:rel>50?"linear-gradient(90deg,#a8c5a0,#7ab56e)":"linear-gradient(90deg,#e8a87c,#d4a574)",transition:"width .5s"}}/></div>
          <span style={{fontSize:11,fontWeight:600,color:"#7c6a5a"}}>💕{rel}</span>
        </div>
      </div>
      <B sm oc={()=>{d({type:"SG",v:gk});go("serve")}} c="linear-gradient(135deg,#e8a87c,#d4a574)" ch={t("serve",L)}/>
    </>}/>})}
  <C oc={()=>go("ach")} ch={<div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}><span style={{fontWeight:600,fontSize:13}}>🏆 {t("achTitle",L)} ({s.achs.length}/{ACH_D.length})</span><span style={{color:"#7c6a5a"}}>→</span></div>}/>
</div></>}/>};

const MapS=({s,d,go,L,sL})=><BG v="day" ch={<><HUD coins={s.coins} scr="map" go={go} wa={s.wallet} lang={L} setLang={sL}/>
<div style={{flex:1,padding:"66px 16px 20px",overflow:"auto"}}><TT ch={`🗺️ ${t("mapTitle",L)}`} sub={t("mapSub",L)}/>
<div style={{display:"flex",flexDirection:"column",gap:12}}>{Object.keys(ISL_D).map((ik,i)=>{const isl=ISL_D[ik],ul=s.unlocked.includes(ik),vis=s.visited.includes(ik);
  return<C key={ik} oc={ul?()=>{d({type:"VI",id:ik});d({type:"SI",v:ik});go("isl")}:()=>go("shop")} s={{display:"flex",gap:12,alignItems:"center",background:`linear-gradient(135deg,${isl.color}${ul?"30":"10"},rgba(255,255,255,.85))`,border:`2px solid ${isl.color}${ul?"60":"20"}`,opacity:ul?1:.7}} ch={<>
    <div style={{fontSize:40,width:56,height:56,borderRadius:16,background:`${isl.color}${ul?"40":"15"}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,animation:ul?`fl ${4+i}s ease-in-out infinite`:"none"}}>{isl.emoji}</div>
    <div style={{flex:1}}><div style={{fontWeight:700,fontSize:15,marginBottom:3}}>{islN(ik,L)} {!ul?"🔒":vis?"✅":"🆕"}</div>
      <div style={{fontSize:12,color:"#7c6a5a",lineHeight:1.4,marginBottom:6}}>{islD(ik,L)}</div>
      {ul?<div style={{display:"flex",gap:4,flexWrap:"wrap"}}>{isl.ing.map(id=><span key={id} style={{fontSize:11,padding:"3px 8px",borderRadius:10,background:"rgba(255,255,255,.7)",fontWeight:600}}>{ING_D[id].emoji} {ingN(id,L)}</span>)}</div>
      :<span style={{fontSize:12,fontWeight:600,color:"#0098EA"}}>💎 {isl.ton} TON {t("unlockFor",L)}</span>}
    </div></>}/>})}</div></div></>}/>;

const IslS=({s,d,go,L,sL})=>{const ik=s.aI||"start",isl=ISL_D[ik];const[busy,sB]=useState(false);const[found,sF]=useState([]);
  const col=()=>{if(busy)return;if((s.energy||0)<=0){sF(p=>[{id:"no_energy",q:0,t:Date.now()},...p]);return}d({type:"USE_NRG"});sB(true);const av=isl.ing,f=av[Math.floor(Math.random()*av.length)],q=ING_D[f].rarity==="rare"?1:Math.random()>.5?2:1;const lucky=Math.random()<0.15;
    setTimeout(()=>{d({type:"AI",id:f,q});if(lucky){d({type:"AC",v:Math.floor(Math.random()*30)+10})}sF(p=>[...p,{id:f,q,t:Date.now(),lucky}]);sB(false)},800)};
  return<BG v="isl" ch={<><HUD coins={s.coins} scr="" go={go} wa={s.wallet} lang={L} setLang={sL}/>
  <div style={{flex:1,padding:"66px 16px 20px",overflow:"auto",display:"flex",flexDirection:"column"}}>
    <C s={{textAlign:"center",marginBottom:16,background:`linear-gradient(135deg,${isl.color}40,rgba(255,255,255,.85))`,border:`2px solid ${isl.color}60`}} ch={<>
      <div style={{fontSize:56,marginBottom:8,animation:"fl 4s ease-in-out infinite"}}>{isl.emoji}</div>
      <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:22,fontWeight:700,color:"#7c5e47"}}>{islN(ik,L)}</h3><p style={{fontSize:12,color:"#7c6a5a"}}>{islD(ik,L)}</p></>}/>
    <div style={{display:"flex",gap:8,alignItems:"center",padding:"6px 12px",borderRadius:12,background:"rgba(255,255,255,.6)",marginBottom:12}}>
      <span style={{fontSize:14}}>⚡</span>
      <div style={{flex:1,height:8,borderRadius:4,background:"#e8e0d5",overflow:"hidden"}}><div style={{width:`${(s.energy||0)*10}%`,height:"100%",borderRadius:4,background:(s.energy||0)>3?"linear-gradient(90deg,#7ec8e3,#5ba8c8)":"linear-gradient(90deg,#e88,#c55)",transition:"width .5s"}}/></div>
      <span style={{fontSize:12,fontWeight:700,color:"#7c6a5a"}}>{s.energy||0}/10</span>
    </div>
    <div style={{textAlign:"center",marginBottom:16}}><B oc={col} gl dis={busy||(s.energy||0)<=0} s={{fontSize:16,padding:"14px 36px",background:busy?"#ccc":(s.energy||0)<=0?"#ddd":`linear-gradient(135deg,${isl.color},${isl.color}cc)`}} ch={busy?`✨ ${t("searching",L)}`:(s.energy||0)<=0?`⚡ No energy`:`🔍 ${t("collect",L)}`}/></div>
    {found.length>0&&<div style={{display:"flex",flexDirection:"column",gap:8}}>{found.map(c=>c.id==="no_energy"?<C key={c.t} s={{textAlign:"center",padding:12,animation:"su .4s",background:"linear-gradient(135deg,rgba(244,194,194,.2),rgba(255,255,255,.85))"}} ch={<><span style={{fontSize:22}}>⚡</span><span style={{fontSize:13,color:"#b55",fontWeight:600,marginLeft:8}}>No energy! Wait or buy refill in shop</span></>}/>:<C key={c.t} s={{display:"flex",alignItems:"center",gap:10,padding:12,animation:"su .4s",background:c.lucky?"linear-gradient(135deg,rgba(212,165,116,.15),rgba(255,245,225,.9))":undefined,border:c.lucky?"2px solid #d4a574":undefined}} ch={<><span style={{fontSize:26}}>{ING_D[c.id].emoji}</span><span style={{fontWeight:600,fontSize:14}}>{ingN(c.id,L)} x{c.q}</span>{c.lucky&&<span style={{fontSize:12,fontWeight:700,color:"#d4a574",marginLeft:"auto",padding:"2px 8px",borderRadius:8,background:"rgba(212,165,116,.15)"}}>LUCKY! +coins</span>}{!c.lucky&&<span style={{marginLeft:"auto",fontSize:11,fontWeight:600,color:"#5a8a4f",padding:"2px 8px",borderRadius:8,background:"rgba(168,197,160,.2)"}}>+{c.q}</span>}</>}/>)}</div>}
    <div style={{flex:1}}/><B oc={()=>go("map")} sm s={{alignSelf:"center",marginBottom:16,background:"linear-gradient(135deg,#7ec8e3,#5ba8c8)"}} ch={t("backMap",L)}/>
  </div></>}/>};

const CraftS=({s,d,go,L,sL})=>{const[br,sBr]=useState(null);const[res,sR]=useState(null);const vip=s.vipUntil&&Date.now()<s.vipUntil;
  const ok=r=>Object.entries(r.ing).every(([k,v])=>(s.inv[k]||0)>=v);
  const brew=id=>{if(br)return;const r=REC_D[id];if(!ok(r))return;sBr(id);sR(null);
    setTimeout(()=>{const p=Math.random()>.6;d({type:"CR",id});let e=p?Math.round(r.price*1.3):r.price;if(vip)e*=2;d({type:"AC",v:e});sR({id,p,e});sBr(null)},1500)};
  const disc=Object.keys(REC_D).filter(k=>s.recipes.includes(k)),und=Object.keys(REC_D).filter(k=>!s.recipes.includes(k));
  return<BG v="warm" ch={<><HUD coins={s.coins} scr="craft" go={go} wa={s.wallet} lang={L} setLang={sL}/>
  <div style={{flex:1,padding:"66px 16px 20px",overflow:"auto"}}>
    <TT ch={`⚗️ ${t("craftTitle",L)}`} sub={`${disc.length}/${Object.keys(REC_D).length} ${t("recipes",L)}`}/>
    {vip&&<C s={{textAlign:"center",padding:10,marginBottom:12,border:"2px solid rgba(212,165,116,.3)"}} ch={<span style={{fontSize:13,fontWeight:700,color:"#d4a574"}}>👑 {t("vipActive",L)}</span>}/>}
    {res&&<C s={{textAlign:"center",marginBottom:14,animation:"su .3s",border:res.p?"2px solid #d4a574":undefined}} ch={<>
      <div style={{fontSize:38,marginBottom:6,animation:"cb .6s"}}>{res.p?"⭐":"✅"}</div>
      <div style={{fontWeight:700,fontSize:15}}>{res.p?t("perfect",L):t("good",L)}</div>
      <div style={{fontSize:13,color:"#7c6a5a"}}>{REC_D[res.id].emoji} {recN(res.id,L)} → +{res.e} 💰</div>
      <B sm oc={()=>sR(null)} ch="OK" s={{marginTop:10}}/></>}/>}
    <div style={{display:"flex",flexDirection:"column",gap:10}}>
      {disc.map(rk=>{const r=REC_D[rk],can=ok(r),isB=br===rk;return<C key={rk} s={{opacity:isB?.7:1}} ch={
        <div style={{display:"flex",gap:12,alignItems:"flex-start"}}>
          <div style={{fontSize:34,width:48,height:48,borderRadius:12,background:"linear-gradient(135deg,#fff5e1,#fef9ef)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,position:"relative"}}>{r.emoji}{isB&&<div style={{position:"absolute",top:-8,fontSize:14,animation:"bw 1s infinite"}}>💨</div>}</div>
          <div style={{flex:1}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:2}}><span style={{fontWeight:700,fontSize:14}}>{recN(rk,L)} {r.prem&&"💎"}</span><span style={{fontWeight:700,fontSize:13,color:"#d4a574"}}>{r.price}{vip?"×2":""} 💰</span></div>
            <div style={{display:"flex",gap:4,flexWrap:"wrap",marginBottom:8}}>
              {Object.entries(r.ing).map(([k,v])=>{const h=(s.inv[k]||0)>=v;return<span key={k} style={{fontSize:11,padding:"3px 7px",borderRadius:8,fontWeight:600,background:h?"rgba(168,197,160,.25)":"rgba(244,194,194,.3)",color:h?"#5a8a4f":"#b55"}}>{ING_D[k].emoji}{v}({s.inv[k]||0})</span>})}
            </div>
            <B sm dis={!can||!!br} oc={()=>brew(rk)} c={can?"linear-gradient(135deg,#a8c5a0,#7ab56e)":undefined} ch={isB?`⏳ ${t("brewing",L)}`:can?`☕ ${t("brewBtn",L)}`:t("noIng",L)}/>
          </div></div>}/>})}
    </div>
    {und.length>0&&<><div style={{marginTop:18,marginBottom:10,fontWeight:600,fontSize:13,color:"#7c6a5a",textAlign:"center"}}>🔒 {t("undiscovered",L)} ({und.length})</div>
      {und.map(k=><C key={k} s={{opacity:.5,textAlign:"center",padding:10,marginBottom:6}} ch={<span style={{fontSize:12,color:"#7c6a5a"}}>❓ {t("expOrBuy",L)}</span>}/>)}</>}
    <C s={{marginTop:14,textAlign:"center"}} ch={<><div style={{fontSize:13,fontWeight:600,marginBottom:6}}>🧪 {t("experiment",L)}</div>
      <B sm oc={()=>{const u=Object.keys(REC_D).filter(k=>!s.recipes.includes(k));if(u.length){const nr=u[0],r=REC_D[nr];if(ok(r)){d({type:"DR",id:nr});d({type:"CR",id:nr});d({type:"AC",v:r.price});sR({id:nr,p:true,e:r.price})}}}} c="linear-gradient(135deg,#c9b1d0,#a890b8)" ch={`✨ ${t("mixIng",L)}`}/></>}/>
  </div></>}/>};

const ServeS=({s,d,go,L,sL})=>{const gk=s.aG||"zef",gd=GUEST_D[gk],rel=s.rels[gk]||0;const[sv,sSv]=useState(null);const vip=s.vipUntil&&Date.now()<s.vipUntil;
  const serve=rid=>{const r=REC_D[rid],fav=gd.fav.includes(rid),bon=fav?15:5,cb=fav?Math.round(r.price*(vip?1:.5)):0;
    d({type:"CR",id:rid});d({type:"RL",id:gk,v:bon});if(cb>0)d({type:"AC",v:cb});d({type:"SV"});sSv({rid,fav,bon,cb})};
  const avail=s.recipes.filter(id=>{const r=REC_D[id];return r&&Object.entries(r.ing).every(([k,v])=>(s.inv[k]||0)>=v)});
  return<BG v="warm" ch={<><HUD coins={s.coins} scr="" go={go} wa={s.wallet} lang={L} setLang={sL}/>
  <div style={{flex:1,padding:"66px 16px 20px",overflow:"auto"}}>
    <C s={{textAlign:"center",marginBottom:14}} ch={<>
      <div style={{fontSize:56,marginBottom:8,animation:"fl 4s ease-in-out infinite"}}>{gd.emoji}</div>
      <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:20,fontWeight:700,marginBottom:4}}>{gstN(gk,L)}</h3>
      <div style={{display:"flex",alignItems:"center",gap:8,justifyContent:"center",marginBottom:8}}><span style={{fontSize:12,fontWeight:600}}>💕{Math.min(rel,100)}/100</span><div style={{width:100,height:7,borderRadius:4,background:"#e8e0d5",overflow:"hidden"}}><div style={{width:`${Math.min(rel,100)}%`,height:"100%",borderRadius:4,background:"linear-gradient(90deg,#f4c2c2,#e8a87c)"}}/></div></div>
      <div style={{padding:10,borderRadius:10,background:"rgba(255,255,255,.6)",fontSize:12,fontStyle:"italic",color:"#7c6a5a"}}>"{gstD(gk,rel>=75?75:rel>=50?50:rel>=25?25:0,L)}"</div></>}/>
    {sv&&<C s={{textAlign:"center",marginBottom:14,animation:"su .3s"}} ch={<><div style={{fontSize:34,marginBottom:6}}>{sv.fav?"😍":"😊"}</div><div style={{fontWeight:700,fontSize:14}}>{sv.fav?t("loves",L):t("tasty",L)}</div><div style={{fontSize:12,color:"#7c6a5a"}}>💕+{sv.bon}{sv.cb>0&&` • 💰+${sv.cb}`}</div><B sm oc={()=>sSv(null)} ch={t("great",L)} s={{marginTop:8}}/></>}/>}
    <C s={{padding:10,marginBottom:10}} ch={<div style={{fontSize:11,color:"#7c6a5a",textAlign:"center"}}>💡 {t("favorites",L)}: <strong>{gd.fav.map(f=>recN(f,L)).join(", ")}</strong></div>}/>
    <TT ch={`☕ ${t("menu",L)}`}/>{avail.length===0?<C s={{textAlign:"center",padding:20}} ch={<><div style={{fontSize:30,marginBottom:8}}>😅</div><div style={{fontSize:13,color:"#7c6a5a",marginBottom:12}}>{t("noIngCollect",L)}</div><B sm oc={()=>go("map")} ch={`🗺️ ${t("goCollect",L)}`}/></>}/>
    :<div style={{display:"flex",flexDirection:"column",gap:8}}>{avail.map(rk=>{const r=REC_D[rk],fav=gd.fav.includes(rk);return<C key={rk} oc={!sv?()=>serve(rk):undefined} s={{display:"flex",alignItems:"center",gap:10,cursor:sv?"default":"pointer",border:fav?"2px solid rgba(232,168,124,.4)":undefined}} ch={<><span style={{fontSize:28}}>{r.emoji}</span><div style={{flex:1}}><div style={{fontWeight:700,fontSize:13}}>{recN(rk,L)} {fav&&"💕"}</div><div style={{fontSize:11,color:"#7c6a5a"}}>{Object.entries(r.ing).map(([k,v])=>`${ING_D[k].emoji}×${v}`).join(" ")}</div></div>{!sv&&<span style={{fontSize:12,fontWeight:600,color:"#e8a87c"}}>{t("serve",L)}→</span>}</>}/>})}</div>}
    <B oc={()=>go("cafe")} sm s={{display:"block",margin:"16px auto",background:"linear-gradient(135deg,#b08968,#7c5e47)"}} ch={t("backCafe",L)}/>
  </div></>}/>};

const InvS=({s,go,L,sL})=>{const items=Object.entries(s.inv).filter(([_,q])=>q>0);
  return<BG v="day" ch={<><HUD coins={s.coins} scr="inv" go={go} wa={s.wallet} lang={L} setLang={sL}/>
  <div style={{flex:1,padding:"66px 16px 20px",overflow:"auto"}}><TT ch={`🎒 ${t("invTitle",L)}`} sub={`${items.length} ${t("types",L)}`}/>
    {items.length===0?<C s={{textAlign:"center",padding:24}} ch={<><div style={{fontSize:44,marginBottom:10}}>🌿</div><B sm oc={()=>go("map")} ch={`🗺️ ${t("goCollect",L)}`}/></>}/>
    :<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>{items.map(([k,q])=>{const ig=ING_D[k];return<C key={k} s={{textAlign:"center",padding:12,background:ig.rarity==="rare"?"linear-gradient(135deg,rgba(201,177,208,.2),rgba(255,255,255,.85))":undefined}} ch={<><div style={{fontSize:32,marginBottom:4}}>{ig.emoji}</div><div style={{fontWeight:700,fontSize:13}}>{ingN(k,L)}</div><div style={{fontSize:18,fontWeight:700,color:"#7c5e47"}}>×{q}</div><div style={{fontSize:10,marginTop:4,fontWeight:600,color:ig.rarity==="rare"?"#9a7bab":"#7c6a5a"}}>{ig.rarity==="rare"?`✨ ${t("rare",L)}`:t("common",L)}</div></>}/>})}</div>}
  </div></>}/>};

const ShopS=({s,d,go,w,L,sL})=>{const[by,sBy]=useState(null);const[res,sR]=useState(null);
  const buy=async (item)=>{if(!s.wallet){go("wall");return}if(by)return;sBy(item.id);sR(null);
    try{const tx=await w.send();if(tx.ok){d({type:"BY",id:item.id,t:item.ton});sR({ok:true,h:tx.h})}}catch(e){sR({ok:false})}sBy(null)};
  return<BG v="warm" ch={<><HUD coins={s.coins} scr="shop" go={go} wa={s.wallet} lang={L} setLang={sL}/>
  <div style={{flex:1,padding:"66px 16px 20px",overflow:"auto"}}>
    <TT ch={`💎 ${t("shopTitle",L)}`} sub={t("shopSub",L)}/>
    {res&&<C s={{textAlign:"center",marginBottom:14,animation:"su .3s"}} ch={<><div style={{fontSize:36,marginBottom:6}}>{res.ok?"🎉":"❌"}</div><div style={{fontWeight:700}}>{res.ok?t("buySuccess",L):t("buyError",L)}</div><B sm oc={()=>sR(null)} ch="OK" s={{marginTop:10}}/></>}/>}
    {!s.wallet&&<C s={{textAlign:"center",marginBottom:14,border:"2px solid rgba(0,152,234,.2)"}} ch={<><div style={{fontSize:13,color:"#7c6a5a",marginBottom:10}}>{t("connectFirst",L)}</div><TB sm oc={()=>go("wall")} ch={`🔗 ${t("connectWallet",L)}`}/></>}/>}
    <div style={{display:"flex",flexDirection:"column",gap:10}}>{SHOP_D.map(item=><C key={item.id} s={{display:"flex",gap:12,alignItems:"center"}} ch={<>
      <div style={{fontSize:36,width:52,height:52,borderRadius:14,background:"linear-gradient(135deg,#fff5e1,#fef9ef)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{item.emoji}</div>
      <div style={{flex:1}}><div style={{fontWeight:700,fontSize:14}}>{shpN(item.id,L)}</div><div style={{fontSize:12,color:"#7c6a5a"}}>{shpD(item.id,L)}</div></div>
      <TB sm oc={()=>buy(item)} dis={by===item.id||!s.wallet} ch={<>{by===item.id?"⏳":"💎"} {item.ton} TON</>}/>
    </>}/>)}</div>
    {Object.keys(ISL_D).filter(k=>!s.unlocked.includes(k)).length>0&&<>
      <div style={{marginTop:20,marginBottom:10,fontWeight:600,fontSize:14,textAlign:"center",color:"#7c6a5a"}}>🏝️ {t("unlockIslands",L)}</div>
      {Object.keys(ISL_D).filter(k=>!s.unlocked.includes(k)).map(ik=>{const isl=ISL_D[ik];return<C key={ik} s={{display:"flex",gap:12,alignItems:"center",marginBottom:8,background:`linear-gradient(135deg,${isl.color}20,rgba(255,255,255,.85))`}} ch={<>
        <div style={{fontSize:36,width:48,height:48,borderRadius:14,background:`${isl.color}30`,display:"flex",alignItems:"center",justifyContent:"center"}}>{isl.emoji}</div>
        <div style={{flex:1}}><div style={{fontWeight:700,fontSize:14}}>{islN(ik,L)}</div><div style={{fontSize:12,color:"#7c6a5a"}}>{islD(ik,L)}</div></div>
        <TB sm dis={!s.wallet} oc={async ()=>{if(!s.wallet)return;sBy(ik);const tx=await w.send();if(tx.ok)d({type:"UL",id:ik,t:isl.ton});sBy(null)}} ch={<>{by===ik?"⏳":"💎"} {isl.ton} TON</>}/>
      </>}/>})}</>}
    {s.cafeLv < CLVL.length && (() => {const nx=CLVL[s.cafeLv]; return <C s={{textAlign:"center",marginTop:16}} ch={<>
      <div style={{fontWeight:700,fontSize:15,marginBottom:4}}>⬆️ Lvl {nx.lv}</div>
      <div style={{display:"flex",gap:8,justifyContent:"center"}}>
        <B sm dis={s.coins < nx.cost} oc={()=>d({type:"UP"})} ch={`💰 ${nx.cost}`}/>
        <TB sm dis={!s.wallet} oc={async ()=>{if(!s.wallet)return;sBy("c");const tx=await w.send();if(tx.ok)d({type:"UT",t:nx.ton});sBy(null)}} ch={`💎 ${nx.ton} TON`}/>
      </div></>}/>})()}
  </div></>}/>};

const WallS=({s,d,go,w,L,sL})=><BG v="day" ch={<><HUD coins={s.coins} scr="wall" go={go} wa={s.wallet} lang={L} setLang={sL}/>
<div style={{flex:1,padding:"66px 16px 20px",overflow:"auto"}}>
  <TT ch={`💳 ${t("walletTitle",L)}`} sub="TON Connect"/>
  <C s={{textAlign:"center",marginBottom:16,background:"linear-gradient(135deg,rgba(0,152,234,.08),rgba(255,255,255,.85))",border:"2px solid rgba(0,152,234,.15)"}} ch={<>
    <div style={{fontSize:50,marginBottom:8}}>💎</div>
    {!s.wallet?<><h3 style={{fontFamily:"'Playfair Display',serif",fontSize:20,fontWeight:700,marginBottom:8}}>{t("connectWallet",L)}</h3>
      <p style={{fontSize:13,color:"#7c6a5a",marginBottom:16,lineHeight:1.5}}>{t("walletDesc",L)}</p>
      <TB oc={async ()=>{const a=await w.conn();if(a)d({type:"WA",v:a})}} dis={w.b} ch={w.b?`⏳ ${t("connecting",L)}`:`🔗 ${t("connectWallet",L)}`}/>
      <p style={{fontSize:11,color:"#7c6a5a",marginTop:10}}>Tonkeeper, TON Wallet, MyTonWallet</p></>
    :<><h3 style={{fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:700,marginBottom:6,color:"#0098EA"}}>{t("connected",L)} ✅</h3>
      <div style={{fontSize:12,color:"#7c6a5a",padding:"8px 12px",borderRadius:10,background:"rgba(0,152,234,.06)",fontFamily:"monospace",wordBreak:"break-all",marginBottom:12}}>{s.wallet.slice(0,8)}...{s.wallet.slice(-6)}</div>
      <div style={{display:"flex",gap:8,justifyContent:"center"}}>
        <B sm oc={()=>go("shop")} c="linear-gradient(135deg,#0098EA,#0077b8)" ch={`💎 ${t("shop",L)}`}/>
        <B sm oc={()=>{w.disc();d({type:"WA",v:null})}} c="linear-gradient(135deg,#e88,#c55)" ch={t("disconnect",L)}/>
      </div></>}</>}/>
  <C ch={<><div style={{fontWeight:700,fontSize:14,marginBottom:8}}>📊 {t("stats",L)}</div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
      {[{l:t("spent",L),v:`${(s.tonSpent||0).toFixed(2)}`,c:"#0098EA"},{l:t("level",L),v:`Lvl ${s.cafeLv}`,c:"#d4a574"},{l:t("coinsLabel",L),v:s.coins,c:"#e8a87c"},{l:t("achTitle",L),v:`${s.achs.length}/${ACH_D.length}`,c:"#a8c5a0"}].map(({l,v,c})=>
        <div key={l} style={{padding:"10px 12px",borderRadius:12,background:"rgba(255,255,255,.5)",textAlign:"center"}}><div style={{fontSize:11,color:"#7c6a5a",marginBottom:4}}>{l}</div><div style={{fontSize:16,fontWeight:700,color:c}}>{v}</div></div>)}
    </div></>}/>
</div></>}/>;

const AchS=({s,go,L,sL})=><BG v="day" ch={<><HUD coins={s.coins} scr="" go={go} wa={s.wallet} lang={L} setLang={sL}/>
<div style={{flex:1,padding:"66px 16px 20px",overflow:"auto"}}><TT ch={`🏆 ${t("achTitle",L)}`} sub={`${s.achs.length}/${ACH_D.length}`}/>
  <div style={{display:"flex",flexDirection:"column",gap:8}}>{ACH_D.map(a=>{const u=s.achs.includes(a.id);return<C key={a.id} s={{display:"flex",alignItems:"center",gap:12,opacity:u?1:.5}} ch={<>
    <div style={{fontSize:26,width:42,height:42,borderRadius:12,background:u?"#fff5e1":"#e8e0d5",display:"flex",alignItems:"center",justifyContent:"center"}}>{u?a.ic:"🔒"}</div>
    <div style={{flex:1}}><div style={{fontWeight:700,fontSize:13}}>{achN(a.id,L)}</div><div style={{fontSize:11,color:"#7c6a5a"}}>{achC(a.id,L)}</div></div>
    <span style={{fontSize:11,fontWeight:700,color:u?"#d4a574":"#7c6a5a"}}>{a.rw}💰</span></>}/>})}</div>
  <B oc={()=>go("cafe")} sm s={{display:"block",margin:"16px auto",background:"linear-gradient(135deg,#b08968,#7c5e47)"}} ch={t("back",L)}/>
</div></>}/>;

// ─── MAIN ────────────────────────────────────────────────
export default function App(){
  const[s,d]=useReducer(red,INIT);const[scr,go]=useState("splash");const[ld,sLd]=useState(false);const sv=useRef(null);const w=useW();

  // Detect language from Telegram or browser
  const detectLang=()=>{
    const tgLang=window.Telegram?.WebApp?.initDataUnsafe?.user?.language_code;
    if(tgLang){const m=LANGS.find(l=>tgLang.startsWith(l.code));if(m)return m.code}
    const bl=navigator.language||"en";const m2=LANGS.find(l=>bl.startsWith(l.code));
    return m2?m2.code:"en";
  };

  const[lang,setLangState]=useState("en");
  const setLang=(c)=>{setLangState(c);d({type:"SL",v:c})};

  useEffect(()=>{(async ()=>{try{const r=await window.storage.get("kc_v4");if(r?.value){const p=JSON.parse(r.value);d({type:"LD",st:{...INIT,...p}});setLangState(p.lang||detectLang());go("cafe");}else{setLangState(detectLang())}}catch(e){setLangState(detectLang())}sLd(true)})()},[]);

  useEffect(()=>{if(!ld||scr==="splash")return;if(sv.current)clearTimeout(sv.current);
    sv.current=setTimeout(async ()=>{try{const{aG,aI,...x}=s;await window.storage.set("kc_v4",JSON.stringify({...x,lang}))}catch(e){}},1000);
    return()=>{if(sv.current)clearTimeout(sv.current)}},[s,ld,scr,lang]);

  const p={s,d,go,w,L:lang,sL:setLang};
  return<LangCtx.Provider value={lang}><style>{CSS}</style>
    {scr==="splash"&&<Splash go={()=>go("cafe")} L={lang}/>}
    {scr==="cafe"&&<Cafe {...p}/>}{scr==="map"&&<MapS {...p}/>}{scr==="isl"&&<IslS {...p}/>}
    {scr==="craft"&&<CraftS {...p}/>}{scr==="serve"&&<ServeS {...p}/>}{scr==="inv"&&<InvS {...p}/>}
    {scr==="shop"&&<ShopS {...p}/>}{scr==="wall"&&<WallS {...p}/>}{scr==="ach"&&<AchS {...p}/>}
  </LangCtx.Provider>;
}
