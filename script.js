var a = prompt();
a = Number(a);
var b = 0;
if (a >= 100 && a < 500){
    b = 0.05
}
else if(a >= 500 && a < 1000){
    b = 0.1
}
else if(a >= 1000){
    b = 0.15
}
console.log(a);
console.log(b);
console.log(a - (a * b));


