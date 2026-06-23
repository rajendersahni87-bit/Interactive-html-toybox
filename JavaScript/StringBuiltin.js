let s="   Shaily   ";
let s1=s.trim();//removes spaces from start and end of string
console.log(s1,s1.length);
console.log(s,s.length);
console.log(s.toUpperCase());//does not update the original string
console.log(s.toLowerCase());
console.log(s.indexOf("S"));//returns index of first occurrence of S
console.log(s.lastIndexOf('a'));//returns index of last occurrence of a
console.log(s.charAt(8));//returns character at index 8
console.log(s);
let s2="Saurabh";
console.log(s2.slice(0));//returns the whole string
console.log(s2.slice(3));//returns substring from index 3 to end
console.log(s2.slice(2,5));//returns substring from index 2 to 4
console.log(s2.slice(-3));//returns last 3 characters of the string
console.log(s2.slice(-5,-2));//returns substring from index -5 to -3
let s3="Saurabh loves Shaily so much";
let s4="Shaily,Vanshika,Shreya,Saurabh";
let arr=s4.split(",");//splits the string into an array of substrings based on the separator ","
let arr1=s3.split(" ");//splits the string into an array of substrings based on the separator " "
console.log(arr);
console.log(arr1);
