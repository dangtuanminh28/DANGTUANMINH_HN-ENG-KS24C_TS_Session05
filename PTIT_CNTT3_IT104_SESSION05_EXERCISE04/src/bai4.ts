class Vehicle {
    public name: string;
    protected year: number;
    private company: string;
    readonly id: number;
    
    constructor(id: number, name: string, year: number, company: string) {
        this.name = name;
        this.year = year;
        this.company = company;
        this.id = id;
    }

    public printInfo(): void {
        console.log(`Id: ${this.id}, Tên: ${this.name}, Năm: ${this.year}, Nhà sản xuất: ${this.company}`);
    }
}

let vehicle = new Vehicle(1, "Camry", 2023, "Toyota");

vehicle.printInfo();