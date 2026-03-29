var element = document.querySelector("#nav")
var endArrow = document.querySelector("#arrow")

window.addEventListener("scroll",function(){
    if(window.scrollY >= 510){
        element.classList.remove("bg")
        element.classList.add("hight")

    }else{
        element.classList.remove("hight")
        element.classList.add("bg")
    }
})



window.addEventListener("scroll", function () {
  if (window.scrollY >= 100) {
    endArrow.classList.add("show");
  } else {
    endArrow.classList.remove("show");
  }
})
