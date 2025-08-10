
class Vehicle {
    name: string;
    year: number;
    company: string;
    constructor(name: string,year: number,company: string){
        this.name = name;
        this.year = year;
        this.company = company
    }
    print(){
        console.log(`Tên : ${this.name} , Năm : ${this.year} , Hãng xe : ${this.company} `);
    }
}

const vehicle1 = new Vehicle("Xe máy",2025,"Rikkei");
vehicle1.print();
const vehicle2 = new Vehicle("Ô tô",2025,"Rikkei");
vehicle2.print();