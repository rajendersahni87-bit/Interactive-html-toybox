//Callback function ek esa function hota hai jo ek function ke ander pass hota hai
function product(a,b,c){
    return a*b*c;
}
function sks(x,y){
    let a=x(4,7,2);
    console.log(a-y);
}
sks(product,7);