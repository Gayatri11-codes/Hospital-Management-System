let news = document.querySelectorAll("spCard");
let count = 0;

news.forEach(function(slides, index){
     slides.style.left=`${index * 100}%`
})