let main=document.getElementById("main");
let s="";
arr=["https://i.pinimg.com/736x/b8/60/39/b86039b19eae0de1cd6fff6af7951305.jpg","https://i.pinimg.com/1200x/dc/2f/d7/dc2fd76cae818c085a99ea0e2f014bbb.jpg","https://i.pinimg.com/1200x/fd/c3/b3/fdc3b3780eef10c39fbc32f8c60a5bee.jpg","https://i.pinimg.com/1200x/4f/c1/ad/4fc1ade0acfde57e3fda40c29d316181.jpg","https://i.pinimg.com/736x/f5/8c/9e/f58c9e7e919be4120302e65a39eb9a56.jpg","https://i.pinimg.com/736x/3e/36/fd/3e36fd3426b24a4588a78604a17f4042.jpg"];
for(let i=0; i<60; i++){
    let r=Math.floor(Math.random()*arr.length)
    s+=`<div class="card"><img src=${arr[r]}></div>`;
}
main.innerHTML=s;
