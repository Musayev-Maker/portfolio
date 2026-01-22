// Scroll animatsiya
const observer = new IntersectionObserver(items=>{
  items.forEach(item=>{
    if(item.isIntersecting){
      item.target.classList.add("show");
    }
  });
});

document.querySelectorAll(".fade")
  .forEach(el => observer.observe(el));

// Contact button
function contact(){
  window.open("https://t.me/MUSAYEV_FRONTEND","_blank");
}
