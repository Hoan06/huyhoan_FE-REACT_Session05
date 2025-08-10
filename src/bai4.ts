
class Vehicle {
    readonly id: number;
    public name: string;
    protected year: number;
    private company: string;

    constructor(id: number,name: string,year: number,company: string){
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }

    printInfo(): void{
        console.log("ID : ",this.id);
        console.log("Name : ",this.name);
        console.log("Year : ",this.year);
        console.log("Company : ",this.company);
    }
}

let vehicle = new Vehicle(1,"Honda",2025,"Rik");
vehicle.printInfo();

