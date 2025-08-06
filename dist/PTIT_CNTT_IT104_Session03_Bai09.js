"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// ====== Các hàm tính toán cơ bản ======
function add(a, b) {
    return a + b;
}
function subtract(a, b) {
    return a - b;
}
function multiply(a, b) {
    return a * b;
}
function divide(a, b) {
    return b === 0 ? "Không thể chia cho 0" : a / b;
}
// ====== Hàm nâng cao ======
function power(base, exponent) {
    return Math.pow(base, exponent);
}
function sqrt(base, root) {
    return root === 0 ? "Căn bậc 0 không hợp lệ" : Math.pow(base, 1 / root);
}
function factorial(n) {
    if (n < 0)
        return "Không tính giai thừa số âm";
    if (n === 0 || n === 1)
        return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}
// ====== Tạo giao diện (UI) ======
const title = document.createElement("h1");
title.innerText = "Máy tính TypeScript - Bài 8";
document.body.appendChild(title);
const input1 = document.createElement("input");
input1.placeholder = "Nhập số 1";
document.body.appendChild(input1);
const input2 = document.createElement("input");
input2.placeholder = "Nhập số 2";
document.body.appendChild(input2);
const buttonContainer = document.createElement("div");
document.body.appendChild(buttonContainer);
const buttons = ["+", "-", "*", "/", "^", "√", "!"];
buttons.forEach(op => {
    const btn = document.createElement("button");
    btn.innerText = op;
    btn.onclick = () => onCalculate(op);
    buttonContainer.appendChild(btn);
});
const resultDisplay = document.createElement("h3");
resultDisplay.innerText = "Kết quả: ";
document.body.appendChild(resultDisplay);
// ====== Xử lý tính toán ======
function onCalculate(op) {
    const num1 = Number(input1.value);
    const num2 = Number(input2.value);
    let result;
    if (op === "!") {
        result = isNaN(num1) ? "Dữ liệu không hợp lệ" : factorial(num1);
    }
    else {
        if (isNaN(num1) || isNaN(num2)) {
            result = "Dữ liệu không hợp lệ";
        }
        else {
            switch (op) {
                case "+":
                    result = add(num1, num2);
                    break;
                case "-":
                    result = subtract(num1, num2);
                    break;
                case "*":
                    result = multiply(num1, num2);
                    break;
                case "/":
                    result = divide(num1, num2);
                    break;
                case "^":
                    result = power(num1, num2);
                    break;
                case "√":
                    result = sqrt(num1, num2);
                    break;
                default: result = "Toán tử không hợp lệ";
            }
        }
    }
    resultDisplay.innerText = "Kết quả: " + result;
}
