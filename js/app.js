const isAdminPage=document.body.classList.contains("admin-body");
function requireAdminLogin(){
 if(isAdminPage&&sessionStorage.getItem("bake5AdminAuthenticated")!=="true"){
  location.replace("login.html");
 }
}
requireAdminLogin();
window.addEventListener("pageshow",requireAdminLogin);

const defaultProducts = [
 {id:1,name:"Brownies Cake",category:"Cake Cokelat",stock:12,isDisplay:true,desc:"Brownies cokelat lembut dengan rasa manis yang kaya dan tekstur fudgy yang menggugah selera.",img:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=85"},
 {id:2,name:"Kue Bolu Coklat",category:"Bolu",stock:8,isDisplay:true,desc:"Bolu cokelat lembut dengan aroma cokelat yang kuat, cocok dinikmati saat berkumpul bersama keluarga.",img:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=85"},
 {id:3,name:"Bolu Pandan Coklat Keju",category:"Bolu Rasa",stock:6,isDisplay:true,desc:"Perpaduan harum pandan, cokelat, dan keju yang lembut dengan sensasi rasa manis gurih.",img:"https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=85"},
 {id:4,name:"Kue Strawberry",category:"Cake Buah",stock:10,isDisplay:true,desc:"Kue lembut berlapis krim manis dengan topping strawberry segar untuk tampilan yang cantik.",img:"https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=85"},
 {id:5,name:"Kue Blueberry",category:"Cake Buah",stock:5,isDisplay:false,desc:"Kue lembut dengan saus blueberry yang segar dan topping buah berwarna alami.",img:"https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=85"},
 {id:6,name:"Kue Vanilla",category:"Cake Classic",stock:9,isDisplay:true,desc:"Kue vanilla lembut dengan rasa klasik yang ringan, manis, dan cocok untuk berbagai acara.",img:"https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=85"},
 {id:7,name:"Red Velvet Cake",category:"Cake Classic",stock:7,isDisplay:true,desc:"Kue red velvet berlapis krim keju dengan tekstur lembut dan rasa manis yang seimbang.",img:"https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&w=800&q=85"},
 {id:8,name:"Cheesecake New York",category:"Cheesecake",stock:6,isDisplay:true,desc:"Cheesecake panggang bergaya New York dengan tekstur creamy dan dasar biskuit renyah.",img:"https://images.unsplash.com/photo-1524351199678-941a58a3df50?auto=format&fit=crop&w=800&q=85"},
 {id:9,name:"Lemon Tart",category:"Pastry",stock:8,isDisplay:true,desc:"Tart renyah dengan lemon curd segar yang menghadirkan perpaduan rasa manis dan asam.",img:"https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=800&q=85"},
 {id:10,name:"Donat Cokelat",category:"Donat",stock:15,isDisplay:true,desc:"Donat empuk dengan lapisan cokelat dan taburan renyah untuk teman minum teh.",img:"https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=800&q=85"},
 {id:11,name:"Croissant Butter",category:"Pastry",stock:10,isDisplay:true,desc:"Croissant berlapis dengan aroma butter yang harum dan bagian luar yang renyah.",img:"https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=85"},
 {id:12,name:"Cupcake Vanilla",category:"Cupcake",stock:12,isDisplay:true,desc:"Cupcake vanilla mungil dengan frosting lembut, cocok untuk sajian pesta dan acara.",img:"https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=800&q=85"},
 {id:13,name:"Tiramisu",category:"Dessert",stock:5,isDisplay:true,desc:"Dessert berlapis mascarpone dan kopi dengan taburan bubuk kakao yang khas.",img:"https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=85"},
 {id:14,name:"Cinnamon Roll",category:"Roti Manis",stock:9,isDisplay:true,desc:"Roti gulung kayu manis yang lembut dengan lapisan gula manis di atasnya.",img:"https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=800&q=85"},
 {id:15,name:"Roti Sobek Cokelat",category:"Roti Manis",stock:11,isDisplay:true,desc:"Roti sobek empuk dengan isian cokelat lumer yang nikmat disantap bersama keluarga.",img:"https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=85"}
];
let products;
try {
 const saved=JSON.parse(localStorage.getItem("bake5Products"));
 products=Array.isArray(saved)?saved:defaultProducts;
} catch(e) {
 products=defaultProducts;
}
const addedProducts=defaultProducts.filter(p=>p.id>6&&!products.some(savedProduct=>savedProduct.id===p.id));
let productsUpdated=false;
if(addedProducts.length){
 products=products.concat(addedProducts);
 productsUpdated=true;
}
const rotiSobek=products.find(p=>p.id===15&&p.name==="Roti Sobek Cokelat");
if(rotiSobek&&rotiSobek.img==="https://images.unsplash.com/photo-1608198093002-ad4e005484df?auto=format&fit=crop&w=800&q=85"){
 rotiSobek.img="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=85";
 productsUpdated=true;
}
if(productsUpdated){
 try {
  localStorage.setItem("bake5Products",JSON.stringify(products));
 } catch(storageError) {
  console.error("Produk baru dimuat, tetapi gagal disimpan ke localStorage.",storageError);
 }
}
const articles=[
 {title:"Rahasia Brownies yang Lembut",desc:"Tips sederhana untuk brownies yang kaya rasa dan tetap lembut.",img:products[0].img},
 {title:"Kue Strawberry Favorit",desc:"Perpaduan krim lembut dan buah segar untuk hari spesial.",img:products[4].img},
 {title:"Menikmati Kue untuk Waktu Santai",desc:"Temukan pilihan kue lembut yang cocok untuk menemani waktu santai.",img:products[1].img}
];
function productCard(p){return `<div class="col-sm-6 col-lg-4 product-item" data-search="${(p.name+" "+p.category+" "+p.desc).toLowerCase()}"><article class="product-card"><img src="${p.img}" alt="${p.name}" loading="lazy"><div class="card-body"><span class="category-badge">${p.category}</span><h5 class="mt-3 mb-2">${p.name}</h5><p class="text-muted small mb-0">${p.desc}</p></div></article></div>`}
function blogCard(a){return `<div class="col-md-6 col-lg-4"><article class="blog-card"><img src="${a.img}" alt="${a.title}" class="w-100" style="height:230px;object-fit:cover" loading="lazy"><div class="card-body"><h5>${a.title}</h5><p class="text-muted small">${a.desc}</p><a href="#" class="read-more" data-title="${a.title}">Baca selengkapnya <i class="bi bi-arrow-right"></i></a></div></article></div>`}
function render(id,html){const el=document.getElementById(id);if(el)el.innerHTML=html}
render("featured-products",products.filter(p=>p.isDisplay).slice(0,4).map(productCard).join(""));
render("all-products",products.filter(p=>p.isDisplay).map(productCard).join(""));
render("featured-blog",articles.map(blogCard).join(""));
render("all-blog",articles.map(blogCard).join(""));
const adminProductList=document.getElementById("admin-product-list");
const productForm=document.getElementById("product-form");
function saveProducts(){
 localStorage.setItem("bake5Products",JSON.stringify(products));
}
function resetProductForm(){
 if(!productForm)return;
 productForm.reset();
 document.getElementById("product-id").value="";
 document.getElementById("product-stock").value="0";
 document.getElementById("product-display").checked=true;
 document.getElementById("product-form-title").textContent="Tambah Produk";
 document.getElementById("product-submit").textContent="Simpan Produk";
 document.getElementById("product-cancel").classList.add("d-none");
}
function renderAdminProducts(){
 if(!adminProductList)return;
 document.getElementById("product-count").textContent=products.length+" produk";
 adminProductList.innerHTML=products.map(p=>`<tr><td><div class="d-flex align-items-center gap-2 admin-product-name"><img class="admin-product-thumb" src="${p.img}" alt="${p.name}"><div><b class="d-block">${p.name}</b><small class="text-muted">${p.category}</small></div></div></td><td><b>${p.stock}</b></td><td><span class="display-toggle-label ${p.isDisplay?"":"off"}"><i class="bi ${p.isDisplay?"bi-check-circle-fill":"bi-x-circle-fill"}"></i>${p.isDisplay?"Ditampilkan":"Tidak"}</span></td><td class="text-end"><button class="action-icon-btn" type="button" data-edit="${p.id}" title="Edit produk"><i class="bi bi-pencil-square"></i></button><button class="action-icon-btn delete" type="button" data-delete="${p.id}" title="Hapus produk"><i class="bi bi-trash"></i></button></td></tr>`).join("");
}
renderAdminProducts();
productForm?.addEventListener("submit",e=>{
 e.preventDefault();
 const id=document.getElementById("product-id").value;
 const product={
  id:id?Number(id):Date.now(),
  name:document.getElementById("product-name").value.trim(),
  category:document.getElementById("product-category").value.trim(),
  desc:document.getElementById("product-description").value.trim(),
  img:document.getElementById("product-image").value.trim(),
  stock:Number(document.getElementById("product-stock").value),
  isDisplay:document.getElementById("product-display").checked
 };
 if(product.stock<0)return;
 if(id){
  const index=products.findIndex(p=>p.id===Number(id));
  if(index>=0)products[index]=product;
 }else{
  products.unshift(product);
 }
 saveProducts();
 renderAdminProducts();
 resetProductForm();
});
document.getElementById("product-cancel")?.addEventListener("click",resetProductForm);
adminProductList?.addEventListener("click",e=>{
 const editButton=e.target.closest("[data-edit]");
 const deleteButton=e.target.closest("[data-delete]");
 if(editButton){
  const product=products.find(p=>p.id===Number(editButton.dataset.edit));
  if(!product)return;
  document.getElementById("product-id").value=product.id;
  document.getElementById("product-name").value=product.name;
  document.getElementById("product-category").value=product.category;
  document.getElementById("product-description").value=product.desc;
  document.getElementById("product-image").value=product.img;
  document.getElementById("product-stock").value=product.stock;
  document.getElementById("product-display").checked=product.isDisplay;
  document.getElementById("product-form-title").textContent="Edit Produk";
  document.getElementById("product-submit").textContent="Perbarui Produk";
  document.getElementById("product-cancel").classList.remove("d-none");
  document.getElementById("product-name").focus();
 }
 if(deleteButton){
  const id=Number(deleteButton.dataset.delete);
  const product=products.find(p=>p.id===id);
  if(product&&confirm(`Hapus produk "${product.name}"?`)){
   products=products.filter(p=>p.id!==id);
   saveProducts();
   renderAdminProducts();
   resetProductForm();
  }
 }
});
const footer=document.getElementById("contact-footer");
if(footer)footer.innerHTML=`<footer><div class="contact-footer"><div class="container"><div class="row g-4 align-items-stretch"><div class="col-lg-4"><h4>Informasi Kampus</h4><p class="text-muted">Universitas Bina Sarana Informatika</p><div class="contact-line"><i class="bi bi-geo-alt-fill"></i><div><b>Alamat</b><br>Jl. Kramat Raya No. 98, RT.2/RW.9, Kwitang, Kec. Senen, Jakarta Pusat, DKI Jakarta 10450</div></div><div class="contact-line"><i class="bi bi-telephone-fill"></i><div><b>Telepon</b><br><a href="tel:+622121231170">021-21231170</a></div></div><div class="contact-line"><i class="bi bi-envelope-fill"></i><div><b>Email</b><br><a href="mailto:kampus_ubsib2@bsi.ac.id">kampus_ubsib2@bsi.ac.id</a></div></div><div class="contact-line"><i class="bi bi-building"></i><div><b>Kode Kampus</b><br>B2</div></div></div><div class="col-lg-4"><form id="contact-form" class="contact-form h-100"><h5 class="mb-3">Kirim Pesan</h5><input class="form-control" placeholder="Nama" required><input type="email" class="form-control" placeholder="Email" required><textarea class="form-control" rows="3" placeholder="Catatan" required></textarea><button class="btn btn-gold w-100 mt-2">Kirim</button><div class="form-feedback small mt-2"></div></form></div><div class="col-lg-4"><a class="map-panel" href="https://www.google.com/maps/search/?api=1&query=-6.183053661094329%2C106.84291313550268" target="_blank" rel="noopener noreferrer"><div><i class="bi bi-geo-alt-fill"></i><h6>UBSI Kramat 98</h6><small>Jl. Kramat Raya No. 98<br>Kwitang, Senen, Jakarta Pusat<br>Buka di Google Maps</small></div></a></div></div></div></div><div class="copyright">2026 BY BAKES </div></footer>`;
const search=document.getElementById("menu-search");
function filterProducts(){if(!search)return;const q=search.value.toLowerCase();let shown=0;document.querySelectorAll("#all-products .product-item").forEach(el=>{const match=(el.dataset.search||el.textContent).toLowerCase().includes(q);el.classList.toggle("d-none",!match);if(match)shown++});document.getElementById("no-products")?.classList.toggle("d-none",shown>0)}
search?.addEventListener("input",filterProducts);document.getElementById("search-btn")?.addEventListener("click",filterProducts);
document.addEventListener("submit",e=>{if(e.target.id==="contact-form"){e.preventDefault();e.target.querySelector(".form-feedback").textContent="Terima kasih! Pesan Anda berhasil disiapkan (demo).";e.target.reset()}});
document.addEventListener("click",e=>{const link=e.target.closest(".read-more");if(link){e.preventDefault();alert(link.dataset.title+"\n\nArtikel contoh BAKE5. Konten dapat Anda kembangkan sendiri.");}});
document.getElementById("toggle-password")?.addEventListener("click",()=>{const p=document.getElementById("password");p.type=p.type==="password"?"text":"password";});
window.addEventListener("pageshow",()=>{if(document.getElementById("login-form"))sessionStorage.removeItem("bake5AdminAuthenticated");});
document.querySelectorAll("[data-logout]").forEach(link=>link.addEventListener("click",e=>{e.preventDefault();sessionStorage.removeItem("bake5AdminAuthenticated");location.replace("login.html");}));
document.getElementById("login-form")?.addEventListener("submit",e=>{e.preventDefault();const u=document.getElementById("username").value.trim(),p=document.getElementById("password").value,msg=document.getElementById("login-message");if(u==="admin"&&p==="admin123"){sessionStorage.setItem("bake5AdminAuthenticated","true");msg.className="small mt-3 text-success";msg.textContent="Login berhasil. Membuka dashboard...";setTimeout(()=>location.href="admin.html",500)}else{msg.className="small mt-3 text-danger";msg.textContent="Username atau password salah. Coba admin / bake5."}});
const orderSearch=document.querySelector(".order-search");
orderSearch?.addEventListener("input",()=>{
 const query=orderSearch.value.trim().toLowerCase();
 document.querySelectorAll("#orders-table-body tr").forEach(row=>{
  row.classList.toggle("d-none",!row.dataset.orderSearch.includes(query));
 });
});
const salesData=[4200,4700,5100,4900,5500,6200];
const targetData=[4000,4200,4500,4800,5000,5200];
const demoOrderCount=7;
const productSales=[{name:"Brownies Cake",quantity:3}];
const totalSales=salesData.reduce((total,value)=>total+value,0);
const totalTarget=targetData.reduce((total,value)=>total+value,0);
const averageSales=totalSales/salesData.length;
const achievement=Math.round(totalSales/totalTarget*100);
const bestProduct=productSales.reduce((best,product)=>product.quantity>best.quantity?product:best,productSales[0]);
const formatRupiah=value=>new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(value*1000);

const reportTotalSales=document.getElementById("report-total-sales");
if(reportTotalSales)reportTotalSales.textContent=formatRupiah(totalSales);
const reportAverageSales=document.getElementById("report-average-sales");
if(reportAverageSales)reportAverageSales.textContent=formatRupiah(averageSales);
const reportTargetAchievement=document.getElementById("report-target-achievement");
if(reportTargetAchievement)reportTargetAchievement.textContent=achievement+"%";
const reportTargetStatus=document.getElementById("report-target-status");
if(reportTargetStatus){
 reportTargetStatus.textContent=achievement>=100?"Melampaui target":"Belum mencapai target";
 reportTargetStatus.className=achievement>=100?"text-success":"text-warning";
}
const reportTotalOrders=document.getElementById("report-total-orders");
if(reportTotalOrders)reportTotalOrders.textContent=demoOrderCount;
const reportBestProduct=document.getElementById("report-best-product");
if(reportBestProduct)reportBestProduct.textContent=bestProduct.name;
const reportBestProductSales=document.getElementById("report-best-product-sales");
if(reportBestProductSales)reportBestProductSales.textContent=`Terjual ${bestProduct.quantity} porsi hari ini`;

if(document.getElementById("sales-chart")&&window.Chart){
 new Chart(document.getElementById("sales-chart"),{
  type:"bar",
  data:{labels:["Jan","Feb","Mar","Apr","Mei","Jun"],datasets:[
   {label:"Penjualan",data:salesData,backgroundColor:"#d9a441",borderRadius:7,borderSkipped:false,maxBarThickness:34},
   {label:"Target",data:targetData,backgroundColor:"#d8cbb1",borderRadius:7,borderSkipped:false,maxBarThickness:34}
  ]},
  options:{responsive:true,maintainAspectRatio:true,plugins:{legend:{position:"top",align:"end",labels:{usePointStyle:true,pointStyle:"circle",boxWidth:7,padding:18,font:{family:"DM Sans",size:11}}},tooltip:{backgroundColor:"#302d38",padding:12,cornerRadius:8,titleFont:{family:"DM Sans"},bodyFont:{family:"DM Sans"}}},scales:{x:{grid:{display:false},border:{display:false},ticks:{font:{family:"DM Sans",size:11},color:"#9893a1"}},y:{beginAtZero:true,border:{display:false},grid:{color:"#efedf4"},ticks:{stepSize:2000,font:{family:"DM Sans",size:11},color:"#9893a1",callback:value=>"Rp"+value+"rb"}}}}});
}