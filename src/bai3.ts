
class Employee {
    public name: string;
    protected company: string;
    private phone: string;

    constructor(name: string,company: string,phone: string){
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    printInfo(){
        console.log(`Tên : ${this.name} , Company : ${this.company} , Phone : ${this.phone} `);
    }
}

let employee = new Employee("Nguyen Huy Hoan","Rikkei","0345146806");
employee.printInfo();