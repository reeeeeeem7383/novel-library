
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<link rel="manifest" href="./manifest.webmanifest">
<link rel="icon" type="image/png" sizes="192x192" href="./icons/icon-192.png">
<link rel="apple-touch-icon" href="./icons/icon-192.png">
<meta name="theme-color" content="#19121b">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Kingdom of Novels">
<title>مملكة الروايات | Kingdom of Novels</title>

<style>
:root{
  --bg:#100d12;--panel:#1c1720;--panel2:#251d29;
  --gold:#d5ad69;--gold2:#f0d39b;--text:#f4edf2;
  --muted:#b8aab8;--red:#9e425c;--border:#453443;
}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--text);font-family:Tahoma,Arial,sans-serif;line-height:1.8}
header{background:#19121b;border-bottom:1px solid var(--border);padding:18px 5%;position:sticky;top:0;z-index:10}
.top{display:flex;justify-content:space-between;align-items:center;gap:15px;flex-wrap:wrap}
.logo{font-size:25px;color:var(--gold);font-weight:bold}
nav{display:flex;gap:8px;flex-wrap:wrap}
button,.btn{background:var(--gold);color:#211721;border:0;border-radius:9px;padding:10px 16px;cursor:pointer;font-weight:bold;font-size:14px}
button:hover,.btn:hover{background:var(--gold2)}
button.secondary{background:#392b3b;color:white}
button.danger{background:#80364b;color:white}
button:disabled{opacity:.5;cursor:not-allowed}
select,input,textarea{width:100%;padding:12px;border-radius:9px;border:1px solid var(--border);background:#120f15;color:var(--text);font:inherit;margin:5px 0 13px}
textarea{min-height:150px;resize:vertical}
label{display:block;color:var(--gold2);font-size:14px}
main{max-width:1150px;margin:auto;padding:25px 18px}
.hero{padding:55px 25px;text-align:center;border-radius:18px;background:linear-gradient(135deg,#382033,#17121b 70%);border:1px solid var(--border);margin-bottom:25px}
.hero h1{font-size:34px;color:var(--gold);margin:0 0 10px}
.hero p{color:var(--muted);max-width:650px;margin:auto}
.section{margin:25px 0}
.section h2{color:var(--gold);border-bottom:1px solid var(--border);padding-bottom:8px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:17px}
.card{background:var(--panel);border:1px solid var(--border);border-radius:14px;overflow:hidden}
.cover{height:190px;background:#302333;display:flex;align-items:center;justify-content:center;color:var(--gold);font-size:42px;overflow:hidden}
.cover img{width:100%;height:100%;object-fit:cover}
.cardbody{padding:15px}
.card h3{margin:0 0 5px;color:var(--gold2)}
.muted{color:var(--muted);font-size:13px}
.card p{font-size:14px;color:#d7cbd5}
.actions{display:flex;gap:7px;flex-wrap:wrap;margin-top:12px}
.panel{background:var(--panel);border:1px solid var(--border);border-radius:14px;padding:20px;margin:18px 0}
.hidden{display:none!important}
.notice{padding:12px;border-radius:9px;background:#302333;color:var(--gold2);margin:12px 0}
.status{color:var(--gold);font-size:13px}
.reader{background:#f4ecdf;color:#30252a;border-radius:13px;padding:25px;line-height:2.2;white-space:pre-wrap;font-size:18px;min-height:200px}
.reader h2{color:#6c3548}

/* تصميم صفحات الكتاب */
.book-shell{
  max-width:850px;
  margin:25px auto;
  color:#30252a;
  font-family:Tahoma,Arial,sans-serif;
}
.book-title-page{
  min-height:650px;
  padding:45px 25px;
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  text-align:center;
  position:relative;
  overflow:hidden;
  border:9px double #b18a50;
  outline:1px solid #e0c38e;
  outline-offset:-18px;
  border-radius:5px;
  background:
    radial-gradient(ellipse at center,#fff9ec 0%,#f0dfc3 70%,#dfc69f 100%);
  box-shadow:0 12px 35px #0008;
}
.book-title-page:before,.book-title-page:after{
  content:"✦  ❧  ✦  ❧  ✦";
  color:#a47b42;
  font-size:24px;
  letter-spacing:8px;
}
.book-emblem{
  font-size:42px;
  color:#a47b42;
  margin:15px 0;
}
.book-cover-image{
  width:190px;
  height:245px;
  object-fit:cover;
  border:5px solid #b18a50;
  border-radius:5px;
  box-shadow:0 8px 22px #60452b55;
  margin:15px 0;
}
.book-no-cover{
  width:190px;
  height:245px;
  border:4px double #b18a50;
  display:flex;
  align-items:center;
  justify-content:center;
  font-size:65px;
  color:#a47b42;
  margin:15px 0;
  background:#ead8b8;
}
.book-title-page h1{
  font-size:34px;
  color:#71394c;
  margin:15px 0 5px;
  line-height:1.6;
}
.book-author{
  color:#8b6840;
  font-size:17px;
  margin:5px 0 15px;
}
.book-description{
  max-width:600px;
  color:#594b40;
  font-size:16px;
  line-height:2;
  white-space:pre-wrap;
}
.book-meta{
  color:#8b6840;
  font-size:13px;
  margin-top:15px;
}
.book-start{
  margin-top:25px;
  background:#71394c;
  color:#fff5e6;
  padding:13px 30px;
  font-size:16px;
}
.book-start:hover{background:#8c4a60}
.book-page{
  background:#f4ecdf;
  color:#30252a;
  min-height:500px;
  padding:45px 55px;
  margin-top:25px;
  border:1px solid #d8c6b2;
  box-shadow:0 8px 25px #0005;
  position:relative;
}
.book-page:before{
  content:"";
  display:block;
  width:80px;
  height:3px;
  background:#b18a50;
  margin:0 auto 25px;
}
.book-page h2{
  color:#71394c;
  text-align:center;
  font-size:24px;
  margin:0 0 30px;
  padding-bottom:18px;
  border-bottom:1px solid #d8c6b2;
}
.book-chapter-content{
  font-size:19px;
  line-height:2.3;
  white-space:pre-wrap;
  overflow-wrap:anywhere;
  text-align:justify;
  color:#30252a;
}
.book-page-number{
  text-align:center;
  color:#a58a6d;
  font-size:13px;
  margin-top:35px;
}
.book-ending-page{
  min-height:570px;
  margin-top:25px;
  padding:45px 25px;
  display:flex;
  flex-direction:column;
  justify-content:center;
  align-items:center;
  text-align:center;
  border:9px double #b18a50;
  outline:1px solid #e0c38e;
  outline-offset:-18px;
  background:radial-gradient(ellipse at center,#fff9ec 0%,#f0dfc3 75%,#dfc69f 100%);
  box-shadow:0 12px 35px #0008;
}
.book-ending-ornament{
  font-size:40px;
  color:#a47b42;
  margin:15px;
}
.book-ending-page h2{
  color:#71394c;
  font-size:36px;
  margin:15px 0;
}
.book-ending-page p{
  color:#8b6840;
  font-size:18px;
}
.book-ending-page button{
  margin-top:25px;
  background:#71394c;
  color:white;
}
.reader-heading{text-align:center;color:var(--gold);margin-bottom:15px}
.reader-back{margin-bottom:15px}
.reader-cover-preview{
  width:100%;
  max-height:300px;
  object-fit:contain;
  border-radius:10px;
  margin:10px 0;
}
footer{text-align:center;padding:30px;color:var(--muted);border-top:1px solid var(--border);margin-top:40px}
.row{display:grid;grid-template-columns:1fr 1fr;gap:12px}
hr{border:0;border-top:1px solid var(--border);margin:20px 0}
#message{position:fixed;bottom:15px;left:15px;right:15px;max-width:500px;margin:auto;background:#382b3a;border:1px solid var(--gold);padding:13px;border-radius:10px;z-index:30;display:none;text-align:center}
#installAppBtn{background:var(--gold);color:#211721}
.cover-upload{border:1px dashed var(--gold);border-radius:12px;padding:15px;text-align:center;background:#120f15;margin:8px 0 15px}
.cover-upload input{border:0;background:transparent}
#coverPreview{display:none;max-width:180px;max-height:230px;object-fit:cover;border-radius:10px;margin:12px auto}

@media(max-width:650px){
  .hero h1{font-size:25px}
  .row{grid-template-columns:1fr}
  header{position:static}
  nav{width:100%}
  nav button{flex:1}
  .book-title-page{min-height:550px;padding:35px 20px}
  .book-title-page h1{font-size:27px}
  .book-page{padding:30px 20px;min-height:400px}
  .book-page h2{font-size:21px}
  .book-chapter-content{font-size:17px;line-height:2.2}
  .book-ending-page{min-height:450px}
}
</style>
</head>

<body>
<header>
  <div class="top">
    <div class="logo">✦ مملكة الروايات ✦</div>
    <nav>
      <button class="secondary" onclick="showPage('home')">الرئيسية</button>
      <button class="secondary" onclick="showPage('library')">مكتبة الروايات</button>
      <button class="secondary" onclick="showPage('writer')">اكتب روايتك</button>
      <button class="secondary" onclick="showPage('account')">حسابي</button>
      <button id="installAppBtn" class="hidden" onclick="installApp()">تثبيت التطبيق</button>
    </nav>
    <select id="language" style="width:auto;margin:0" onchange="changeLanguage()">
      <option value="ar">العربية</option>
      <option value="en">English</option>
      <option value="fr">Français</option>
    </select>
  </div>
</header>

<main>
<section id="home" class="page">
  <div class="hero">
    <h1 id="heroTitle">عالم من الحكايات لا ينتهي</h1>
    <p id="heroText">اكتشف روايات جديدة، اقرأ قصصًا من عوالم مختلفة، أو ابدأ رحلتك ككاتب وانشر إبداعك.</p>
    <div class="actions" style="justify-content:center">
      <button onclick="showPage('library')" id="readBtn">اكتشف الروايات</button>
      <button class="secondary" onclick="showPage('writer')" id="writeBtn">ابدأ الكتابة</button>
    </div>
  </div>
  <div class="section">
    <h2 id="latestTitle">أحدث الروايات</h2>
    <div id="latestStories" class="grid"></div>
  </div>
</section>

<section id="library" class="page hidden">
  <h2 id="libraryTitle">مكتبة الروايات</h2>
  <div class="panel">
    <input id="search" placeholder="ابحث عن رواية أو كاتب..." oninput="renderLibrary()">
    <div class="row">
      <select id="filterCategory" onchange="renderLibrary()">
        <option value="">كل التصنيفات</option>
        <option>رعب</option><option>غموض</option><option>رومانسية</option>
        <option>خيال</option><option>مغامرة</option><option>جريمة</option>
        <option>تاريخية</option><option>أخرى</option>
      </select>
      <select id="filterLanguage" onchange="renderLibrary()">
        <option value="">كل اللغات</option>
        <option value="ar">العربية</option>
        <option value="en">English</option>
        <option value="fr">Français</option>
      </select>
    </div>
  </div>
  <div id="libraryStories" class="grid"></div>
</section>

<section id="account" class="page hidden">
  <h2>حسابي</h2>
  <div id="accountLoggedOut" class="panel">
    <h3>إنشاء حساب جديد</h3>
    <label>اسم الكاتب أو القارئ</label>
    <input id="signupName" placeholder="اسمك">
    <label>البريد الإلكتروني</label>
    <input id="signupEmail" type="email" placeholder="example@email.com">
    <label>كلمة المرور</label>
    <input id="signupPassword" type="password" placeholder="8 أحرف على الأقل">
    <button onclick="signUp()">إنشاء حساب</button>
    <hr>
    <h3>تسجيل الدخول</h3>
    <label>البريد الإلكتروني</label>
    <input id="loginEmail" type="email">
    <label>كلمة المرور</label>
    <input id="loginPassword" type="password">
    <button onclick="signIn()">تسجيل الدخول</button>
    <p class="muted">يجب أن تتكون كلمة المرور من 8 أحرف على الأقل. استعادة كلمة المرور غير متاحة حالياً.</p>
  </div>
  <div id="accountLoggedIn" class="panel hidden">
    <h3 id="welcomeUser"></h3>
    <p>أنت مسجل الدخول الآن.</p>
    <button onclick="showPage('writer')">مساحة الكاتب</button>
    <button class="danger" onclick="signOut()">تسجيل الخروج</button>
  </div>
</section>

<section id="writer" class="page hidden">
  <h2>مساحة الكاتب</h2>
  <div id="writerGuest" class="panel">
    يجب تسجيل الدخول أولًا حتى تتمكن من كتابة رواياتك ونشرها.
    <button onclick="showPage('account')">الذهاب إلى حسابي</button>
  </div>
  <div id="writerContent" class="hidden">
    <div class="panel">
      <h3>إنشاء رواية جديدة</h3>
      <label>عنوان الرواية</label>
      <input id="storyTitle" placeholder="اكتب عنوان روايتك">
      <label>وصف الرواية</label>
      <textarea id="storyDescription" placeholder="اكتب نبذة عن الرواية"></textarea>
      <div class="row">
        <div>
          <label>التصنيف</label>
          <select id="storyCategory">
            <option>رعب</option><option>غموض</option><option>رومانسية</option>
            <option>خيال</option><option>مغامرة</option><option>جريمة</option>
            <option>تاريخية</option><option>أخرى</option>
          </select>
        </div>
        <div>
          <label>لغة الرواية</label>
          <select id="storyLanguage">
            <option value="ar">العربية</option>
            <option value="en">English</option>
            <option value="fr">Français</option>
          </select>
        </div>
      </div>
      <label>غلاف الرواية</label>
      <div class="cover-upload">
        <p>اختاري صورة الغلاف من جهازك</p>
        <input id="storyCoverFile" type="file" accept="image/png,image/jpeg,image/webp">
        <img id="coverPreview" alt="معاينة غلاف الرواية">
        <p class="muted">الصيغ المقبولة: PNG وJPG وWEBP. الحجم الأقصى 5 ميغابايت.</p>
      </div>
      <label>نوع الرواية</label>
      <select id="storyPaid" onchange="togglePrice()">
        <option value="false">مجانية</option>
        <option value="true">مدفوعة</option>
      </select>
      <div id="priceBox" class="hidden">
        <label>السعر</label>
        <input id="storyPrice" type="number" min="0" step="0.01" placeholder="مثال: 5">
        <p class="muted">عرض السعر لا يعني أن الدفع الإلكتروني مفعّل. الروايات المدفوعة غير متاحة للقراء حتى ربط وسيلة دفع حقيقية.</p>
      </div>
      <button id="createStoryBtn" onclick="createStory()">إنشاء الرواية ونشرها</button>
    </div>
    <div class="panel">
      <h3>رواياتي</h3>
      <div id="myStories"></div>
    </div>
    <div id="chapterEditor" class="panel hidden">
      <h3 id="chapterStoryName">إدارة فصول الرواية</h3>
      <label>عنوان الفصل</label>
      <input id="chapterTitle" placeholder="الفصل الأول">
      <label>محتوى الفصل</label>
      <textarea id="chapterContent" style="min-height:300px" placeholder="ابدأ كتابة روايتك هنا..."></textarea>
      <p id="saveStatus" class="status">لم يتم الحفظ بعد</p>
      <button onclick="saveChapter()">حفظ الفصل</button>
      <button class="secondary" onclick="newChapter()">فصل جديد</button>
      <hr>
      <h3>فصول الرواية</h3>
      <div id="myChapters"></div>
      <button class="secondary" onclick="closeEditor()">إغلاق المحرر</button>
    </div>
  </div>
</section>

<section id="readerPage" class="page hidden">
  <button class="secondary reader-back" onclick="showPage('library')">العودة إلى المكتبة</button>
  <div class="panel">
    <div id="readerChapters"></div>
    <div id="readerContent" class="reader hidden"></div>
  </div>
</section>
</main>

<footer>
  ✦ Kingdom of Novels | مملكة الروايات ✦
  <p>A World of Stories Without Borders</p>
  <p>مساحة تجمع الكتّاب والقرّاء من مختلف أنحاء العالم.</p>
</footer>
<div id="message"></div>

<script>
const API_BASE="https://kingdom-novels-api.reemhebas66.workers.dev";
const TOKEN_KEY="kn_token";
let token=localStorage.getItem(TOKEN_KEY)||"";
let currentUser=null;
let libraryStories=[];
let myStories=[];
let selectedStory=null;
let selectedChapter=null;
let chapterTimer=null;
let savingChapter=false;
let currentLang="ar";
let deferredInstallPrompt=null;
let selectedCoverFile=null;

document.getElementById("storyCoverFile").addEventListener("change",function(){
  const file=this.files[0];
  const preview=document.getElementById("coverPreview");
  selectedCoverFile=null;
  preview.style.display="none";
  if(preview.src.startsWith("blob:"))URL.revokeObjectURL(preview.src);
  preview.removeAttribute("src");
  if(!file)return;
  if(!["image/jpeg","image/png","image/webp"].includes(file.type)){
    notify("اختاري صورة بصيغة JPG أو PNG أو WEBP.");this.value="";return;
  }
  if(file.size>5*1024*1024){
    notify("حجم الصورة يجب ألا يتجاوز 5 ميغابايت.");this.value="";return;
  }
  selectedCoverFile=file;
  preview.src=URL.createObjectURL(file);
  preview.style.display="block";
});

async function api(path,options={}){
  const headers=new Headers(options.headers||{});
  const isFormData=options.body instanceof FormData;
  if(options.body&&!isFormData&&!headers.has("Content-Type"))headers.set("Content-Type","application/json");
  if(token)headers.set("Authorization","Bearer "+token);
  let response;
  try{response=await fetch(API_BASE+path,{...options,headers});}
  catch(error){throw new Error("تعذر الاتصال بالخادم. تحققي من اتصال الإنترنت.");}
  let result;
  try{result=await response.json();}
  catch{throw new Error("استجاب الخادم ببيانات غير مفهومة.");}
  if(!response.ok||result.success===false){
    if(response.status===401&&token){
      token="";localStorage.removeItem(TOKEN_KEY);currentUser=null;updateAccount();
    }
    throw new Error(result.message||result.error||"حدث خطأ أثناء تنفيذ الطلب.");
  }
  return result;
}

async function uploadStoryCover(file){
  const formData=new FormData();
  formData.append("file",file);
  const result=await api("/api/upload/image",{method:"POST",body:formData});
  const imageUrl=result.url||result.fileUrl||result.file?.url||result.image?.url||result.data?.url;
  if(!imageUrl)throw new Error("لم يرجع الخادم رابط الصورة بعد الرفع.");
  return imageUrl;
}

function saveToken(value){
  token=value||"";
  if(token)localStorage.setItem(TOKEN_KEY,token);
  else localStorage.removeItem(TOKEN_KEY);
}

function changeLanguage(){
  currentLang=document.getElementById("language").value;
  const translations={
    ar:{hero:"عالم من الحكايات لا ينتهي",intro:"اكتشف روايات جديدة، اقرأ قصصًا من عوالم مختلفة، أو ابدأ رحلتك ككاتب وانشر إبداعك.",read:"اكتشف الروايات",write:"ابدأ الكتابة",latest:"أحدث الروايات",library:"مكتبة الروايات",search:"ابحث عن رواية أو كاتب..."},
    en:{hero:"A world of endless stories",intro:"Discover new novels, explore different worlds, or begin your journey as a writer.",read:"Explore novels",write:"Start writing",latest:"Latest novels",library:"Novel Library",search:"Search for a novel or author..."},
    fr:{hero:"Un monde d'histoires sans fin",intro:"Découvrez de nouveaux romans, explorez différents univers ou commencez votre aventure d'écrivain.",read:"Découvrir les romans",write:"Commencer à écrire",latest:"Derniers romans",library:"Bibliothèque de romans",search:"Rechercher un roman ou un auteur..."}
  };
  const t=translations[currentLang];
  document.documentElement.lang=currentLang;
  document.documentElement.dir=currentLang==="ar"?"rtl":"ltr";
  document.getElementById("heroTitle").textContent=t.hero;
  document.getElementById("heroText").textContent=t.intro;
  document.getElementById("readBtn").textContent=t.read;
  document.getElementById("writeBtn").textContent=t.write;
  document.getElementById("latestTitle").textContent=t.latest;
  document.getElementById("libraryTitle").textContent=t.library;
  document.getElementById("search").placeholder=t.search;
}

function notify(text){
  const el=document.getElementById("message");
  el.textContent=text;el.style.display="block";
  clearTimeout(notify.timer);
  notify.timer=setTimeout(()=>el.style.display="none",4500);
}

function esc(value){
  return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}

function safeImageUrl(value){
  if(!value)return "";
  try{const url=new URL(value);return ["https:","http:"].includes(url.protocol)?url.href:"";}
  catch{return "";}
}

function showPage(id){
  document.querySelectorAll(".page").forEach(p=>p.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
  if(id==="library")loadLibrary();
  if(id==="writer")loadMyStories();
  if(id==="home")loadHome();
  window.scrollTo({top:0,behavior:"smooth"});
}

async function refreshUser(){
  if(!token){currentUser=null;updateAccount();return;}
  try{const result=await api("/api/auth/me");currentUser=result.user||null;}
  catch(error){currentUser=null;saveToken("");}
  updateAccount();
}

function updateAccount(){
  const logged=!!currentUser;
  document.getElementById("accountLoggedOut").classList.toggle("hidden",logged);
  document.getElementById("accountLoggedIn").classList.toggle("hidden",!logged);
  document.getElementById("writerGuest").classList.toggle("hidden",logged);
  document.getElementById("writerContent").classList.toggle("hidden",!logged);
  if(logged){
    const name=currentUser.display_name||currentUser.email||"كاتب";
    document.getElementById("welcomeUser").textContent="مرحبًا، "+name;
  }
}

async function signUp(){
  const name=document.getElementById("signupName").value.trim();
  const email=document.getElementById("signupEmail").value.trim();
  const password=document.getElementById("signupPassword").value;
  if(!name||!email||password.length<8){notify("أدخلي الاسم والبريد وكلمة مرور من 8 أحرف على الأقل.");return;}
  try{
    const result=await api("/api/auth/register",{method:"POST",body:JSON.stringify({email,password,displayName:name})});
    saveToken(result.token);currentUser=result.user;updateAccount();
    document.getElementById("signupName").value="";
    document.getElementById("signupEmail").value="";
    document.getElementById("signupPassword").value="";
    notify("تم إنشاء الحساب بنجاح!");showPage("writer");
  }catch(error){notify("تعذر إنشاء الحساب: "+error.message);}
}

async function signIn(){
  const email=document.getElementById("loginEmail").value.trim();
  const password=document.getElementById("loginPassword").value;
  if(!email||!password){notify("أدخلي البريد الإلكتروني وكلمة المرور.");return;}
  try{
    const result=await api("/api/auth/login",{method:"POST",body:JSON.stringify({email,password})});
    saveToken(result.token);currentUser=result.user;updateAccount();
    document.getElementById("loginPassword").value="";
    notify("تم تسجيل الدخول بنجاح.");showPage("writer");
  }catch(error){notify("تعذر تسجيل الدخول: "+error.message);}
}

async function signOut(){
  try{if(token)await api("/api/auth/logout",{method:"POST"});}
  catch(error){console.warn("Logout request:",error.message);}
  saveToken("");currentUser=null;myStories=[];selectedStory=null;selectedChapter=null;
  updateAccount();showPage("home");notify("تم تسجيل الخروج.");
}

function storyCard(s){
  const image=safeImageUrl(s.cover_url);
  const cover=image?`<img src="${esc(image)}" alt="غلاف الرواية" onerror="this.parentElement.textContent='✦'">`:"✦";
  const paid=s.is_paid?`مدفوعة - ${esc(s.price??"")}`:"مجانية";
  return `<article class="card">
    <div class="cover">${cover}</div>
    <div class="cardbody">
      <h3>${esc(s.title)}</h3>
      <p>${esc(s.description||"لا يوجد وصف بعد.")}</p>
      <div class="muted">${esc(s.author_name||"كاتب")} · ${esc(s.category||"أخرى")}</div>
      <div class="status">${paid}</div>
      <div class="actions"><button onclick="openStory('${esc(s.id)}')">قراءة الرواية</button></div>
    </div>
  </article>`;
}

async function loadHome(){
  try{
    const result=await api("/api/stories");
    const stories=(result.stories||[]).filter(s=>s.status==="published")
      .sort((a,b)=>new Date(b.created_at)-new Date(a.created_at)).slice(0,6);
    document.getElementById("latestStories").innerHTML=stories.length?stories.map(storyCard).join(""):"<p class='muted'>لا توجد روايات منشورة بعد. كوني أول من ينشر رواية!</p>";
  }catch(error){
    document.getElementById("latestStories").innerHTML="<p class='muted'>تعذر تحميل الروايات حالياً.</p>";
    console.error(error);
  }
}

async function loadLibrary(){
  try{
    const result=await api("/api/stories");
    libraryStories=(result.stories||[]).filter(s=>s.status==="published");
    renderLibrary();
  }catch(error){notify("تعذر تحميل المكتبة: "+error.message);}
}

function renderLibrary(){
  const q=(document.getElementById("search").value||"").toLowerCase();
  const cat=document.getElementById("filterCategory").value;
  const lang=document.getElementById("filterLanguage").value;
  const filtered=libraryStories.filter(s=>{
    const text=`${s.title} ${s.author_name||""} ${s.description||""}`.toLowerCase();
    return text.includes(q)&&(!cat||s.category===cat)&&(!lang||s.language===lang);
  });
  document.getElementById("libraryStories").innerHTML=filtered.length?filtered.map(storyCard).join(""):"<p class='muted'>لم نعثر على روايات مطابقة.</p>";
}

async function createStory(){
  if(!currentUser){notify("سجلي الدخول أولًا.");return;}
  const title=document.getElementById("storyTitle").value.trim();
  const description=document.getElementById("storyDescription").value.trim();
  const category=document.getElementById("storyCategory").value;
  const language=document.getElementById("storyLanguage").value;
  const is_paid=document.getElementById("storyPaid").value==="true";
  const price=is_paid?Number(document.getElementById("storyPrice").value||0):0;
  if(!title){notify("اكتبي عنوان الرواية.");return;}
  if(is_paid&&price<=0){notify("أدخلي سعرًا صحيحًا للرواية.");return;}
  const createButton=document.getElementById("createStoryBtn");
  createButton.disabled=true;
  try{
    let cover_url=null;
    if(selectedCoverFile){notify("جارٍ رفع غلاف الرواية...");cover_url=await uploadStoryCover(selectedCoverFile);}
    const result=await api("/api/stories",{method:"POST",body:JSON.stringify({title,description,category,language,cover_url,is_paid,price})});
    document.getElementById("storyTitle").value="";
    document.getElementById("storyDescription").value="";
    document.getElementById("storyPrice").value="";
    document.getElementById("storyCoverFile").value="";
    const preview=document.getElementById("coverPreview");
    if(preview.src.startsWith("blob:"))URL.revokeObjectURL(preview.src);
    preview.style.display="none";preview.removeAttribute("src");selectedCoverFile=null;
    notify("تم إنشاء الرواية ونشرها مباشرة!");
    await loadMyStories();
    const story=myStories.find(s=>s.id===result.id);
    if(story)selectStory(story);
  }catch(error){notify("لم يتم إنشاء الرواية: "+error.message);}
  finally{createButton.disabled=false;}
}

async function loadMyStories(){
  if(!currentUser)return;
  try{
    const result=await api("/api/stories");
    myStories=(result.stories||[]).filter(s=>s.author_id===currentUser.id)
      .sort((a,b)=>new Date(b.created_at)-new Date(a.created_at));
    renderMyStories();
  }catch(error){notify("تعذر تحميل رواياتك: "+error.message);}
}

function renderMyStories(){
  const el=document.getElementById("myStories");
  if(!myStories.length){el.innerHTML="<p class='muted'>لم تنشئي أي رواية بعد.</p>";return;}
  el.innerHTML=myStories.map(s=>{
    const isPublished=s.status==="published";
    return `<div class="panel">
      <h3>${esc(s.title)}</h3>
      <p class="muted">الحالة: ${isPublished?"منشورة":"مسودة"}</p>
      <div class="actions">
        <button onclick="selectStoryById('${esc(s.id)}')">إدارة الفصول</button>
        ${isPublished?`<button class="secondary" disabled>منشورة</button>`:`<button onclick="submitStory('${esc(s.id)}')">نشر الرواية</button>`}
        <button class="secondary" onclick="editStory('${esc(s.id)}')">تعديل المعلومات</button>
        <button class="danger" onclick="deleteStory('${esc(s.id)}')">حذف الرواية</button>
      </div>
    </div>`;
  }).join("");
}

function selectStoryById(id){
  const story=myStories.find(s=>s.id===id);
  if(story)selectStory(story);
}

function selectStory(story){
  selectedStory=story;selectedChapter=null;
  document.getElementById("chapterEditor").classList.remove("hidden");
  document.getElementById("chapterStoryName").textContent="فصول رواية: "+story.title;
  document.getElementById("chapterTitle").value="";
  document.getElementById("chapterContent").value="";
  document.getElementById("saveStatus").textContent="فصل جديد";
  loadMyChapters();
  document.getElementById("chapterEditor").scrollIntoView({behavior:"smooth"});
}

function closeEditor(){
  clearTimeout(chapterTimer);
  document.getElementById("chapterEditor").classList.add("hidden");
  selectedStory=null;selectedChapter=null;
}

function newChapter(){
  clearTimeout(chapterTimer);selectedChapter=null;
  document.getElementById("chapterTitle").value="";
  document.getElementById("chapterContent").value="";
  document.getElementById("saveStatus").textContent="فصل جديد";
}

async function loadMyChapters(){
  if(!selectedStory)return;
  try{
    const result=await api("/api/stories/"+encodeURIComponent(selectedStory.id)+"/chapters");
    const chapters=result.chapters||[];
    document.getElementById("myChapters").innerHTML=chapters.length?chapters.map(c=>`
      <div class="panel">
        <b>${esc(c.chapter_number)} - ${esc(c.title)}</b>
        <div class="actions">
          <button onclick="editChapter('${esc(c.id)}')">فتح الفصل</button>
          <button class="danger" onclick="deleteChapter('${esc(c.id)}')">حذف</button>
        </div>
      </div>`).join(""):"<p class='muted'>لم تتم إضافة فصول بعد.</p>";
  }catch(error){notify("تعذر تحميل الفصول: "+error.message);}
}

async function editChapter(id){
  try{
    const result=await api("/api/chapters/"+encodeURIComponent(id));
    const data=result.chapter;
    if(!data)throw new Error("لم يتم العثور على الفصل.");
    selectedChapter=data;
    document.getElementById("chapterTitle").value=data.title;
    document.getElementById("chapterContent").value=data.content;
    document.getElementById("saveStatus").textContent="تم فتح الفصل";
  }catch(error){notify("تعذر فتح الفصل: "+error.message);}
}

async function saveChapter(){
  if(!currentUser||!selectedStory||savingChapter)return;
  const title=document.getElementById("chapterTitle").value.trim();
  const content=document.getElementById("chapterContent").value;
  if(!title||!content.trim()){notify("اكتبي عنوان الفصل ومحتواه أولًا.");return;}
  savingChapter=true;
  document.getElementById("saveStatus").textContent="جارٍ الحفظ...";
  try{
    if(selectedChapter&&selectedChapter.id){
      await api("/api/chapters/"+encodeURIComponent(selectedChapter.id),{method:"PATCH",body:JSON.stringify({title,content})});
      selectedChapter={...selectedChapter,title,content};
    }else{
      const chaptersResult=await api("/api/stories/"+encodeURIComponent(selectedStory.id)+"/chapters");
      const chapters=chaptersResult.chapters||[];
      const nextNumber=chapters.reduce((max,c)=>Math.max(max,Number(c.chapter_number)||0),0)+1;
      const result=await api("/api/stories/"+encodeURIComponent(selectedStory.id)+"/chapters",{
        method:"POST",body:JSON.stringify({title,content,chapter_number:nextNumber})
      });
      selectedChapter={id:result.id,title,content,chapter_number:nextNumber};
    }
    document.getElementById("saveStatus").textContent="تم الحفظ بنجاح";
    notify("تم حفظ الفصل.");
    await loadMyChapters();
  }catch(error){
    document.getElementById("saveStatus").textContent="فشل الحفظ";
    notify("تعذر حفظ الفصل: "+error.message);
  }finally{savingChapter=false;}
}

document.getElementById("chapterTitle").addEventListener("input",scheduleAutosave);
document.getElementById("chapterContent").addEventListener("input",scheduleAutosave);

function scheduleAutosave(){
  if(!selectedStory)return;
  document.getElementById("saveStatus").textContent="توجد تغييرات غير محفوظة...";
  clearTimeout(chapterTimer);
  chapterTimer=setTimeout(()=>{
    const title=document.getElementById("chapterTitle").value.trim();
    const content=document.getElementById("chapterContent").value;
    if(title&&content.trim())saveChapter();
  },1800);
}

async function submitStory(id){
  if(!currentUser){notify("سجلي الدخول أولًا.");return;}
  try{
    notify("جارٍ نشر الرواية...");
    await api("/api/stories/"+encodeURIComponent(id)+"/submit",{method:"POST"});
    notify("تم نشر الرواية بنجاح!");
    await loadMyStories();
  }catch(error){notify("تعذر نشر الرواية: "+error.message);}
}

async function editStory(id){
  const story=myStories.find(s=>s.id===id);
  if(!story)return;
  const title=prompt("عنوان الرواية:",story.title);
  if(title===null)return;
  const description=prompt("وصف الرواية:",story.description||"");
  if(description===null)return;
  if(!title.trim()){notify("يجب كتابة عنوان للرواية.");return;}
  try{
    await api("/api/stories/"+encodeURIComponent(id),{method:"PATCH",body:JSON.stringify({title:title.trim(),description})});
    notify("تم تحديث الرواية.");await loadMyStories();
  }catch(error){notify("تعذر تحديث الرواية: "+error.message);}
}

async function deleteStory(id){
  if(!confirm("هل أنت متأكد من حذف الرواية وجميع فصولها؟"))return;
  try{
    await api("/api/stories/"+encodeURIComponent(id),{method:"DELETE"});
    if(selectedStory?.id===id)closeEditor();
    notify("تم حذف الرواية.");await loadMyStories();
  }catch(error){notify("تعذر حذف الرواية: "+error.message);}
}

async function deleteChapter(id){
  if(!confirm("هل تريد حذف هذا الفصل؟"))return;
  try{
    await api("/api/chapters/"+encodeURIComponent(id),{method:"DELETE"});
    if(selectedChapter?.id===id)newChapter();
    notify("تم حذف الفصل.");await loadMyChapters();
  }catch(error){notify("تعذر حذف الفصل: "+error.message);}
}

function togglePrice(){
  const paid=document.getElementById("storyPaid").value==="true";
  document.getElementById("priceBox").classList.toggle("hidden",!paid);
}

/* الانتقال من صفحة العنوان إلى الفصل الأول */
function startBookReading(){
  const firstChapter=document.querySelector(".book-page");
  if(firstChapter)firstChapter.scrollIntoView({behavior:"smooth",block:"start"});
}

/* فتح الرواية وعرض صفحة العنوان ثم الفصول ثم صفحة النهاية */
async function openStory(id){
  try{
    const result=await api("/api/stories/"+encodeURIComponent(id));
    const story=result.story;
    if(!story){notify("لم يتم العثور على الرواية.");return;}

    document.querySelectorAll(".page").forEach(p=>p.classList.add("hidden"));
    document.getElementById("readerPage").classList.remove("hidden");

    const reader=document.getElementById("readerChapters");
    reader.innerHTML='<div class="notice">جارٍ تحميل الرواية...</div>';
    document.getElementById("readerContent").classList.add("hidden");

    if(story.is_paid&&story.author_id!==currentUser?.id){
      reader.innerHTML=`<div class="notice">هذه رواية مدفوعة. سعرها: ${esc(story.price)}. القراءة غير متاحة حتى يتم ربط نظام دفع حقيقي.</div>`;
      window.scrollTo({top:0,behavior:"smooth"});
      return;
    }

    const chaptersResult=await api("/api/stories/"+encodeURIComponent(id)+"/chapters");
    const chapters=(chaptersResult.chapters||[]).sort((a,b)=>
      Number(a.chapter_number)-Number(b.chapter_number)
    );

    const cover=safeImageUrl(story.cover_url);
    const coverHTML=cover
      ?`<img class="book-cover-image" src="${esc(cover)}" alt="غلاف ${esc(story.title)}">`
      :`<div class="book-no-cover">✦</div>`;

    const titlePage=`
      <section class="book-title-page">
        <div class="book-emblem">✦</div>
        <div>مملكة الروايات</div>
        ${coverHTML}
        <h1>${esc(story.title)}</h1>
        <div class="book-author">بقلم: ${esc(story.author_name||"كاتب")}</div>
        <div class="book-description">${esc(story.description||"")}</div>
        <div class="book-meta">${esc(story.category||"")} · ${esc(story.language||"")}</div>
        <button class="book-start" onclick="startBookReading()">✦ ابدئي القراءة ✦</button>
        <div class="book-emblem">❧</div>
      </section>
    `;

    if(!chapters.length){
      reader.innerHTML=titlePage+`
        <section class="book-ending-page">
          <div class="book-ending-ornament">✦ ❧ ✦</div>
          <h2>لا توجد فصول بعد</h2>
          <p>لم يضف الكاتب فصول هذه الرواية بعد.</p>
          <button onclick="showPage('library')">العودة إلى المكتبة</button>
        </section>`;
      window.scrollTo({top:0,behavior:"smooth"});
      return;
    }

    const chaptersHTML=chapters.map((chapter,index)=>`
      <article class="book-page" id="reading-chapter-${index+1}">
        <h2>${esc(chapter.title||"الفصل "+(index+1))}</h2>
        <div class="book-chapter-content">${esc(chapter.content||"")}</div>
        <div class="book-page-number">✦ ${index+1} ✦</div>
      </article>
    `).join("");

    const endingPage=`
      <section class="book-ending-page">
        <div class="book-ending-ornament">✦ ❧ ✦</div>
        <h2>نهاية الرواية</h2>
        <p>${esc(story.title)}</p>
        <div class="book-ending-ornament">❧ ✦ ❧</div>
        <p>شكرًا لك على القراءة</p>
        <button onclick="showPage('library')">العودة إلى مكتبة الروايات</button>
      </section>
    `;

    reader.innerHTML=`
      <div class="book-shell">
        ${titlePage}
        ${chaptersHTML}
        ${endingPage}
      </div>
    `;

    window.scrollTo({top:0,behavior:"smooth"});
  }catch(error){
    notify("تعذر فتح الرواية: "+error.message);
  }
}

async function readChapter(id){
  try{
    const result=await api("/api/chapters/"+encodeURIComponent(id));
    const data=result.chapter;
    if(!data)throw new Error("لم يتم العثور على الفصل.");
    document.getElementById("readerContent").innerHTML=`<h2>${esc(data.title)}</h2><div>${esc(data.content)}</div>`;
    document.getElementById("readerContent").classList.remove("hidden");
    document.getElementById("readerContent").scrollIntoView({behavior:"smooth"});
  }catch(error){notify("تعذر فتح الفصل: "+error.message);}
}

window.addEventListener("beforeinstallprompt",event=>{
  event.preventDefault();deferredInstallPrompt=event;
  document.getElementById("installAppBtn").classList.remove("hidden");
});

async function installApp(){
  if(!deferredInstallPrompt){
    notify("يمكنك تثبيت الموقع من قائمة Chrome عبر Install page as app.");return;
  }
  deferredInstallPrompt.prompt();
  const choice=await deferredInstallPrompt.userChoice;
  if(choice.outcome==="accepted")notify("بدأ تثبيت مملكة الروايات!");
  else notify("تم إلغاء التثبيت.");
  deferredInstallPrompt=null;
  document.getElementById("installAppBtn").classList.add("hidden");
}

window.addEventListener("appinstalled",()=>{
  document.getElementById("installAppBtn").classList.add("hidden");
  notify("تم تثبيت مملكة الروايات بنجاح!");
});

if("serviceWorker" in navigator){
  window.addEventListener("load",()=>{
    navigator.serviceWorker.register("./service-worker.js",{scope:"./"})
      .then(()=>console.log("Kingdom of Novels: Service Worker registered."))
      .catch(error=>console.error("Service Worker registration failed:",error));
  });
}

async function startSite(){
  await refreshUser();
  await loadHome();
}
startSite();
</script>
</body>
</html>
