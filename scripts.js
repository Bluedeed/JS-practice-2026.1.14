const name = "Alice"; 
if (true) {
  let name = "Bob"; 
  console.log(name); 
}
console.log(name); 

const add = (a, b) => a + b;

let greeting = `Ciallo, ${name}! Welcome to the course.`;

const person = {name1: "Alice", age: 25, city: "Sydney"};
// 1. 从对象中提取
const { name1, age } = person;
// 2. 函数参数解构
function greetPerson({ name1, age }) {
  console.log(`Hello ${name1}, you are ${age} years old.`);
}
greetPerson(person);

// 如果 height 没有传值，它将默认等于 width（正方形）
function calculateArea(width, height = width) {
  return width * height;
}

// Rest 运算符 (...)：将零散参数收集成数组
function sum(...numbers) {
  return numbers.reduce((acc, curr) => acc + curr, 0);
}

// Spread 运算符 (...)：将数组展开
let arr1 = [1, 2];
let arr2 = [3, 4];
let mergedArr = [...arr1, ...arr2]; // [1, 2, 3, 4]