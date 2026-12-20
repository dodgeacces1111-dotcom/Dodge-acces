# دليل موقع دودج اكسس

## 1) تشغيل لوحة التحكم (مرة واحدة بس)

اللوحة بتخليك تشوف الطلبات وتضيف وتعدل المنتجات من الموبايل من غير GitHub. بتشتغل على Supabase المجاني. من غير الخطوات دي الموقع بيشتغل عادي: الطلب بيروح واتساب بس، والمنتجات بتتعدل من ملف products.js.

1. افتح **supabase.com** وادوس **Start your project**، وسجّل دخول بحساب GitHub بتاعك.
2. ادوس **New project**. اكتب أي اسم (مثلًا dodge)، و**Database Password** احتفظ بيها، واختار أقرب منطقة، وادوس **Create**. استنى دقيقتين.
3. من القايمة اختار **SQL Editor** ثم **New query**. الصق الكود التالي (**غيّر `YOUR_EMAIL_HERE` لإيميلك في كل المرات اللي بتظهر فيها**، وهي 8 مرات) وادوس **Run**:

```sql
-- الطلبات
create table if not exists orders (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  customer_name text, phone text, governorate text, method text,
  address text, notes text, items jsonb,
  subtotal integer, shipping integer, total integer,
  status text not null default 'جديد'
);
alter table orders enable row level security;
grant insert on public.orders to anon;
grant select, insert, update, delete on public.orders to authenticated;
create policy "public can create orders" on orders for insert to anon with check (true);
create policy "owner manages orders" on orders for all to authenticated
  using ((auth.jwt() ->> 'email') = 'YOUR_EMAIL_HERE')
  with check ((auth.jwt() ->> 'email') = 'YOUR_EMAIL_HERE');

-- المنتجات
create table if not exists products (
  id text primary key,
  created_at timestamptz not null default now(),
  gender text, category text, name text, price integer,
  image text, description text, colors jsonb default '[]'::jsonb,
  box integer, active boolean not null default true
);
alter table products enable row level security;
grant select on public.products to anon;
grant select, insert, update, delete on public.products to authenticated;
create policy "public reads products" on products for select to anon, authenticated using (true);
create policy "owner manages products" on products for all to authenticated
  using ((auth.jwt() ->> 'email') = 'YOUR_EMAIL_HERE')
  with check ((auth.jwt() ->> 'email') = 'YOUR_EMAIL_HERE');

-- صور المنتجات
insert into storage.buckets (id, name, public) values ('product-images', 'product-images', true)
  on conflict (id) do nothing;
create policy "owner uploads product images" on storage.objects for insert to authenticated
  with check (bucket_id = 'product-images' and (auth.jwt() ->> 'email') = 'YOUR_EMAIL_HERE');
create policy "owner updates product images" on storage.objects for update to authenticated
  using (bucket_id = 'product-images' and (auth.jwt() ->> 'email') = 'YOUR_EMAIL_HERE');
create policy "owner deletes product images" on storage.objects for delete to authenticated
  using (bucket_id = 'product-images' and (auth.jwt() ->> 'email') = 'YOUR_EMAIL_HERE');
```

   لو ظهرت رسالة خطأ، ابعتلي سكرين منها.

4. من **Authentication** ثم **Users** ثم **Add user** ثم **Create new user**: اكتب نفس الإيميل وباسورد قوي، وفعّل **Auto Confirm User**، وادوس **Create**. ده دخولك على اللوحة.
5. من **Project Settings** ثم **API** (أو **API Keys**) انسخ حاجتين:
   - **Project URL**.
   - **anon public key** (أو publishable key).
   ما تنسخش أبدًا الـ `service_role` key.
