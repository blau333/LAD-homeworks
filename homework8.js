// 1.1. Открыткa
// function Postcard(from, to) {
//     this.from = from;
//     this.to = to;
// }
// Postcard.prototype.show = function () {
//     console.log(`Граммота отправлена из ${this.from} в ${this.to}`);
// }

// Postcard.prototype.setFrom = function (from) {
//     this.from = from;
// }

// const postcard1 = new Postcard("Kansas", "Mosachusetts");
// const postcard2 = new Postcard("New York", "Washington");

// Postcard.prototype.show.call(postcard1);

// Postcard.prototype.show.call(postcard2);

// Postcard.prototype.setFrom.call(postcard1, "California");

// Postcard.prototype.show.call(postcard1);

// Postcard.prototype.show.call(postcard2);

// console.log(postcard1);
// console.log(postcard2);

// 1.2. Что выдает код?

// let animal = {
//   eat() {
//     this.full = true;
//   },
// };
// let rabbit = {
//   __proto__: animal,
// };
// rabbit.eat();
// console.log(rabbit.full); // true, так как rabbit наследует метод eat() от animal, и при вызове rabbit.eat() устанавливается свойство full в объекте rabbit
// console.log(animal.full); // undefined, так как метод eat() не был вызван для объекта animal

// 2.1 Класс worker

class Worker {
    constructor(name, surname, rate, days) {
        this.name = name;
        this.surname = surname;
        this.rate = rate;
        this.days = days;
    }
    get rate() {
        return this._rate;
    }
    set rate(value) {
        if (typeof value === "number" && Number.isFinite(value) && value > 0) {
            this._rate = value;
        } else {
            console.log("Некорректное значение rate");
        }
    }
    get days() {
        return this._days;
    }
    set days(value) {
        if (Number.isInteger(value) && value >= 0) {
            this._days = value;
        } else {
            console.log("Некорректное значение days");
        }
    }
    getSalary() {
        return this.rate * this.days;
    }
    GetFullName() {
        return `${this.name} ${this.surname}`;
    }
}

// let workernew = new Worker("Джон", "Доу", 10, 1);
// workernew.getSalary();
// workernew.GetFullName();
// console.log(workernew.getSalary());
// console.log(workernew.GetFullName());


// 2.4 Класс MyString

// class MyString {
//     reverse(str) {
//         return str.split("").reverse().join("");
//     }
//     ucFirst(str) {
//         if (str.length === 0) return str;
//         return str[0].toUpperCase() + str.slice(1);
//     }
//     ucWords(str) {
//         return str.split(" ").map(word => this.ucFirst(word)).join(" ");
//     }
// }
// const myString = new MyString();
// console.log(myString.ucWords("каждый охотник желает знать")); // Каждый Охотник Желает Знать
// console.log(myString.ucFirst("javascript")); // Javascript
// console.log(myString.reverse("abcde")); // edcba

// 2.5 Класс Validator

// class Validator {
//     isEmail(str) {
//         const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//         return emailRegex.test(str);
//     }
//     isDomain(str) {
//         const domainRegex = /^(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/;
//         return domainRegex.test(str);
//     }
//     isDate(str) {
//         const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
//         return dateRegex.test(str);
//     }
//     isPhone(str) {
//         const phoneRegex = /^\+?\d{1,3}?[-.\s]?\(?\d{1,4}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/;
//         return phoneRegex.test(str);
//     }
// }

// const validator = new Validator();

// console.log(validator.isEmail("ivan.petrov@mail.ru")); // true
// console.log(validator.isEmail("ivan@mail"));           // false
// console.log(validator.isDomain("example.com"));        // true
// console.log(validator.isDate("2026-10-29"));           // true
// console.log(validator.isPhone("+79001234567"));        // true

// 2.6 Класс Boss

// class Boss extends Worker {
//     constructor(name, surname, rate, days, workers) {
//         super(name, surname, rate, days);
//         this.workers = workers;
//     }
// }
// const boss = new Boss("Ivan", "Petrov", 5000, 20, 5);
// console.log(boss.getSalary()); // 100000
// console.log(boss.GetFullName()); // "Ivan Petrov"

// 2.7 Класс Student

// class User {
//     constructor(name, surname) {
//         this.name = name;
//         this.surname = surname;
//     }

//     getFullName() {
//         return `${this.name} ${this.surname}`;
//     }
// }

// class Student extends User {
//     constructor(year, name, surname) {
//         super(name, surname);
//         this.year = year;
//     }

//     getCourse() {
//         const course = new Date().getFullYear() - this.year + 1;

//         if (course > 5) {
//             return "Студент уже закончил обучение";
//         }

//         return course;
//     }
// }
// const student = new Student(2024, "Иван", "Иванов");
// console.log(`Текущий курс: ${student.getCourse()}`); // Текущий курс: 3