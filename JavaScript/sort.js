let arr = [1,3,55,6,-6,-1,32,2];
console.log(arr);
// arr=arr.sort((a,b)=>Math.abs(a)-Math.abs(b))//absolute sort
// console.log(arr);

// arr=arr.sort()// wrong sort
// console.log(arr);

arr=arr.sort((a,b)=>a-b); //actual sort
console.log(arr);

// arr=arr.sort((a,b)=>b-a);
// console.log(arr);