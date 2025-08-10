"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Student {
    id;
    age;
    email;
    constructor(id, age, email) {
        this.id = id;
        this.age = age;
        this.email = email;
    }
}
let students = [];
students.push(new Student(1, 19, "dakdksdkdsk@gmail.com"));
students.push(new Student(2, 20, "sdaks@gmail.com"));
students.push(new Student(3, 21, "fđf@gmail.com"));
for (const s of students) {
    console.log(`ID : ${s.id} , Tuổi : ${s.age} , Email : ${s.email}`);
}
//# sourceMappingURL=bai2.js.map