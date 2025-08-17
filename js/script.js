var imgs = document.querySelectorAll(".item img");
var lightBoxContauner = document.querySelector(".lightboxContainer");
var close= document.querySelector("#close");
var lightBox = document.querySelector(".lightbox");
var next = document.querySelector("#next");
var prev = document.querySelector("#prev");

var currentIndex;

for(var i=0 ; i<imgs.length; i++){
    imgs[i].addEventListener("click",function (e){
        lightBoxContauner.classList.replace("d-none","d-flex");
        var mysrc = e.target.getAttribute("src");
        lightBox.style.backgroundImage= `url(${mysrc})`;
        currentIndex = Array.from(imgs).indexOf(e.target);
    });
}
function slide(step){
    currentIndex += step;
    if(currentIndex== imgs.length){
        currentIndex=0;
    }
    if(currentIndex < 0){
        currentIndex= imgs.length-1;
    }
    var mySrc = imgs[currentIndex].getAttribute("src");
    lightBox.style.backgroundImage = `url(${mySrc})`;
}
next.addEventListener("click",function(){
    slide(1);
});
prev.addEventListener("click",function(){
    slide(-1);
})

close.addEventListener("click",function()
{
    lightBoxContauner.classList.replace("d-flex","d-none");
})