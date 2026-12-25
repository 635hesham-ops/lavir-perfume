const WHATSAPP = "201035066664";
const KEY = "lavir_products_v1";
const defaults = [
 {id:1,name:"عطر رجالي فاخر",price:850,category:"رجالي",image:"https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=700&q=80"},
 {id:2,name:"عطر أنثوي أنيق",price:920,category:"حريمي",image:"https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=700&q=80"},
 {id:3,name:"عطر للجنسين",price:780,category:"يونيسكس",image:"https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=700&q=80"}
];
let products=JSON.parse(localStorage.getItem(KEY)||"null")||defaults;
let cart=[];
const money=n=>Number(n).toLocaleString("ar-EG");
function save(){localStorage.setItem(KEY,JSON.stringify(products))}
function render(filter="الكل"){const el=document.querySelector("#products");const list=products.filter(p=>filter==="الكل"||p.category===filter);el.innerHTML=list.length?list.map(p=>`<article class="product"><img src="${p.image||'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=700&q=80'}" alt=""><h3>${esc(p.name)}</h3><div class="meta">${esc(p.category)}</div><div class="price">${money(p.price)} ج.م</div><button class="gold-btn" onclick="add(${p.id})">أضف للسلة</button></article>`).join(""):'<p class="empty">لا توجد منتجات في هذا القسم حاليًا.</p>'}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function add(id){const p=products.find(x=>x.id===id);if(p)cart.push(p);drawCart()}
function drawCart(){document.querySelector("#cartCount").textContent=cart.length;document.querySelector("#cartItems").innerHTML=cart.map((p,i)=>`<div class="cart-line"><span>${esc(p.name)}</span><span>${money(p.price)} ج.م <button onclick="removeItem(${i})" class="x">×</button></span></div>`).join("")||'<p class="empty">السلة فارغة</p>';document.querySelector("#total").textContent=money(cart.reduce((s,p)=>s+Number(p.price),0))}
function removeItem(i){cart.splice(i,1);drawCart()}
function toggleCart(open){document.querySelector("#cartPanel").classList.toggle("open",open);document.querySelector("#shade").classList.toggle("show",open)}
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");render(b.dataset.filter)}));
document.querySelector("#cartOpen").onclick=()=>toggleCart(true);document.querySelector("#cartClose").onclick=()=>toggleCart(false);document.querySelector("#shade").onclick=()=>toggleCart(false);
document.querySelector("#sendOrder").onclick=()=>{if(!cart.length)return alert("أضف منتجًا للسلة أولًا");const name=document.querySelector("#customerName").value.trim();const address=document.querySelector("#customerAddress").value.trim();if(!name||!address)return alert("اكتب الاسم والعنوان لإكمال الطلب");const lines=cart.map(p=>`- ${p.name}: ${p.price} جنيه`).join("%0A");const msg=`طلب جديد من LAVIR PERFUME%0Aالاسم: ${encodeURIComponent(name)}%0Aالعنوان: ${encodeURIComponent(address)}%0Aالمنتجات:%0A${lines}%0Aالإجمالي: ${cart.reduce((s,p)=>s+Number(p.price),0)} جنيه`;window.open(`https://wa.me/${WHATSAPP}?text=${msg}`,"_blank")};
render();drawCart();if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});