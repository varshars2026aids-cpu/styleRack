const products=[
{id:1,name:'Classic White Shirt',category:'Men',price:799,image:'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600'},
{id:2,name:'Casual Denim Jacket',category:'Men',price:1499,image:'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600'},
{id:3,name:'Floral Summer Dress',category:'Women',price:1299,image:'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600'},
{id:4,name:'Elegant Fashion Outfit',category:'Women',price:1799,image:'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600'},
{id:5,name:'Kids Casual Wear',category:'Kids',price:599,image:'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600'},
{id:6,name:'Kids Summer Outfit',category:'Kids',price:699,image:'https://images.unsplash.com/photo-1503919005314-30d93d07d823?w=600'},
{id:7,name:"Stylish Women's Top",category:'Women',price:899,image:'https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=600'},
{id:8,name:"Men's Casual Outfit",category:'Men',price:1199,image:'https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=600'}
];
let cart=[];
function displayProducts(category='All'){
 const list=document.getElementById('product-list');
 const filtered=category==='All'?products:products.filter(p=>p.category===category);
 list.innerHTML='';
 filtered.forEach(product=>{
  const card=document.createElement('article');card.className='product-card';
  card.innerHTML=`<figure><img src="${product.image}" alt="${product.name}" loading="lazy"><figcaption>${product.name}</figcaption></figure><p class="category-name">${product.category}</p><p class="price">₹${product.price.toLocaleString('en-IN')}</p><button class="add-btn" data-id="${product.id}">Add to Cart +</button>`;
  list.appendChild(card);
 });
}
document.querySelectorAll('.filter-btn').forEach(button=>button.addEventListener('click',function(){
 document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));this.classList.add('active');displayProducts(this.dataset.category);
}));
document.getElementById('product-list').addEventListener('click',event=>{
 if(!event.target.classList.contains('add-btn'))return;
 const id=Number(event.target.dataset.id);const existing=cart.find(item=>item.id===id);
 if(existing)existing.quantity++;else{const product=products.find(item=>item.id===id);cart.push({...product,quantity:1});}
 updateCart();showToast('Item added to cart!');
});
function updateCart(){
 const container=document.getElementById('cart-items');container.innerHTML='';let total=0,count=0;
 if(cart.length===0)container.innerHTML='<p class="empty-cart">Your cart is empty. Start shopping!</p>';
 cart.forEach(item=>{const itemTotal=item.price*item.quantity;total+=itemTotal;count+=item.quantity;const row=document.createElement('div');row.className='cart-item';row.innerHTML=`<span>${item.name}</span><span>₹${item.price.toLocaleString('en-IN')} × ${item.quantity}</span><strong>₹${itemTotal.toLocaleString('en-IN')}</strong><button class="remove-btn" data-id="${item.id}">Remove</button>`;container.appendChild(row);});
 document.getElementById('total-price').textContent='₹'+total.toLocaleString('en-IN');document.getElementById('cart-count').textContent=count;
}
document.getElementById('cart-items').addEventListener('click',event=>{
 if(!event.target.classList.contains('remove-btn'))return;const id=Number(event.target.dataset.id);const item=cart.find(p=>p.id===id);if(item.quantity>1)item.quantity--;else cart=cart.filter(p=>p.id!==id);updateCart();
});
document.getElementById('clear-cart').addEventListener('click',()=>{cart=[];updateCart();showToast('Cart cleared!');});
let toastTimer;function showToast(message){const toast=document.getElementById('toast');toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2000);}
displayProducts();updateCart();
