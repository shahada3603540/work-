//   tuks no 1
// const fruits = ["Apple", "Banana", "Mango"];
// const fall = [ ...fruits, "Orange"]

//  console.log(fall);
//  console.log(fruits);

//  tuks no 2

// const frontend = ["HTML", "CSS", "JavaScript"];
// const backend = ["Node.js", "Express.js", "MongoDB"];

// const fullStack = ["React", ...frontend, ...backend, "TypeScript"];

// console.log(fullStack);
// const numbers = [10, 20, 30];

// const newNumbers = [...numbers, 40, 50];

// console.log(newNumbers);
// // [10, 20, 30, 40, 50]

// const student = {
//   name: "Rahim",
//   age: 20
// };

// const newStudent = {
//   ...student,
//   city: "Dhaka"
// };

// console.log(newStudent);
//  Array

// const fruits = ["Apple", "Mango", "Banana"];

// const copyFruits = [...fruits];

// copyFruits.push("Orange");

// console.log(fruits);
// console.log(copyFruits);

// const numbers = [10, 20, 30];

// const newNumbers = [...numbers, 40, 50];

// console.log(newNumbers);
// console.log(numbers);

// const student = {
//   name: "Rahim",
//   age: 20
// };

// const newStudent = {
//   ...student,
//   city: "Dhaka"
// };

// console.log(newStudent);
// const fruits = ["Apple", "Mango", "Banana"];

// const copyFruits = [...fruits];

// copyFruits.push("Orange");

// console.log(fruits);
// console.log(copyFruits);

// const user = {
//   name: "Karim",
//   age: 22
// };

// const copyUser = { ...user };

// copyUser.name = "Rahim";

// console.log(user);
// console.log(copyUser);

// const boys = ["Rahim", "Karim"];
// const girls = ["Nila", "Mim"];

// const students = [...boys, ...girls];

// console.log(students);
// console.log(girls);

// const info = {
//   name: "Rahim",
//   age: 20
// };

// const address = {
//   city: "Dhaka",
//   country: "Bangladesh"
// };

// const student = {
//   ...info,
//   ...address
// };

// console.log(student);

// const info = {
//   name: "rohim",
//   age:20
// }

// const adders = {
//   citi: "Dhaka" ,
//   dis: "dhaka",
// }

// console.log(adders , info);

// const student = {
//   name: "Rahim",
//   age: 20
// };

// const updatedStudent = {
//   ...student,
//   age: 25
// };

// console.log(updatedStudent);

// const numbers = [10, 220, 30];

// function add(G, b, c) {
//   return G + b + c;
// }

// console.log(add(...numbers));
// // 60

// const num = [10,20,50]

// function add(a,b,c) {
//   return a+b+c;

// }

// console.log(add(...num));

// const   sum = [ 10, 20 , 20]

// function  out ( c, v, b){
//         return c+v+b ;
// }

// console.log(out(...sum));

// const numbers = [10, 20, 30, 40, 50];

// const [first, second, ...rest] = numbers;

// console.log(first);
// console.log(second);
// console.log(rest);



// const num = [10,30,50,80,90,70]
//   const [first, second, ...rest ]= num;
//   console.log(first);
//   console.log(second);
//   console.log(num);
  

// function showStudents(first, second, ...others) {
//   console.log(first);
//   console.log(second);
//   console.log(others);
// }

// showStudents("Rahim", "Karim", "Sakib", "Nila");


// const numbers = [10, 20, 30, 40];

// const [first, , third] = numbers;

// console.log(first); // 10
// console.log(third); // 30


// const numbers = [10, 20, 30, 40, 50];

// const [first, ...others] = numbers;

// console.log(first);
// console.log(others);

// const student = {
//   name: "Rahim",
//   age: 20,
//   department: "CSE"
// };

// const { name, age, department } = student;

// console.log(name);
// console.log(age);
// console.log(department);

// const student = {
//   name: "Rahim"
// };

// const {
//   name,
//   age = 18
// } = student;

// console.log(name);
// console.log(age);


// const student = {
//   name: "Rahim",
//   age: 20,
//   grade: "A"
// };

// function showStudent({ name, age, grade }) {
//   console.log(name);
//   console.log(age);
//   console.log(grade);
// }

// showStudent(student);


// 
// Spread
// const a = [10, 20];
// const b = [...a, 30, 40];

// // Rest
// function sum(...numbers) {
//   return numbers.reduce((total, num) => total + num, 0);
// }

/