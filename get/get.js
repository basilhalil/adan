/* Texts and behaviour of the download page. release.js (window.APK) describes the file next to it;
   without it the direct button stays off. The APK is signed with our own key, so every new one must be too. */
(function () {
  "use strict";
  var T = {
    ar: {
      title: "حمّل منبّه الأذان", app: "منبّه الأذان", skip: "إلى المحتوى",
      h1: "حمّل منبّه الأذان", lead: "مجاني ودون إعلانات، للهاتف والجهاز اللوحي والتلفاز.",
      play: "من Google Play", playNote: "الأسهل إن كان المتجر يعمل عندك: التثبيت والتحديث من مكان واحد.",
      direct: "تنزيل مباشر", directNote: "إن كان Google Play لا يفتح في بلدك أو على شبكتك.", soon: "سيتوفر هنا قريبًا.",
      facts: "الإصدار {v}، بحجم {s} ميغابايت، لأندرويد 7 وما بعده.",
      sh: "التثبيت بعد التنزيل المباشر",
      p1: "اكتمل التنزيل", p1b: "فتح", s1: "افتح الملف", s1p: "عند اكتمال التنزيل اضغط «فتح»، أو تجده في مجلد التنزيلات. قد يحذّرك Chrome قبل التنزيل من أن الملف قد يكون ضارًا، وهو يفعل ذلك مع ملفات التطبيقات عمومًا. اختر «التنزيل على أي حال».",
      p2: "السماح بتثبيت تطبيقات من هذا المصدر", s2: "اسمح بالتثبيت", s2p: "يطلب الهاتف هذا الإذن أول مرة فقط. اضغط «الإعدادات»، وفعّل الخيار، ثم ارجع. يمكنك إيقافه بعد التثبيت.",
      p3: "هل تريد تثبيت هذا التطبيق؟", p3c: "إلغاء", p3b: "تثبيت", s3: "ثبّت التطبيق", s3p: "إن عرض Google Play Protect فحص التطبيق، فدعه يفحصه. ثم افتح التطبيق واختر مكانك.",
      qh: "إن احتجت مساعدة",
      qa: [
        ["شاشة الأذان لا تفتح وحدها، أو خيار الظهور فوق التطبيقات مقفل", "على أندرويد 15 وبعض الإصدارات الأخرى يُقفل هذا الخيار عندما يُثبَّت التطبيق من ملف. الأذان يُرفع بدونه، لكن الشاشة لا تفتح وحدها. لتفعيله: اضغط على الخيار أولًا حتى تظهر رسالة «تم منع التطبيق من الوصول» أو «الإعداد محظور». ثم افتح إعدادات الهاتف، فالتطبيقات، فمنبّه الأذان، واضغط ⋮ في الأعلى واختر «السماح بالإعدادات المحظورة». بعدها ارجع إلى الخيار وفعّله."],
        ["كيف أحدّث التطبيق؟", "إن ثبّته من هذه الصفحة، فارجع إليها ونزّل الملف الجديد وثبّته فوق القديم، وستبقى إعداداتك كما هي. لا يستطيع Google Play تحديث النسخة المنزّلة من هنا؛ وللانتقال إلى نسخة المتجر يلزم حذف التطبيق أولًا، والحذف يمحو إعداداته. أما إن ثبّته من Google Play، فحدّثه من هناك."],
        ["يظهر «لم يتم تثبيت التطبيق»", "تأكّد أولًا من وجود مساحة كافية ومن اكتمال التنزيل. ويظهر هذا أيضًا إن كان التطبيق مثبّتًا عندك من Google Play، وعندها حدّثه من هناك. وإن كانت عندك نسخة تجريبية قديمة، فقد يلزم حذفها ثم التثبيت من هنا. الحذف يمحو إعدادات التطبيق وما حفظته فيه."],
        ["لا يبدأ التنزيل من واتساب أو فيسبوك", "افتح هذه الصفحة في متصفح Chrome: اضغط ⋮ في أعلى الشاشة، ثم «فتح في المتصفح»."],
        ["كيف أثبّته على التلفاز؟", "نزّل الملف على الهاتف أو الحاسوب وانسخه إلى ذاكرة USB، ثم افتحه من مدير الملفات في التلفاز. يعمل على أجهزة Android TV وGoogle TV."],
        ["كيف أرسله إلى من لا إنترنت عنده؟", "أرسل إليه الملف نفسه من مجلد التنزيلات، بالبلوتوث أو Quick Share أو على ذاكرة USB. يفتحه ويثبّته بالخطوات نفسها."]
      ],
      eh: "أرسله إلى من يحتاجه", ep: "الرابط نفسه يصلح لمن عنده Google Play ومن ليس عنده.", share: "شارك هذه الصفحة", copied: "نُسخ الرابط.",
      guide: "تعرّف على كل الميزات", privacy: "سياسة الخصوصية", ded: "صدقة جارية عن روح المرحوم أحمد خليل"
    },
    tr: {
      title: "Ezan Hatırlatıcı'yı indir", app: "Ezan Hatırlatıcı", skip: "İçeriğe geç",
      h1: "Ezan Hatırlatıcı'yı indirin", lead: "Ücretsiz ve reklamsız; telefon, tablet ve televizyon için.",
      play: "Google Play'den", playNote: "Mağaza sizde çalışıyorsa en kolayı: kurulum ve güncelleme tek yerden.",
      direct: "Doğrudan indir", directNote: "Google Play ülkenizde veya ağınızda açılmıyorsa.", soon: "Yakında burada.",
      facts: "Sürüm {v}, {s} MB, Android 7 ve üzeri.",
      sh: "Doğrudan indirdikten sonra kurulum",
      p1: "İndirme tamamlandı", p1b: "Aç", s1: "Dosyayı açın", s1p: "İndirme bitince “Aç”a dokunun; dosya İndirilenler klasöründedir. Chrome indirmeden önce dosyanın zararlı olabileceğini söyleyebilir; uygulama dosyalarında genel olarak bunu yapar. “Yine de indir”i seçin.",
      p2: "Bu kaynaktan izin ver", s2: "Kuruluma izin verin", s2p: "Telefon bu izni yalnızca ilk seferde ister. “Ayarlar”a dokunun, seçeneği açın ve geri dönün. Kurulumdan sonra kapatabilirsiniz.",
      p3: "Bu uygulamayı yüklemek istiyor musunuz?", p3c: "İptal", p3b: "Yükle", s3: "Uygulamayı yükleyin", s3p: "Google Play Protect uygulamayı taramayı önerirse izin verin. Sonra uygulamayı açıp konumunuzu seçin.",
      qh: "Yardım gerekirse",
      qa: [
        ["Ezan ekranı kendiliğinden açılmıyor veya “Diğer uygulamaların üzerinde göster” kilitli", "Android 15'te ve bazı başka sürümlerde, uygulama dosyadan kurulunca bu seçenek kilitlenir. Ezan yine okunur, ama ekran kendiliğinden açılmaz. Açmak için önce seçeneğe dokunun; “Uygulamanın erişimi reddedildi” veya “Kısıtlanmış ayar” mesajı çıkar. Sonra telefon ayarlarında Uygulamalar, Ezan Hatırlatıcı'yı açın, üstteki ⋮ simgesine dokunup kısıtlanmış ayarlara izin verin. Ardından seçeneğe dönüp açın."],
        ["Uygulamayı nasıl güncellerim?", "Bu sayfadan kurduysanız buraya dönün, yeni dosyayı indirip eskisinin üzerine kurun; ayarlarınız olduğu gibi kalır. Google Play, buradan indirilen sürümü güncelleyemez; mağaza sürümüne geçmek için önce uygulamayı silmek gerekir, bu da ayarları siler. Google Play'den kurduysanız oradan güncelleyin."],
        ["“Uygulama yüklenmedi” yazıyor", "Önce yeterli boş alan olduğundan ve indirmenin tamamlandığından emin olun. Uygulama Google Play'den kuruluysa da bu mesaj çıkar; o zaman oradan güncelleyin. Eski bir deneme sürümünüz varsa silip buradan kurmanız gerekebilir. Silmek, uygulamanın ayarlarını ve içinde kaydettiklerinizi de siler."],
        ["WhatsApp veya Facebook içinden indirme başlamıyor", "Bu sayfayı Chrome'da açın: ekranın üstündeki ⋮ simgesine, sonra “Tarayıcıda aç”a dokunun."],
        ["Televizyona nasıl kurarım?", "Dosyayı telefona veya bilgisayara indirip bir USB belleğe kopyalayın, sonra televizyonun dosya yöneticisinden açın. Android TV ve Google TV cihazlarında çalışır."],
        ["İnterneti olmayan birine nasıl gönderirim?", "İndirilenler klasöründeki dosyayı Bluetooth, Quick Share veya USB bellekle gönderin. Aynı adımlarla açıp kurabilir."]
      ],
      eh: "İhtiyacı olana gönderin", ep: "Aynı bağlantı, Google Play'i olan için de olmayan için de geçerlidir.", share: "Bu sayfayı paylaş", copied: "Bağlantı kopyalandı.",
      guide: "Tüm özellikleri tanıyın", privacy: "Gizlilik Politikası", ded: "Merhum Ahmed Halil'in ruhuna sadaka-i cariye"
    },
    en: {
      title: "Get Adhan Alarm", app: "Adhan Alarm", skip: "Skip to content",
      h1: "Get Adhan Alarm", lead: "Free and without ads, for phone, tablet and TV.",
      play: "From Google Play", playNote: "The easiest way if the store works for you: install and update in one place.",
      direct: "Direct download", directNote: "If Google Play doesn't open in your country or on your network.", soon: "Coming here soon.",
      facts: "Version {v}, {s} MB, for Android 7 and later.",
      sh: "Installing after a direct download",
      p1: "Download complete", p1b: "Open", s1: "Open the file", s1p: "When the download finishes, tap “Open”, or find it in your Downloads folder. Before downloading, Chrome may warn that the file might be harmful, as it does with app files in general. Choose “Download anyway”.",
      p2: "Allow from this source", s2: "Allow the installation", s2p: "The phone asks for this only the first time. Tap “Settings”, turn the option on and go back. You can turn it off again afterwards.",
      p3: "Do you want to install this app?", p3c: "Cancel", p3b: "Install", s3: "Install the app", s3p: "If Google Play Protect offers to scan the app, let it. Then open the app and choose your location.",
      qh: "If you need help",
      qa: [
        ["The adhan screen doesn't open by itself, or “Display over other apps” is locked", "On Android 15 and some other versions this option is locked when an app is installed from a file. The adhan still plays without it, but the screen can't open by itself. To turn it on, first tap the option until you see “App was denied access” or “Restricted setting”. Then open your phone's settings, Apps, Adhan Alarm, tap ⋮ at the top and choose “Allow restricted settings”. After that, go back and turn the option on."],
        ["How do I update the app?", "If you installed it from this page, come back here, download the new file and install it over the old one. Your settings stay as they are. Google Play can't update the version from this page; to switch to the store version you have to uninstall the app first, which erases its settings. If you installed it from Google Play, update it there."],
        ["It says “App not installed”", "First check that you have enough free space and that the download finished. You also see this if the app is already installed from Google Play; in that case update it there. If you have an old trial version, you may need to uninstall it and then install from here. Uninstalling erases the app's settings and anything you saved in it."],
        ["The download doesn't start from WhatsApp or Facebook", "Open this page in Chrome: tap ⋮ at the top of the screen, then “Open in browser”."],
        ["How do I install it on a TV?", "Download the file on a phone or computer, copy it to a USB stick, then open it from the TV's file manager. It works on Android TV and Google TV devices."],
        ["How do I give it to someone without internet?", "Send them the file itself from your Downloads folder, by Bluetooth, Quick Share or USB stick. They open and install it with the same steps."]
      ],
      eh: "Send it to someone who needs it", ep: "The same link works for people with Google Play and people without it.", share: "Share this page", copied: "Link copied.",
      guide: "Discover every feature", privacy: "Privacy Policy", ded: "A lasting charity (sadaqah jariyah) for the soul of the late Ahmad Khalil"
    }
  };
  var LANGS = ["ar", "tr", "en"], PAGE = "https://basilhalil.github.io/adan/get/", apk = window.APK, t, $ = function (id) { return document.getElementById(id); };
  function saved() { try { return localStorage.getItem("guideLang"); } catch (e) { return null; } }
  function setLang(l) {
    t = T[l];
    var h = document.documentElement; h.lang = l; h.dir = l === "ar" ? "rtl" : "ltr"; document.title = t.title;
    document.querySelectorAll("[data-t]").forEach(function (e) { e.textContent = t[e.dataset.t]; });
    document.querySelectorAll(".langs button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === l)); });
    $("facts").textContent = apk ? t.facts.replace("{v}", apk.name).replace("{s}", (apk.bytes / 1e6).toFixed(1)) : t.soon;
    $("directNote").textContent = t.directNote;
    $("guide").href = "../how-to/?lang=" + l;
    $("shared").textContent = "";
    var box = $("qa"); box.textContent = "";
    t.qa.forEach(function (a, i) {
      var d = document.createElement("details"), s = document.createElement("summary"), p = document.createElement("p");
      d.open = i === 0; s.textContent = a[0]; p.textContent = a[1]; d.appendChild(s); d.appendChild(p); box.appendChild(d);
    });
  }
  $("fname").textContent = "adhan-alarm" + (apk ? "-" + apk.name : "") + ".apk";
  if (apk) { $("apk").href = "adhan-alarm.apk?v=" + apk.code; $("apk").download = $("fname").textContent; }
  else $("apk").setAttribute("aria-disabled", "true");
  $("share").addEventListener("click", function () {
    if (navigator.share) { navigator.share({ title: t.app, url: PAGE }).catch(function () {}); return; }
    var show = function () { $("shared").textContent = PAGE; };
    if (navigator.clipboard) navigator.clipboard.writeText(PAGE).then(function () { $("shared").textContent = t.copied; }, show); else show();
  });
  document.querySelectorAll(".langs button").forEach(function (b) {
    b.addEventListener("click", function () { try { localStorage.setItem("guideLang", b.dataset.lang); } catch (e) {} setLang(b.dataset.lang); });
  });
  var q = (location.search.match(/[?&]lang=(ar|tr|en)/) || [])[1], n = (navigator.language || "ar").slice(0, 2);
  setLang(q || (LANGS.indexOf(saved()) >= 0 ? saved() : LANGS.indexOf(n) >= 0 ? n : "ar"));
})();
