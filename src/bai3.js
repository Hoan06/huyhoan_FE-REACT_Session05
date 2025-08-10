"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Employee {
    name;
    company;
    phone;
    constructor(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    printInfo() {
        console.log(`Tên : ${this.name} , Company : ${this.company} , Phone : ${this.phone} `);
    }
}
let employee = new Employee("Nguyen Huy Hoan", "Rikkei", "0345146806");
employee.printInfo();
//# sourceMappingURL=bai3.js.map