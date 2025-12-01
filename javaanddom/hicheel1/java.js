//  Шинж чанар:

// width → өргөн

// height → өндөр

// Функц:

// area() → талбайг тооцно (width × height)

// perimeter() → периметрийг тооцно (2 × (width + height))

// // Жишээ

class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }
  area() {
    return this.width * this.height;
  }

  perimeter() {
    return 2 * (this.width + this.height);
  }
}

const height = document.getElementById("height");
const width = document.getElementById("width");
const infoDiv = document.getElementById("hariu");
const area = () => {
  const rect = new Rectangle(height.value, width.value);
  const area = document.createElement("div");
  area.innerHTML = "<p>" + "area" + rect.area() + "</p>";
  infoDiv.appendChild(area);
};
const perimeter = () => {
  const h = parseFloat(height.value); //butarhai too
  const w = parseInt(width.value); //buhel too
  const rect = new Rectangle(h, w);
  const perimeter = document.createElement("div");
  perimeter.innerHTML = "<p>" + "perimeter" + rect.perimeter() + "</p>";
  infoDiv.appendChild(perimeter);
};

// const rect = new Rectangle(5, 6);

// console.log(rect.area()); // 15
// console.log(rect.perimeter()); // 16

// :two: Student (Оюутан)
// Шинж чанар:
// name → нэр
// age → нас
// Функц:
// introduce() → “Hi, I'm NAME and I'm AGE years old.” гэж буцаана
// Жишээ

class Student {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  greet() {
    console.log(`Hi, I'm ${this.name} and  I'm ${this.age} years old.`);
  }
}

const name2 = document.getElementById("name");
const age = document.getElementById("age");
const introduce = document.getElementById("introduce");
const greet = () => {
  const greet = new Student(name2.value, age.value);
  introduce.innerHTML = `Sain uu? Namaig ${greet.name} gedeg. Bi ${greet.age} nastai`;
};

// const student = new Student("Sara", 20);
// student.greet();

// console.log(student.introduce()); // "Hi, I'm Sara and I'm 20 years old."

// :three: BankAccount (Банкны данс)
// Шинж чанар:
// owner → эзэмшигчийн нэр
// balance → үлдэгдэл
// Функц:
// deposit(amount) → мөнгө нэмнэ
// withdraw(amount) → мөнгө хасна, хангалтгүй бол "Not enough balance!" гэж хэлнэ
// getBalance() → үлдэгдлийг буцаана

class BankAccount {
  constructor(owner, balance) {
    this.owner = owner;
    this.balance = balance;
  }
  withdraw(amount) {
    if (this.balance < amount) {
      console.log("Not enough balance!");
    } else {
      this.balance -= amount;
    }
  }
  deposit(amount) {
    return (this.balance += amount);
  }
  getBalance() {
    return this.balance;
  }
  getOwner() {
    return this.owner;
  }
}

const createBtn = document.getElementById("createBtn");
const ownerInput = document.getElementById("ownerInput");
const balanceInput = document.getElementById("balanceInput");
const balance = document.getElementById("balance");
const depositInput = document.getElementById("depositInput");
const depositBtn = document.getElementById("depositBtn");
const displayDepositInfo = document.getElementById("depositInfo");
const withdrawInput = document.getElementById("withdrawInput");
const withdrawBtn = document.getElementById("withdrawBtn");
const withdrawInfo = document.getElementById("withdrawInfo");

let account = null;

const displayBalance = () => {
  if (account === null) {
    balance.innerText = "Account not created";
    return;
  }
  balance.innerText = `Owner: ${account.getOwner()} Balance: ${account.getBalance()}`;
};
createBtn.addEventListener("click", () => {
  if (ownerInput.value === "") return;
  if (balanceInput.value === "") return;
  account = new BankAccount(ownerInput.value, parseInt(balanceInput.value, 10));
  displayBalance();
});

const deposittBtn = () => {
  account.deposit(parseInt(depositInput.value));
  displayDeposit();
};
depositBtn.addEventListener("click", () => deposittBtn());
const displayDeposit = () => {
  displayDepositInfo.innerText = `Deposit value: ${account.balance}`;
};

const withdrawabtn = () => {
  account.withdraw(parseInt(withdrawInput.value));
  withdraw2();
};
const withdraw2 = () => {
  withdrawInfo.innerText = `Last Balance: ${account.balance}`;
};
withdrawBtn.addEventListener("click", () => withdrawabtn());


// Жишээ
// const account = new BankAccount("Enkhee", 100);
// account.deposit(50); // 150
// account.withdraw(70); // 120
// console.log(account.getBalance()); // 120

// :four: TodoList (Даалгаврын жагсаалт)

// Шинж чанар:

// tasks → даалгаврын жагсаалт

// Функц:

// addTask(task) → шинэ даалгавар нэмнэ

// removeTask(task) → даалгаврыг устгана

// showTasks() → бүх даалгаврыг харуулна

// class TodoList {
//   constructor() {
//     this.task = [];
//   }
//   addTask(task) {
//     this.task.push(task);
//   }
//   removeTask(todo) {
//     if (this.task.includes(todo)) {
//       return (this.task = this.task.filter((item) => item !== todo));
//     }
//   }
//   showTask() {
//     return this.task;
//   }
// }

// // // Жишээ
// const todo = new TodoList();
// todo.addTask("Learn JavaScript");
// todo.addTask("Do homework");
// todo.removeTask("Do homework");
// console.log(todo.showTask());
// // todo.removeTask("Do homework");
// // console.log(todo.showTasks()); // ["Learn JavaScript"]

// :five: Calculator (Тооны машин)

// Функцүүд:

// add(a, b) → a + b

// subtract(a, b) → a - b

// multiply(a, b) → a × b

// divide(a, b) → a ÷ b, b = 0 бол "Cannot divide by zero!" гэж буцаана

// class Calculator {
//   constructor() {}
//   add(a, b) {
//     return a + b;
//   }
//   subtract(a, b) {
//     return a - b;
//   }
//   multiply(a, b) {
//     return a * b;
//   }
//   divide(a, b) {
//     if (b === 0) {
//       return `Cannot divide by zero!`;
//     } else {
//       return a / b;
//     }
//   }
// }

// // Жишээ
// const calc = new Calculator();
// console.log(calc.add(5, 3)); // 8
// console.log(calc.subtract(10, 4)); // 6
// console.log(calc.multiply(2, 6)); // 12
// console.log(calc.divide(10, 2)); // 5
// console.log(calc.divide(10, 0)); // "Cannot divide by zero!"