document.addEventListener('DOMContentLoaded',()=>{
 const menu=document.getElementById('menu'); const nav=document.getElementById('nav');
 if(menu&&nav) menu.addEventListener('click',()=>nav.classList.toggle('open'));
 const checkout=document.getElementById('checkout');
 if(checkout) checkout.addEventListener('click',()=>alert('Checkout is not connected yet. No payment has been taken.'));
});
