# دليل موقع دودج اكسس

## 1) تشغيل لوحة الطلبات (مرة واحدة بس)

الطلبات بتتسجل في قاعدة بيانات مجانية اسمها Supabase، وبتشوفها في صفحة الأدمن. من غير الخطوات دي الموقع بيشتغل زي الأول: الطلب بيروح واتساب بس.

1. افتح **supabase.com** وادوس **Start your project**، وسجّل دخول بحساب GitHub بتاعك.
2. ادوس **New project**. اكتب أي اسم (مثلًا dodge)، واكتب **Database Password** واحتفظ بيها، واختار أقرب منطقة، وادوس **Create**. استنى دقيقتين.
3. من القايمة اختار **SQL Editor** ثم **New query**، والصق الكود ده. **غيّر `YOUR_EMAIL_HERE` (مكتوبة مرتين) لإيميلك** وبعدين ادوس **Run**:

```sql
create table if not exists orders (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  customer_name text,
  phone text,
  governorate text,
  method text,
  address text,
  notes text,
  items jsonb,
  subtotal integer,
  shipping integer,
  total integer,
  status text not null default 'جديد'
);
alter table orders enable row level security;
grant insert on public.orders to anon;
grant select, insert, update, delete on public.orders to authenticated;
create policy "public can create orders" on orders for insert to anon with check (true);
create policy "owner manages orders" on orders for all to authenticated
  using ((auth.jwt() ->> 'email') = 'YOUR_EMAIL_HERE')
  with check ((auth.jwt() ->> 'email') = 'YOUR_EMAIL_HERE');
```

4. من **Authentication** ثم **Users** ثم **Add user** ثم **Create new user**: اكتب نفس الإيميل وباسورد قوي، وفعّل **Auto Confirm User**، وادوس **Create**. ده الدخول بتاعك على صفحة الأدمن.
5. من **Project Settings** ثم **API** (أو **API Keys**) انسخ حاجتين:
   - **Project URL**.
   - **anon public key** (أو publishable key).
   ما تنسخش أبدًا الـ `service_role` key.
6. افتح **products.js** في الريبو، والصق الاتنين بين علامات التنصيص في `supabaseUrl` و`supabaseKey`، وادوس **Commit changes**.
7. افتح صفحة الأدمن: `https://dodgeacces1111-dotcom.github.io/Dodge-acces/#admin` وسجّل دخول بالإيميل والباسورد.
8. جرّب اطلب طلب تجريبي من الموقع وتأكد إنه ظهر عندك.

**ملاحظات:**
- الطلب بيتسجل لوحده أول ما العميل يدوس "أرسل الطلب". وبعدها بيتفتح له واتساب بالرسالة جاهزة، بس **هو اللي لازم يدوس إرسال**. إرسال واتساب تلقائي من غير ما العميل يدوس محتاج خدمة WhatsApp Business API وهي مدفوعة، فمش هتلاقيه في الموقع.
- الطلب بيتسجل حتى لو العميل ما دوسش إرسال في واتساب. فبصّ على صفحة الأدمن بانتظام.
- في صفحة الأدمن تغيّر حالة الطلب (جديد، تم التأكيد، تم الشحن، تم التسليم، ملغي)، وتدوس على رقم العميل يتصل أو يفتح واتساب. الصفحة بتتحدث لوحدها كل نص دقيقة.
- المشاريع المجانية في Supabase ممكن تتوقف لو ما اتستخدمتش أسبوع. لو حصل ده افتح موقع Supabase وشغّل المشروع تاني. في الفترة دي الطلبات بتروح واتساب بس.

## 2) إضافة منتج جديد بنفسك

1. **صوّر المنتج وصغّر الصورة.** الصور الكبيرة بتبطّأ الموقع. الأحسن عرضها حوالي 800 بكسل، وحجمها أقل من 300 كيلوبايت (ممكن تصغّرها من الموقع المجاني **squoosh.app**).
2. **سمّي الصورة** بحروف إنجليزية صغيرة وبدون مسافات وبامتداد jpg، مثلًا `bracelet1.jpg`.
3. **ارفع الصورة:** افتح الريبو، **Add file** ثم **Upload files**، واختار الصورة، وادوس **Commit changes**.
4. **افتح products.js** من الريبو وادوس على القلم ✏️.
5. انزل لآخر الملف. هتلاقي آخر منتج بينتهي بـ `}` قبل `];`. **حط فاصلة `,` بعد القوس ده**، وبعدها الصق الكتلة دي وعدّلها:

```js
  {
    id: "bracelet1",
    gender: "women",
    category: "bracelets",
    name: "اسم المنتج",
    price: 100,
    image: "bracelet1.jpg",
    desc: "وصف قصير للمنتج",
    colors: ["ذهبي", "فضي"]
  }
```

6. ادوس **Commit changes**، وبعد دقيقة أو اتنين المنتج يظهر.

**شرح الخانات:**
- **id:** كلمة إنجليزية مختلفة لكل منتج.
- **gender:** `women` حريمي، أو `men` رجالي، أو `couples` كابلز.
- **category:** `necklaces` سلاسل، أو `bracelets` انسيالات، أو `rings` خواتم.
- **image:** اسم الصورة اللي رفعتها بالظبط.
- **colors:** لو مفيش ألوان اكتب `[]`. الألوان اللي ليها دايرة بلونها: ذهبي، فضي، أسود، أبيض، أحمر، بينك، بينك وأبيض.
- **علبة الهدية:** لو عايز العميل يقدر يضيفها، زوّد سطر `box: 50` بعد `colors` وحط فاصلة بعد سطر `colors`. مثال: `colors: [], box: 50` وخليهم في سطرين.

**أخطاء شائعة:** نسيان الفاصلة بين منتج والتاني، أو علامة تنصيص ناقصة، أو `id` متكرر. لو الموقع فضي بعد التعديل، ارجع للنسخة القديمة من **History** في GitHub، أو ابعتلي الملف وأصلحه.

## 3) تعديل أو حذف

- **تغيير السعر:** غيّر الرقم جنب `price`.
- **حذف منتج:** امسح الكتلة بتاعته من `{` لـ `}` مع الفاصلة بتاعته.
- **تغيير الصورة:** ارفع صورة باسم جديد وغيّر `image`.
- **الشحن:** `shippingHome` و`shippingMetro`، والمحافظات اللي فيها مترو في `metroGovs`.
- **الرقم وانستجرام وتيك توك:** `whatsapp` و`phone` و`instagram` و`tiktok` في أول الملف.

كل التعديلات من **products.js** بس. ملف **index.html** مش محتاج تلمسه.
