function twice(ele){
    return 2*ele;
}
function square(ele){
    return ele*ele;
}
let arr = [4,32,3,2,21,20];
console.log(arr);
let brr = arr.map(square);
// for(const ele of arr){
//     brr.push(ele*ele);
// }
console.log(brr);
let s=arr.map(function(ele){
    return ele+10;
});
console.log(s);
s=arr.map(ele=> ele-10);
console.log(s);
s=arr.map((ele)=>{
    return ele*2;
})
console.log(s);
// all methods works 