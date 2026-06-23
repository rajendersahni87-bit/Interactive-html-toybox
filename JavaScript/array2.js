brr=[4,3,4,5,3,2,1,1];
// console.log(brr);
// for(let i=0; i<brr.length; i++){
//    brr[i]*=2; // updates the original array
// }
// console.log(brr);
//
// for(let ele of brr){
//     ele*=2; // does not update the original array
//     console.log(ele);
// }
// console.log(brr);
//
//Forof loop
for(const ele of brr){
    console.log(ele); // does not update the original array
    ele*=2;//will not work as ele is a constant and cannot be updated
}
//ForEach loop
// brr.forEach((ele,i,brr) => {
//     console.log(ele,i,brr); 
//     ele*=2; // does not update the original array
// });
// console.log(brr);