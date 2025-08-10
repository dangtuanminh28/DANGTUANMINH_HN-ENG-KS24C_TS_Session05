class Vehicle {
    name: string;
    year: number;
    company: string;

    constructor(name: string, year: number, company: string) {
        this.name = name;
        this.year = year;
        this.company = company;
    }

    getName(): string {
        return `${this.name}`;
    }

    getYear(): number {
        return this.year;
    }

    getCompany(): string {
        return `${this.company}`;
    }
}

let vehicle1= new Vehicle("Civic", 2020, "Honda");

console.log(vehicle1.getName());
console.log(vehicle1.getYear());
console.log(vehicle1.getCompany());