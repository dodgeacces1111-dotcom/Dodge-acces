// ===== إعدادات الموقع (غيّر القيم اللي بين العلامات "" بس) =====
const SITE = {
  name: "DODGE-ACCES",
  arabicName: "DODGE-ACCES",
  tagline: "اكسسوارات بتفرق في إطلالتك",
  whatsapp: "201011168736",      // للواتساب: بصيغة دولية من غير + ولا صفر في الأول
  phone: "01011168736",          // الرقم اللي بيظهر للعملاء
  instagram: "https://www.instagram.com/dodge_acces",                 // الصق هنا لينك صفحتك على انستجرام (لازم يبدأ بـ https://)
  tiktok: "https://www.tiktok.com/@dodge_acces",                    // الصق هنا لينك حسابك على تيك توك (لازم يبدأ بـ https://)
  shippingHome: 100,             // الشحن للمحافظات لحد باب البيت
  shippingMetro: 50,             // الشحن في المترو
  ringBox: 50,                   // سعر علبة الهدية الافتراضي لكل الخواتم الحريمي (اكتب box: 0 في الخاتم لو مش عايز علبة)
  metroGovs: ["القاهرة", "الجيزة", "القليوبية"],   // المحافظات اللي بيتاح فيها الشحن في المترو
  currency: "جنيه",
  // ----- ربط لوحة الطلبات (Supabase) — راجع ملف guide.md -----
  supabaseUrl: "https://tvtheobwvvngjyjoraih.supabase.co",               // الصق هنا Project URL
  supabaseKey: "sb_publishable_UNUsp5zTgYvZWeoUK5kHBg_cgiiS-mO"                // الصق هنا الـ anon public key أو publishable key
};

