// let x = document.querySelector("h2");
// x.style.color = "blue";
// setTimeout(function(){
//     x.style.fontFamily="Gill Sans";
// },3000);

// let y=document.querySelector("h1");
// y.style.backgroundColor="pink";
// setTimeout(function(){
//     y.innerHTML="Vanshika";
// },2000);
let x = document.getElementById("ele1");//Goku
let y = document.getElementById("ele2");//Vegeta
let z = document.getElementById("ele3");//Gohan
x.addEventListener("click",function(){
    x.style.color="Orange";
    x.style.backgroundColor="Yellow";
})
x.addEventListener("mouseleave",function(){
    x.style.color="black";
    x.style.backgroundColor="white";
})
y.addEventListener("mouseenter",function(){
    y.style.color="Blue";
    y.style.backgroundColor="Red";
})
y.addEventListener("mouseleave",function(){
    y.style.color="Black";
    y.style.backgroundColor="white";
})
y.addEventListener("click",function(){
    z.style.color="Yellow";
    z.style.backgroundColor="purple";
})
z.addEventListener("click",function(){
    z.style.color="Green";
    z.style.backgroundColor="Pink";
    x.innerHTML="Videl";
})