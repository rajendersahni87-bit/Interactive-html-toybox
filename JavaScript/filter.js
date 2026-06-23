let arr = [1,2,4,554,,43,677,8];
console.log(arr);
arr = arr.filter((ele)=>{
    if(ele%2==0) return true;
    else return false;
});
console.log(arr);