6. افتح **products.js** في الريبو، والصق الاتنين بين علامات التنصيص في `supabaseUrl` و`supabaseKey`، وادوس **Commit changes**.
7. افتح اللوحة: `https://dodgeacces1111-dotcom.github.io/Dodge-acces/#admin` وسجّل دخول بالإيميل والباسورد. ممكن تحفظ الرابط في المفضلة.
8. جرّب اطلب طلب تجريبي، وجرّب تضيف منتج، وتأكد إن الاتنين شغالين.

## 2) إضافة منتج جديد من اللوحة (من غير GitHub)

1. افتح اللوحة، وادوس تبويب **المنتجات** ثم **إضافة منتج جديد**.
2. اختار **القسم** (حريمي أو رجالي أو كابلز) و**النوع** (سلاسل أو انسيالات أو خواتم).
3. اكتب **الاسم** و**السعر**.
4. **الألوان:** اكتبها بفاصلة، مثلًا `ذهبي، فضي`. سيبها فاضية لو مفيش ألوان. الألوان اللي ليها دايرة بلونها: ذهبي، فضي، أسود، أبيض، أحمر، بينك، بينك وأبيض.
5. **سعر العلبة الهدية:** اكتبه لو عايز العميل يقدر يضيف علبة، وإلا سيبه فاضي.
6. اختار **الصورة** من الموبايل. اللوحة بتصغّرها لوحدها، فمش لازم تصغّرها.
7. ادوس **حفظ المنتج**. بيظهر في الموقع على طول، وأحيانًا لو الصفحة مفتوحة عند حد بيحتاج تحديث.

**في نفس التبويب:**
- **تعديل:** بيشتغل على أي منتج، حتى لو كان من ملف products.js.
- **إخفاء وإظهار:** بيخفي المنتج من الموقع من غير ما يتمسح.
- **حذف:** للمنتجات اللي ضفتها من اللوحة. وللمنتجات اللي عدّلتها من اللوحة هيرجعها للنسخة الأصلية من الملف.

## 3) طريقة بديلة: التعديل من ملف products.js

لو ما شغّلتش اللوحة، أو عايز تغيّر حاجة في الإعدادات:

- **إضافة منتج:** ارفع صورته على الريبو (Add file ثم Upload files بحروف إنجليزية صغيرة وامتداد jpg)، وافتح **products.js** وادوس القلم ✏️، وبعد آخر منتج حط فاصلة `,` والصق كتلة منتج جديد بنفس شكل اللي قبلها.
- **تغيير السعر:** غيّر الرقم جنب `price`.
- **الشحن:** `shippingHome` و`shippingMetro`، والمحافظات اللي فيها مترو في `metroGovs`.
- **الرقم وانستجرام وتيك توك:** `whatsapp` و`phone` و`instagram` و`tiktok` في أول الملف.

## 4) الطلبات

- الطلب بيتسجل لوحده أول ما العميل يدوس "أرسل الطلب"، وبعدها يتفتح له واتساب بالرسالة جاهزة، بس **هو اللي لازم يدوس إرسال**. الإرسال التلقائي على واتساب من غير ما العميل يدوس محتاج خدمة WhatsApp Business API المدفوعة.
- الطلب بيتسجل حتى لو العميل ما دوسش إرسال في واتساب، فبصّ على اللوحة بانتظام.
- في تبويب **الطلبات** تغيّر حالة الطلب (جديد، تم التأكيد، تم الشحن، تم التسليم، ملغي)، وتدوس على رقم العميل يتصل أو يفتح واتساب. الصفحة بتتحدث لوحدها كل نص دقيقة.

## ملاحظات

- المشاريع المجانية في Supabase ممكن تتوقف لو ما اتستخدمتش حوالي أسبوع. لو حصل، افتح موقع Supabase وشغّل المشروع تاني. في الفترة دي الطلبات بتروح واتساب بس، والمنتجات اللي ضفتها من اللوحة مش هتظهر.
- لو سجّلت دخول وبعد فترة طلعتلك شاشة الدخول تاني، عادي، سجّل دخول من جديد.
