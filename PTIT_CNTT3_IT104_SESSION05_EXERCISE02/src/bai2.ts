class Student {
    id: number;
    age: number;
    email: string;

    constructor(id: number, age: number, email: string) {
        this.id = id;
        this.age = age;
        this.email = email;
    }

    getId(): number {
        return this.id;
    }

    getAge(): number {
        return this.age;
    }

    getEmail(): string {
        return this.email;
    }
}

let students: Student[] = [];

students.push(new Student(1, 18, "minh@gmail.com"));
students.push(new Student(2, 16, "Nem@example.com"));
students.push(new Student(3, 4, "Duy@example.com"));

for (let s of students) {
    console.log(`ID: ${s.getId()}, Age: ${s.getAge()}, Email: ${s.getEmail()}`);
}