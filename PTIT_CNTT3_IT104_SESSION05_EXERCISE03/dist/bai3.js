var Employee = /** @class */ (function () {
    function Employee(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    Employee.prototype.printInfo = function () {
        return "".concat(this.name, " ").concat(this.company, " ").concat(this.phone);
    };
    return Employee;
}());
var employee = new Employee('Minh', 'Lethal', 374473926);
console.log(employee.printInfo());
