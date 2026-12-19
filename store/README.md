# نشر «معًا في الجنة» على Google Play

التطبيق اتعمل كتطبيق ويب (PWA). عشان ينزل على Google Play، هنحطه جوه غلاف أندرويد اسمه **Trusted Web Activity**، وده بيخلّيه يفتح ملء الشاشة زي أي تطبيق عادي. ميزة الطريقة دي إن **أي تعديل بنعمله في الموقع بيوصل للتطبيق لوحده**، من غير ما تحتاج ترفع نسخة جديدة على المتجر. هتحتاج ترفع نسخة جديدة بس لو غيّرت الاسم أو الأيقونة.

---

## ١. افتح حساب مطوّر على Google Play
- ادخل على https://play.google.com/console واعمل حساب **شخصي (Personal)**.
- هتدفع **٢٥ دولار مرة واحدة**، وهتحتاج تأكّد هويتك ببطاقة الرقم القومي أو جواز السفر.
- **مهم:** أي حساب شخصي جديد لازم يعمل **اختبار مغلق (Closed testing)** مع **١٢ شخص على الأقل لمدة ١٤ يوم ورا بعض** قبل ما Google تسمح له ينشر للكل. جهّز من دلوقتي ١٢ واحد من أصحابك أو قرايبك عندهم موبايلات أندرويد.

## ٢. اعمل ملف التطبيق (AAB) من PWABuilder
1. ادخل على https://www.pwabuilder.com
2. اكتب لينك التطبيق: `https://hassanmamoon0-cloud.github.io/maan-fil-janna/` ودوس **Start**.
3. دوس **Package For Stores**، وبعدين اختار **Android** ← **Generate Package**.
4. في الإعدادات (All settings):
   | الإعداد | القيمة |
   |---|---|
   | Package ID | `io.github.hassanmamoon0cloud.maanfiljanna` |
   | App name | `معًا في الجنة - Together in Jannah` |
   | Launcher name | `معًا في الجنة` |
   | App version / version code | `1.0.0` / `1` |
   | Display mode | Standalone |
   | Notification delegation | **مفعّل** (عشان إشعارات الأذان تظهر كإشعارات أندرويد عادية) |
   | Signing key | **Create new** |
5. دوس **Download**. هينزّلك ملف zip فيه:
   - `app-release-bundle.aab`: ده الملف اللي هترفعه على Play.
   - `signing.keystore` و `signing-key-info.txt`: **احفظهم في مكان آمن وماتشاركهمش مع حد.** من غيرهم مش هتقدر تحدّث التطبيق بعد كده.
   - `assetlinks.json`: ابعتهولي (الخطوة اللي جاية).

## ٣. اربط الموقع بالتطبيق (Digital Asset Links)
من غير الخطوة دي، التطبيق هيفتح وفوقه شريط عنوان زي المتصفح. ملف `assetlinks.json` لازم يكون موجود على الرابط ده بالظبط:
`https://hassanmamoon0-cloud.github.io/.well-known/assetlinks.json`

يعني محتاجين repository تاني اسمه **`hassanmamoon0-cloud.github.io`**. ابعتلي محتوى `assetlinks.json` وأنا أجهّزهولك.

بعد ما ترفع التطبيق على Play Console، ادخل على **Test and release ← Setup ← App signing** وانسخ قيمة **SHA-256** اللي تحت «App signing key certificate» وابعتهالي، عشان لازم نضيفها هي كمان في نفس الملف.

## ٤. جهّز التطبيق في Play Console
1. **Create app**: اسم التطبيق `معًا في الجنة`، واللغة الأساسية **العربية**، والنوع **App**، وهو **Free**.
2. **Store listing**: انسخ النصوص من ملف [`listing.md`](listing.md)، وارفع الصور دي من الفولدر ده:
   - أيقونة التطبيق: `../icon-512.png`
   - الصورة الإعلانية (Feature graphic): `feature-graphic.png`
   - صور الشاشات: `ar-1-prayer.png` لحد `ar-4-stories.png`
   - ضيف ترجمة **English (United States)**، وحط فيها النصوص الإنجليزي وصور الشاشات اللي بتبدأ بـ `en-`.
3. **App content** (من القايمة اللي على الشمال):
   - **Privacy policy:** `https://hassanmamoon0-cloud.github.io/maan-fil-janna/privacy.html`
   - **Ads:** No
   - **App access:** All functionality is available without special access
   - **Content rating:** جاوب على الأسئلة (مافيش عنف ولا محتوى للكبار)، وغالبًا التقييم هيطلع Everyone / 3+.
   - **Target audience:** اختار **13 سنة وأكبر**. لو اخترت أعمار أقل من ١٣، هيطبّقوا على التطبيق شروط برنامج الأسرة (Families)، ودي فيها متطلبات زيادة.
   - **Data safety:** التطبيق **مش بيجمع ولا بيشارك أي بيانات**: اختار No للسؤالين.
   - **Category:** Lifestyle
   - **Contact details:** إيميلك (لازم يكون فيه إيميل).
4. **Closed testing:** اعمل track جديد، وارفع `app-release-bundle.aab`، وضيف إيميلات الـ١٢ شخص، وابعتلهم لينك الاشتراك في الاختبار.
5. بعد ١٤ يوم، قدّم على **Production access** من الصفحة الرئيسية في Play Console، وبعدين ارفع نفس الملف على Production.

المراجعة بتاخد عادةً من يومين لأسبوع.

---

### أسئلة شائعة
- **هل التطبيق محتاج نت؟** أول مرة بس. بعد كده المواقيت والأذكار والقصص بتشتغل من غير نت، والمصحف كمان لو دوست «حفظ المصحف بدون نت». التلاوات محتاجة نت.
- **هل أقدر أغيّر حاجة بعد النشر؟** أيوه. أي تعديل في ملفات GitHub بيظهر في التطبيق لوحده.
- **التنبيه بيشتغل والتطبيق مقفول؟** التنبيه بيشتغل طول ما التطبيق مفتوح أو شغّال في الخلفية. لو عايز التنبيه يشتغل كمان والتطبيق مقفول خالص، ده محتاج نسخة أندرويد أصلية (native)، وممكن نعملها بعدين.
