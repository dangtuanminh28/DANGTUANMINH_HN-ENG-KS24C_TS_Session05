var Vehicle = /** @class */ (function () {
    function Vehicle(id, name, year, company) {
        this.name = name;
        this.year = year;
        this.company = company;
        this.id = id;
    }
    Vehicle.prototype.printInfo = function () {
        console.log("Id: ".concat(this.id, ", T\u00EAn: ").concat(this.name, ", N\u0103m: ").concat(this.year, ", Nh\u00E0 s\u1EA3n xu\u1EA5t: ").concat(this.company));
    };
    return Vehicle;
}());
var vehicle = new Vehicle(1, "Camry", 2023, "Toyota");
vehicle.printInfo();
