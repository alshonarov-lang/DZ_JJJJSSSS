var a = prompt();
a = Number(a);

var b = 0;
if (a >= 100 && a < 500) {
    b = 0.05;
} else if (a >= 500 && a < 1000) {
    b = 0.1;
} else if (a >= 1000) {
    b = 0.15;
}
var final = a - a * b;
console.log("Сумма покупки: " + a);
console.log("Скидка: " + b * 100 + "%");
console.log("Итоговая сумма: " + final);
