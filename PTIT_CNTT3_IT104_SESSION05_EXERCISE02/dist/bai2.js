var Student = /** @class */ (function () {
    function Student(id, age, email) {
        this.id = id;
        this.age = age;
        this.email = email;
    }
    Student.prototype.getId = function () {
        return this.id;
    };
    Student.prototype.getAge = function () {
        return this.age;
    };
    Student.prototype.getEmail = function () {
        return this.email;
    };
    return Student;
}());
var students = [];
students.push(new Student(1, 18, "minh@gmail.com"));
students.push(new Student(2, 16, "Nem@example.com"));
students.push(new Student(3, 4, "Duy@example.com"));
for (var _i = 0, students_1 = students; _i < students_1.length; _i++) {
    var s = students_1[_i];
    console.log("ID: ".concat(s.getId(), ", Age: ").concat(s.getAge(), ", Email: ").concat(s.getEmail()));
}
