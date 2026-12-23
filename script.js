const products = [
  {id:1,name:"Wireless Bluetooth Headphones",category:"Electronics",price:1450,tag:"BESTSELLER",symbol:"♫",image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700"},
  {id:2,name:"Minimal Everyday Backpack",category:"Fashion",price:1850,tag:"POPULAR",symbol:"▱",image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700"},
  {id:3,name:"Ceramic Table Lamp",category:"Home",price:1250,tag:"NEW",symbol:"◉",image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700"},
  {id:4,name:"Classic Wrist Watch",category:"Accessories",price:2200,tag:"",symbol:"◷",image:"https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=700"},
  {id:5,name:"Portable Bluetooth Speaker",category:"Electronics",price:990,tag:"VALUE PICK",symbol:"♫",image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=700"},
  {id:6,name:"Cotton Casual T-Shirt",category:"Fashion",price:650,tag:"",symbol:"T",image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700"},
  {id:7,name:"Modern Desk Organizer",category:"Home",price:480,tag:"",symbol:"▤",image:"https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=700"},
  {id:8,name:"Everyday Sunglasses",category:"Accessories",price:790,tag:"NEW",symbol:"◉",image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700"}
];
let cart = JSON.parse(localStorage.getItem("anpaCart") || "[]");
let activeCategory = "All", searchTerm = "";
const $ = s => document.querySelector(s);
const money = n => "৳" + n.toLocaleString("en-BD");
function renderProducts(){
  let list = products.filter(p => (activeCategory==="All" || p.category===activeCategory) && p.name.toLowerCase().includes(searchTerm));
  const sort=$("#sortFilter").value;
  if(sort==="low") list.sort((a,b)=>a.price-b.price);
  if(sort==="high") list.sort((a,b)=>b.price-a.price);
  $("#productGrid").innerHTML = list.length ? list.map(p=>`<article class="product-card"><div class="product-image">${p.tag?`<span class="tag">${p.tag}</span>`:""}<img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.style.display='none';this.parentElement.insertAdjacentHTML('beforeend','<span class=&quot;product-placeholder&quot;>${p.symbol}</span>') }"></div><div class="product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" onclick="addToCart(${p.id})" aria-label="Add ${p.name} to bag">+</button></div></div></article>`).join("") : `<div class="empty-state">No products found. Try another search.</div>`;
}
function saveCart(){localStorage.setItem("anpaCart",JSON.stringify(cart));renderCart()}
function addToCart(id){let item=cart.find(x=>x.id===id);item?item.qty++:cart.push({id,qty:1});saveCart();toast("Added to your bag")}
function changeQty(id,delta){let item=cart.find(x=>x.id===id);if(!item)return;item.qty+=delta;if(item.qty<1)cart=cart.filter(x=>x.id!==id);saveCart()}
function renderCart(){
 const count=cart.reduce((s,x)=>s+x.qty,0), total=cart.reduce((s,x)=>s+x.qty*products.find(p=>p.id===x.id).price,0);
 $("#cartCount").textContent=count;$("#drawerCount").textContent=`(${count})`;$("#subtotal").textContent=money(total);
 $("#cartItems").innerHTML=cart.length?cart.map(x=>{let p=products.find(z=>z.id===x.id);return `<div class="cart-row"><div class="cart-thumb">${p.symbol}</div><div><strong>${p.name}</strong><small>${money(p.price)} each</small><div class="qty"><button onclick="changeQty(${p.id},-1)">−</button><span>${x.qty}</span><button onclick="changeQty(${p.id},1)">+</button></div></div><span class="cart-price">${money(p.price*x.qty)}</span></div>`}).join(""):`<div class="cart-empty">Your bag is empty.<br>Find something you love.</div>`;
}
function openCart(){$("#cartDrawer").classList.add("open");$("#overlay").classList.add("show")}
function closeCart(){$("#cartDrawer").classList.remove("open");$("#overlay").classList.remove("show")}
function toast(msg){$("#toast").textContent=msg;$("#toast").classList.add("show");setTimeout(()=>$("#toast").classList.remove("show"),2200)}
$("#cartOpen").addEventListener("click",openCart);$("#cartClose").addEventListener("click",closeCart);$("#overlay").addEventListener("click",closeCart);
$("#searchForm").addEventListener("submit",e=>{e.preventDefault();searchTerm=$("#searchInput").value.trim().toLowerCase();activeCategory="All";$("#categoryFilter").value="All";renderProducts();$("#shop").scrollIntoView({behavior:"smooth"})});
$("#searchInput").addEventListener("input",e=>{searchTerm=e.target.value.trim().toLowerCase();renderProducts()});
$("#categoryFilter").addEventListener("change",e=>{activeCategory=e.target.value;renderProducts()});$("#sortFilter").addEventListener("change",renderProducts);
document.querySelectorAll(".category").forEach(btn=>btn.addEventListener("click",()=>{activeCategory=btn.dataset.category;$("#categoryFilter").value=activeCategory;renderProducts();$("#shop").scrollIntoView({behavior:"smooth"})}));
$("#checkoutBtn").addEventListener("click",()=>{if(!cart.length){toast("Your bag is empty");return}closeCart();$("#checkoutDialog").showModal()});
$("#checkoutForm").addEventListener("submit",e=>{e.preventDefault();const data=new FormData(e.target);const orderId="ANPA-"+Math.floor(100000+Math.random()*900000);$("#checkoutDialog").close();cart=[];saveCart();e.target.reset();toast(`Demo order ${orderId} placed!`);});
$("#newsletterForm").addEventListener("submit",e=>{e.preventDefault();e.target.reset();toast("Thanks for subscribing!")});
$("#accountBtn").addEventListener("click",()=>toast("Account login can be connected later."));
renderProducts();renderCart();
