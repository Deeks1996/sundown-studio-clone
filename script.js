
const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});

function page3Animation(){
  var elemC = document.querySelector("#elem-container")
var fixedImage = document.querySelector("#fixed-image")


elemC.addEventListener("mouseenter",function(){
  fixedImage.style.display = "block"
})

elemC.addEventListener("mouseleave",function(){
  fixedImage.style.display = "none"
})

var elem1 = document.querySelector("#elem1")

var elems = document.querySelectorAll(".elem")
elems.forEach(function(e){
  e.addEventListener("mouseenter",function(){
  var image = e.getAttribute("data-image")
  fixedImage.style.backgroundImage = `url(${image})`
})
})
}
page3Animation()

//swiper animation
function swiperAnimation(){
  var swiper = new Swiper(".mySwiper", {
  slidesPerView: "auto",
  centeredSlides: true,
  spaceBetween: 100,
  pagination: {
  el: ".swiper-pagination",
  clickable: true,
},
});
}
swiperAnimation()

//swiper cursor animation
var swiper = document.querySelector("#page5 .swiper")
var gola = document.querySelector(".swiper-gola")

swiper.addEventListener("mouseenter",function(){
  gola.style.display = "block"
})

swiper.addEventListener("mouseleave",function(){
  gola.style.display = "none"
})

document.addEventListener("mousemove",function(dets){
   gsap.from(gola,{
    x:dets.x,
    y:dets.y,
    duration:1,
    ease:"back.out"
   })
})


//mobile menu navigation
function menuAnimation(){
  var menu = document.querySelector("nav h3")
var fullscr = document.querySelector("#full-scr")
var navImg = document.querySelector("nav img")
var flag = 0

menu.addEventListener("click",function(){
  if(flag == 0){
    fullscr.style.top = 0;
    navImg.style.opacity = 0;
    flag = 1;
  }
  else
  {
    fullscr.style.top = "-100%";
    navImg.style.opacity = 1;
    flag = 0;
  }
})
}
menuAnimation()

//loaderAnimation
function loaderAnimation(){
  var loader = document.querySelector("#loader")
  setTimeout(function(){
  loader.style.top = "-100%"
},4200)
}
loaderAnimation()