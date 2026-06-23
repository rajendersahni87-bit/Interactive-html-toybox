// for(let i=1; i<=10; i++){
//     setTimeout(function(){
//         console.log(i);
//     },i*1000);
// }

// for(let i=1; i<=10; i++){
//     setTimeout(function(){
//         console.log(11-i);
//     },i*1000);
// }

for(let i=1; i<=10; i++){
    setTimeout(function(){
        console.log(Math.random());
    },i*1000);
}

setTimeout(function(){
    console.log("Shaily");
},2*1000);
setTimeout(function(){
    console.log("Saurabh");
},4*1000); // 4*1000=4 second
setTimeout(() => {
    console.log("Vanshika");
}, 5*1000);