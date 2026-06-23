function oneToN(n){
    for(let i=1; i<=n; i++){
        console.log(i);
    }
    console.log();
}
oneToN(10);
oneToN(6);

function eqn(a,b){
    return (Math.abs(a*a*a)+Math.abs(b*b*b));
}
console.log(eqn(-5,5))