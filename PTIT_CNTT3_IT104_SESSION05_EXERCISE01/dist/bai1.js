var Vehicle = /** @class */ (function () {
    function Vehicle(name, year, company) {
        this.name = name;
        this.year = year;
        this.company = company;
    }
    Vehicle.prototype.getName = function () {
        return "".concat(this.name);
    };
    Vehicle.prototype.getYear = function () {
        return this.year;
    };
    Vehicle.prototype.getCompany = function () {
        return "".concat(this.company);
    };
    return Vehicle;
}());
var vehicle1 = new Vehicle("Civic", 2020, "Honda");
console.log(vehicle1.getName());
console.log(vehicle1.getYear());
console.log(vehicle1.getCompany());