// ===== المنتجات =====
// لإضافة منتج: انسخ الكتلة كلها من { لحد }, وحطها بعد الفاصلة اللي بعد المنتج اللي قبلها.
// id: كلمة إنجليزية بدون مسافات (مختلفة لكل منتج)
// gender: women (حريمي) أو men (رجالي) أو couples (كابلز)
// category: necklaces (سلاسل) أو bracelets (انسيالات) أو rings (خواتم) — الكابلز فيه سلاسل وانسيالات وخواتم
// image: اسم ملف الصورة اللي رفعته في الريبو
// images: اختياري، لو المنتج ليه أكتر من صورة اكتبهم كده ["a.jpg","b.jpg"] (الأولى هي الرئيسية)
// also: اختياري، لو عايز المنتج يظهر كمان في قسم تاني (مثال: also: "couples")
// soon: اختياري، اكتب soon: true علشان يظهر "هيتوفر قريب" ومينفعش يتطلب
// box: اختياري، سعر العلبة الهدية لو عايز العميل يقدر يضيفها (مثال: box: 50)
// colors: اختياري، مثال ["أسود","ذهبي","فضي"] — لو مفيش ألوان خليها []
const PRODUCTS = [
  {
    id: "anti-alnas",
    gender: "women",
    category: "necklaces",
    name: "سلسلة أنتي الناس",
    price: 250,
    image: "anti-alnas.jpg",
    desc: "سلسلة بكلمة \"أنتي الناس\" بخط عربي، لونها ذهبي.",
    colors: []
  },
  {
    id: "compo11",
    gender: "combo",
    category: "combo",
    name: "اسورتين مسمار واسورتين كارتير فضي ودهبي",
    price: 250,
    image: "compo1.jpeg",
    desc: "كومبو مميز",
    colors: [],
    box: 50
  },
  {
    id: "name-necklace",
    gender: "women",
    category: "necklaces",
    name: "سلسلة اسم عمولة",
    price: 200,
    image: "custom-name.jpg",
    desc: "سلسلة بالاسم اللي تختاره، بتتعمل مخصوص.",
    colors: ["ذهبي", "فضي"]
  },
  {
    id: "bouquet",
    gender: "women",
    category: "necklaces",
    name: "سلسلة البوكيه",
    price: 200,
    image: "bouquet.jpg",
    desc: "سلسلة بتصميم بوكيه ورد، لونها ذهبي.",
    colors: []
  },
  {
    id: "deer",
    gender: "women",
    category: "necklaces",
    name: "سلسلة الغزالة",
    price: 150,
    image: "deer.jpg",
    desc: "سلسلة بتصميم غصن وحجر لامع، لونها ذهبي.",
    colors: []
  },
  {
    id: "infinity",
    gender: "women",
    category: "necklaces",
    name: "سلسلة انفنتي",
    price: 150,
    image: "infinity.jpg",
    desc: "سلسلة بتصميم علامة اللانهاية، لونها ذهبي.",
    colors: []
  },
  {
    id: "lacoste",
    gender: "men",
    category: "bracelets",
    name: "انسيال لاكوست",
    price: 350,
    image: "lacoste.jpg",
    desc: "انسيال رجالي.",
    colors: ["فضي", "أسود"]
  },
  {
    id: "blaka1",
    gender: "men",
    category: "necklaces",
    name: "سلسلة بلاكة",
    price: 150,
    image: "blaka1.jpg",
    desc: "سلسلة رجالي ببلاكة مستطيلة.",
    colors: ["فضي", "أسود", "ذهبي"]
  },
  {
    id: "versace",
    gender: "men",
    category: "necklaces",
    name: "سلسلة فرزاتشي",
    price: 160,
    image: "versace.jpg",
    desc: "سلسلة رجالي ببلاكة دايرة.",
    colors: ["ذهبي", "أسود", "فضي"]
  },
  {
    id: "chess",
    gender: "men",
    category: "necklaces",
    name: "سلسلة شطرنج",
    price: 160,
    image: "chess.jpg",
    desc: "سلسلة رجالي ببلاكة بنقشة شطرنج.",
    colors: ["ذهبي", "أسود", "فضي"]
  },
  {
    id: "blaka2",
    gender: "men",
    category: "necklaces",
    name: "سلسلة بلاكة",
    price: 160,
    image: "blaka2.jpg",
    desc: "سلسلة رجالي بحجر أسود.",
    colors: ["ذهبي", "أسود", "فضي"]
  },
  {
    id: "lion",
    gender: "men",
    category: "necklaces",
    name: "سلسلة أسد",
    price: 160,
    image: "lion.jpg",
    desc: "سلسلة رجالي برأس أسد.",
    colors: ["ذهبي", "أسود", "فضي"]
  },
  {
    id: "always",
    gender: "couples",
    category: "necklaces",
    name: "سلسلة Always",
    price: 200,
    image: "always.jpg",
    desc: "سلسلة كابلز بكلمة Always. السعر للقطعة الواحدة.",
    colors: ["فضي", "ذهبي"]
  },
  {
    id: "bamboo",
    gender: "couples",
    category: "bracelets",
    name: "أسورة العضمة",
    price: 115,
    image: "bamboo.jpg",
    desc: "أسورة كابلز. السعر للقطعة الواحدة.",
    colors: ["فضي", "ذهبي"]
  },
  {
    id: "rope",
    gender: "couples",
    category: "bracelets",
    name: "انسيال المجدول",
    price: 100,
    image: "rope.jpg",
    desc: "انسيال كابلز مجدول. السعر للقطعة الواحدة.",
    colors: ["فضي", "ذهبي"]
  },
  {
    id: "croc",
    gender: "couples",
    category: "bracelets",
    name: "انسيال التمساح",
    price: 200,
    image: "croc.jpg",
    desc: "طقم انسيال كابلز، قطعتين فضي وذهبي بسعر 200.",
    colors: []
  },
  {
    id: "knot",
    gender: "couples",
    category: "bracelets",
    name: "انسيال عقدة",
    price: 160,
    image: "knot.jpg",
    desc: "انسيال كابلز بتصميم عقدة. السعر للقطعة الواحدة.",
    colors: ["فضي", "ذهبي"]
  },
  {
    id: "anta-omri",
    gender: "women",
    category: "rings",
    name: "خاتم أنت عمري",
    price: 75,
    image: "anta-omri-2.jpg",
    desc: "خاتم ذهبي بنقش عربي. ممكن تضيف علبة هدية.",
    colors: [],
    box: 50
  },
  {
    id: "lazwardi",
    gender: "women",
    category: "necklaces",
    name: "سلسلة لازوردي",
    price: 80,
    image: "lazwardi-2.jpg",
    desc: "سلسلة بحجر مستطيل لامع.",
    colors: ["ذهبي", "فضي"]
  },
  {
    id: "rapunzel",
    gender: "women",
    category: "necklaces",
    name: "سلسلة روبانزل",
    price: 150,
    image: "rapunzel-2.jpg",
    desc: "سلسلة بتعليقات ووردة، لونها ذهبي.",
    colors: []
  },
  {
    id: "four-rings",
    gender: "women",
    category: "rings",
    name: "خاتم الأربعة",
    price: 150,
    image: "four-rings-2.jpg",
    desc: "خاتم من أربع قطع، لونه ذهبي.",
    colors: [],
    also: "couples"
  },
  {
    id: "sun-moon",
    gender: "couples",
    category: "rings",
    name: "خاتم الشمس والقمر",
    price: 150,
    image: "sun-moon-2.jpg",
    desc: "خاتم كابلز بتصميم الشمس والقمر.",
    colors: []
  },
  {
    id: "pandora-ring",
    gender: "women",
    category: "rings",
    name: "خاتم البندورا",
    price: 150,
    image: "pandora-ring.jpg",
    desc: "خاتم بقلب لامع. ممكن تضيف علبة هدية.",
    colors: ["أبيض", "أحمر", "بينك"],
    box: 50
  }
];
