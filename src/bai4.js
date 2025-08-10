"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    id;
    name;
    year;
    company;
    constructor(id, name, year, company) {
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }
    printInfo() {
        console.log("ID : ", this.id);
        console.log("Name : ", this.name);
        console.log("Year : ", this.year);
        console.log("Company : ", this.company);
    }
}
let vehicle = new Vehicle(1, "Honda", 2025, "Rik");
vehicle.printInfo();
//# sourceMappingURL=bai4.js.map