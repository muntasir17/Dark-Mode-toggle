let scrollRevealOption = {
    distance: "15px",
    duration: 400,
};
ScrollReveal().reveal("body", {
    ...scrollRevealOption,
    origin: "top",
});
ScrollReveal().reveal("body", {
     ...scrollRevealOption,
     delay: 400,
});
let body = document.querySelector("body");
let moon = document.querySelector(".fa-moon");
let idx = 0;
moon.addEventListener("click",()=>{
if(idx === 0){
  idx = 1;
  body.classList.add("bg-gray-900");
}else{
    idx = 0;
  body.classList.remove("bg-gray-900");
}
});


