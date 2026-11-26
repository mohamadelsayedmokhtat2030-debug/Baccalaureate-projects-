// Theme Toggle - Fixed
const themeToggle = document.getElementById("themeToggle");
const htmlEl = document.documentElement;

function applyTheme(theme) {
  htmlEl.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "dark" ? "#0a0e17" : "#0c1220");
}

// Initialize theme
const saved = localStorage.getItem("theme");
const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
const initialTheme = saved || (prefersDark ? "dark" : "light");
applyTheme(initialTheme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = htmlEl.getAttribute("data-theme") || "light";
    applyTheme(current === "dark" ? "light" : "dark");
  });
}

const STORAGE_KEY = "masharee_baccalaureya_order_v1";
function readOrder(){try{return JSON.parse(sessionStorage.getItem(STORAGE_KEY)||"{}")}catch(e){return {}}}
function saveOrder(data){sessionStorage.setItem(STORAGE_KEY,JSON.stringify({...readOrder(),...data}))}
function value(id){const el=document.getElementById(id);return el?el.value.trim():""}

const projectForm=document.getElementById("projectForm");
if(projectForm){projectForm.addEventListener("submit",e=>{e.preventDefault();if(!projectForm.reportValidity())return;saveOrder({projectName:value("projectName"),projectIdea:value("projectIdea"),projectNotes:value("projectNotes")});location.href="team.html"})}
const teamForm=document.getElementById("teamForm");
if(teamForm){teamForm.addEventListener("submit",e=>{e.preventDefault();if(!teamForm.reportValidity())return;const data={leaderName:value("leaderName"),leaderPhone:value("leaderPhone"),school:value("school"),admin:value("admin"),governorate:value("governorate"),students:[1,2,3,4,5].map(i=>value("student"+i))};if(!/^[0-9+\s()-]{8,20}$/.test(data.leaderPhone)){alert("من فضلك أدخل رقم هاتف صحيحًا.");return}saveOrder(data);location.href="review.html"})}
const review=document.getElementById("reviewContent");
if(review){
 const d=readOrder();
 const esc=s=>String(s||"—").replace(/[&<>"']/g,c=>({"&":"&","<":"<",">":">",'"':""","'":"&#39;"}[c]));
 const row=(label,val)=>`<div class="review-row"><span>${label}</span><strong>${esc(val)}</strong></div>`;
 const block=(title,rows)=>`<section class="review-block"><h2>${title}</h2>${rows}</section>`;
 review.innerHTML=block("بيانات المشروع",row("اسم المشروع",d.projectName)+row("الفكرة / الموضوع",d.projectIdea)+row("ملاحظات",d.projectNotes||"لا توجد"))+
 block("بيانات الفريق",row("قائد الفريق",d.leaderName)+row("رقم الهاتف",d.leaderPhone)+row("المدرسة",d.school)+row("الإدارة التعليمية",d.admin)+row("المحافظة",d.governorate)+row("أعضاء الفريق",Array.isArray(d.students)?d.students.join("، "):"—"));
}
const send=document.getElementById("sendWhatsApp");
if(send){send.addEventListener("click",()=>{const d=readOrder();if(!d.projectName||!d.projectIdea||!d.leaderName||!Array.isArray(d.students)||d.students.length!==5){alert("بيانات الطلب غير مكتملة. ارجع للخطوات السابقة وأكمل البيانات.");return}
const msg=`طلب تنفيذ مشروع - مشاريع البكالوريا المصرية\n\nاسم المشروع: ${d.projectName}\nفكرة المشروع: ${d.projectIdea}\nملاحظات: ${d.projectNotes||"لا توجد"}\n\nقائد الفريق: ${d.leaderName}\nهاتف القائد: ${d.leaderPhone}\nالمدرسة: ${d.school}\nالإدارة التعليمية: ${d.admin}\nالمحافظة: ${d.governorate}\nأعضاء الفريق الخمسة:\n${d.students.map((n,i)=>(i+1)+". "+n).join("\n")}\n\nالسعر: سيتم الرد عليكم بعد معرفة الفكرة\n\nالتسليمات المطلوبة:\n1- رابط إلكتروني للمشروع\n2- ملفات الكود المصدري\n3- شرح الموقع\n4- شرح طريقة كتابة الكود\n5- ملف البحث الأساسي من 3000 إلى 5000 كلمة\n\nأرجو تأكيد استلام الطلب وتوضيح الخطوة التالية.`;
window.open("https://wa.me/201554238612?text="+encodeURIComponent(msg),"_blank","noopener,noreferrer");
})}
