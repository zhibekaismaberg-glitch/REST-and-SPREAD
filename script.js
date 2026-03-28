// Деструктуризация - 

/* const user = {
    name: "Alex",
    age: 29,
    address: {
        city: "Karakol",
        street: {
            name: "Akhunbaev",
            number: 10,
        },
    },
};
 */
//console.log(user.age);    // без деструктуризация

//const name = user.name, 
// age = user.age, 
// address = user.address
// const { name, age, address } = user;   // получаем возраст с помощью деструктуризации

//const city = address.city, 
// street = address.street
//const { city, street } = address;

//const streetName = street.name, 
// number = street.number
// const { name: streetName, number } = street;

//console.log(name, age, address, city, street, streetName); 

/* const { 
    name, 
    age, 
    address: { city, street }} = user;
console.log(city, street); */

/* const {
    name,
    age, 
    address: {
        city,
        street: { name: 
            streetName,
            number
        }
     }} = user;
console.log(streetName, number);    // Akhunbaev 10 

const func = ({ name, age}) => {
    console.log(name,age);          // Alex 29
}; 
func(user) */


//Деструктуризация массива


/* const user = {
    name: "Alex",
    age: 29,
    hobbies: ["foodball", "voleyball"],
    address: {
        city: "Karakol",
        street: {
            name: "Akhunbaev",
            number: 10,
        },
    },
};

const numbers = ["first", "second", user, "fourth", "fiveth"]; // здесь user объект
const [, , {name, age, hobbies: [foodball],}, fourth, fiveth] = numbers;
console.log(fourth, fiveth, name, age, foodball);     // fourth fiveth Alex 29 foodball
 */
      
/* const treasureArray = [
  {},
  1,
  2,
  {
    value: "hello world",
    hello: "world",
    second: [
      {
        value: { index: 5 },
        something: [
          "call",
          {},
          {
            func: {
              array: [1, 2, 3],
              mine: {
                closest: { treasure: "treasure is found" },
              },
            },
          },
        ],
      },
    ],
  },
];
const [,,,{second: [{something: [,,{func: {mine: {closest: {treasure}}}}]}]}] = treasureArray;
console.log(treasure); */


// SPREAD and REST 
/* const array1 = [1, 2, 3, 4, 5];
const array2 = [6, 7, 8, 9, 10];
const combined = [...array2, ...array1];
console.log(combined); 

function sum(a, b, c) {
  return a + b + c;
}
const numbers = [1, 2, 3];
console.log(sum(...numbers));
 */

// REST 
/* const user = {
    name: "Alex",
    age: 30,
    address: {
        name: "Ibraimova"
    }
};
const { age, name, ...rest} = user;
console.log(rest); */

// HOME WORK
// Получить переменные name и age через деструктуризацию.
/* const student = {name: "Ivan", age: 21, skills: ["js", "css"]};
const { name, age } = student
console.log(name,age); */

// Получить значения в массиве skills - js и css через деструктуризацию.
/* const { skills: [firstSkill, secondSkill] } = student
console.log(firstSkill);
console.log(secondSkill); */

// Создать функцию printStudent() которая принимает объект студента и выводит строку вида:
// "Student Ivan, age 21".
/* const student = {
  name: "Ivan",
  age: 21,
};
const printStudent = (student) => {
  const { name, age } = student;

  console.log("Student " + name + ", age " + age);
};

printStudent(student); */


//Просто пример
/* const printStudent = (student) => {
  const { name, age } = student;
  console.log("Student " + name + ", age " + age);
};

const students = [
  { name: "Ivan", age: 21 },
  { name: "Anna", age: 19 },
  { name: "Oleg", age: 25 }
];

// Проходим по массиву и вызываем функцию для каждого студента
students.forEach(printStudent); */


// Создать функцию sumAndMultiply которая принимает в себе неограниченное количество аргументов в виде числа, 
// затем суммирует все параметры кроме первого, умножит на первый параметр и вернёт результат.
/* function sumAndMultiply(first, ...rest) {
  // суммируем все элементы кроме первого
  let sum = 0;
  for (let num of rest) {
    sum += num;
  }
// умножаем сумму на первый аргумент
  return first * sum;
}
// Пример использования:
console.log(sumAndMultiply(2, 3, 4, 5)); 
// 2 * (3 + 4 + 5) = 2 * 12 = 24
 */


/* const arrayFirst = [4, 5, 6]
const arraySecond = [1, 2]
const arrayThird = [9, 10]
const arrayFourth = [3]
const arrayFiveth = [7, 8]
 
//С помощью spread оператора создайте новый массив где будут развёрнуты 
// все указанные массивы в упорядоченном виде по возрастанию
const combinedArray = [
  ...arrayFirst,
  ...arraySecond,
  ...arrayThird,
  ...arrayFourth,
  ...arrayFiveth
];
const sortedArray = [...combinedArray].sort ((a, b) => a-b);
console.log(sortedArray);                                         // 1 2 3 4 5 6 7 8 9 10
 */
