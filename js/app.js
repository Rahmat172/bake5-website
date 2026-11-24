const defaultProducts = [
 {id:1,name:"Brownies Cake",category:"Cake Cokelat",stock:12,isDisplay:true,desc:"Brownies cokelat lembut dengan rasa manis yang kaya dan tekstur fudgy yang menggugah selera.",img:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=85"},
 {id:2,name:"Kue Bolu Coklat",category:"Bolu",stock:8,isDisplay:true,desc:"Bolu cokelat lembut dengan aroma cokelat yang kuat, cocok dinikmati saat berkumpul bersama keluarga.",img:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=85"},
 {id:3,name:"Bolu Pandan Coklat Keju",category:"Bolu Rasa",stock:6,isDisplay:true,desc:"Perpaduan harum pandan, cokelat, dan keju yang lembut dengan sensasi rasa manis gurih.",img:"https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=85"},
 {id:4,name:"Kue Strawberry",category:"Cake Buah",stock:10,isDisplay:true,desc:"Kue lembut berlapis krim manis dengan topping strawberry segar untuk tampilan yang cantik.",img:"https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=85"},
 {id:5,name:"Kue Blueberry",category:"Cake Buah",stock:5,isDisplay:false,desc:"Kue lembut dengan saus blueberry yang segar dan topping buah berwarna alami.",img:"https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=85"},
 {id:6,name:"Kue Vanilla",category:"Cake Classic",stock:9,isDisplay:true,desc:"Kue vanilla lembut dengan rasa klasik yang ringan, manis, dan cocok untuk berbagai acara.",img:"https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=85"}
];
let products;
try {
 const saved=JSON.parse(localStorage.getItem("bake5Products"));
 products=Array.isArray(saved)?saved:defaultProducts;
} catch(e) {
 products=defaultProducts;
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
if(footer)footer.innerHTML=`<footer><div class="contact-footer"><div class="container"><div class="row g-4 align-items-stretch"><div class="col-lg-4"><h4>Contact US</h4><p class="text-muted">Kami siap melayani Anda</p><div class="contact-line"><i class="bi bi-geo-alt-fill"></i><div><b>Alamat</b><br>Jl. Raya Utama No. 123, Jakarta</div></div><div class="contact-line"><i class="bi bi-telephone-fill"></i><div><b>Telepon</b><br>+62 812-3456-7890</div></div><div class="contact-line"><i class="bi bi-envelope-fill"></i><div><b>Email</b><br>info@bakes.com</div></div><div class="contact-line"><i class="bi bi-clock"></i><div><b>Jam Operasional</b><br>08:00 - 22:00 WIB</div></div></div><div class="col-lg-4"><form id="contact-form" class="contact-form h-100"><h5 class="mb-3">Kirim Pesan</h5><input class="form-control" placeholder="Nama" required><input type="email" class="form-control" placeholder="Email" required><textarea class="form-control" rows="3" placeholder="Catatan" required></textarea><button class="btn btn-gold w-100 mt-2">Kirim</button><div class="form-feedback small mt-2"></div></form></div><div class="col-lg-4"><div class="map-panel"><div><i class="bi bi-geo-alt-fill"></i><h6>Lokasi BAKE5</h6><small>Jakarta, Indonesia<br>(peta contoh)</small></div></div></div></div></div></div><div class="copyright">2026 BY BAKES </div></footer>`;
const search=document.getElementById("menu-search");
function filterProducts(){if(!search)return;const q=search.value.toLowerCase();let shown=0;document.querySelectorAll("#all-products .product-item").forEach(el=>{const match=(el.dataset.search||el.textContent).toLowerCase().includes(q);el.classList.toggle("d-none",!match);if(match)shown++});document.getElementById("no-products")?.classList.toggle("d-none",shown>0)}
search?.addEventListener("input",filterProducts);document.getElementById("search-btn")?.addEventListener("click",filterProducts);
document.addEventListener("submit",e=>{if(e.target.id==="contact-form"){e.preventDefault();e.target.querySelector(".form-feedback").textContent="Terima kasih! Pesan Anda berhasil disiapkan (demo).";e.target.reset()}});
document.addEventListener("click",e=>{const link=e.target.closest(".read-more");if(link){e.preventDefault();alert(link.dataset.title+"\n\nArtikel contoh BAKE5. Konten dapat Anda kembangkan sendiri.");}});
document.getElementById("toggle-password")?.addEventListener("click",()=>{const p=document.getElementById("password");p.type=p.type==="password"?"text":"password";});
document.getElementById("login-form")?.addEventListener("submit",e=>{e.preventDefault();const u=document.getElementById("username").value.trim(),p=document.getElementById("password").value,msg=document.getElementById("login-message");if(u==="admin"&&p==="admin123"){msg.className="small mt-3 text-success";msg.textContent="Login berhasil. Membuka dashboard...";setTimeout(()=>location.href="admin.html",500)}else{msg.className="small mt-3 text-danger";msg.textContent="Username atau password salah. Coba admin / bake5."}});
if(document.getElementById("sales-chart")&&window.Chart){new Chart(document.getElementById("sales-chart"),{type:"bar",data:{labels:["Jan","Feb","Mar","Apr","Mei","Jun"],datasets:[{label:"Penjualan",data:[4200,4700,5100,4900,5500,6200],backgroundColor:"#4385f5",borderRadius:4},{label:"Target",data:[4000,4200,4500,4800,5000,5200],backgroundColor:"#10b981",borderRadius:4}]},options:{responsive:true,plugins:{legend:{position:"bottom"}},scales:{y:{beginAtZero:true}}}})}