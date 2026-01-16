function calculate(a, b, operator) {
  if (operator === "+") {
    return a + b;
  } else if (operator === "-") {
    return a - b;
  } else if (operator === "*") {
    return a * b;
  } else if (operator === "/") {
    return b !== 0 ? a / b : "0 ga bo'lib bo'lmaydi";
  } else if (operator === "%") {
    return a % b;
  } else {
    return "Noto'g'ri amal";
  }
}

console.log(calculate(2, 3, "*"));
console.log(calculate(2, 5, "+"));
console.log(calculate(5, 5, "/"));
console.log(calculate(10, 3, "%"));
