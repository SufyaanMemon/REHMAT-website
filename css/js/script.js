(() => {
 const products = window.REHMAT_PRODUCTS || [];
 let cart = JSON.parse(localStorage.getItem('rehmatCart') || '[]');
 const money = n => 'Rs. ' + Number(n).toLocaleString('en-PK');
 const save = () => { localStorage.setItem('rehmatCart', JSON.stringify(cart)); render(); };
 const count = document.getElementById('cart-count');
 const items = document.getElementById('cart-items');
 const total = document.getElementById('cart-total');
 function render(){
  if(count) count.textContent = cart.reduce((s,x)=>s+x.qty,0);
  if(items){
   items.innerHTML = cart.length ? cart.map(x=>`<div class="cart-row"><div><strong>${x.name}</strong><small>${money(x.price)} × ${x.qty}</small></div><div><strong>${money(x.price*x.qty)}</strong><br><button data-remove="${x.id}">REMOVE</button></div></div>`).join('') : '<p class="empty-cart">Your bag is waiting for something special.</p>';
   const sum=cart.reduce((s,x)=>s+x.price*x.qty,0); if(total) total.textContent=money(sum);
  }
  const checkoutItems=document.getElementById('checkout-items'), checkoutTotal=document.getElementById('checkout-total'), hidden=document.getElementById('checkout-cart');
  if(checkoutItems) checkoutItems.innerHTML=cart.length?cart.map(x=>`<p>${x.name} × ${x.qty} <strong>${money(x.price*x.qty)}</strong></p>`).join(''):'<p>Your bag is empty.</p>';
  if(checkoutTotal) checkoutTotal.textContent=money(cart.reduce((s,x)=>s+x.price*x.qty,0));
  if(hidden) hidden.value=JSON.stringify(cart);
 }
 document.querySelectorAll('.quick-add').forEach(b=>b.addEventListener('click',()=>{const p=products.find(x=>x.id===Number(b.dataset.id));if(!p)return;const found=cart.find(x=>x.id===p.id);found?found.qty++:cart.push({...p,qty:1});save();document.getElementById('cart-overlay')?.classList.add('open');}));
 document.getElementById('open-cart')?.addEventListener('click',()=>document.getElementById('cart-overlay').classList.add('open'));
 document.getElementById('close-cart')?.addEventListener('click',()=>document.getElementById('cart-overlay').classList.remove('open'));
 document.getElementById('cart-overlay')?.addEventListener('click',e=>{if(e.target.id==='cart-overlay')e.currentTarget.classList.remove('open')});
 items?.addEventListener('click',e=>{const id=Number(e.target.dataset.remove);if(id){cart=cart.filter(x=>x.id!==id);save()}});
 document.querySelector('.menu-toggle')?.addEventListener('click',()=>document.querySelector('.nav')?.classList.toggle('open'));
 const form=document.getElementById('checkout-form'); form?.addEventListener('submit',e=>{if(!cart.length){e.preventDefault();alert('Your bag is empty. Please add a fragrance first.');return;}document.getElementById('checkout-cart').value=JSON.stringify(cart)});
 render();
})();
