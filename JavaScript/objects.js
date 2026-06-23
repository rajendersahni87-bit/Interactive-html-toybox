let x=["Shaily",95.8,21,true];
let s={
    name:"Shaily",
    age:21,
    percentage:95.8,
    "is Student":true //property name with space should be in quotes
}
console.log(s);
console.log(s.name);
console.log(s["age"]);
console.log(s["is Student"]);
for (const key in s) {
    console.log(key,s[key]);
}