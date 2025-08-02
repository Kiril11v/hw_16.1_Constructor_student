function Student(name, lastName, yearOfBirth, estimations = []) {
    this.name = name;
    this.lastName = lastName;
    this.yearOfBirth = new Date(yearOfBirth);
    this.estimations = estimations;

    this.getAge = function () {
        const nowDate = new Date();
        let age = nowDate.getFullYear() - this.yearOfBirth.getFullYear();

        const m = nowDate.getMonth() - this.yearOfBirth.getMonth();
        const d = nowDate.getDate() - this.yearOfBirth.getDate();

        if (m < 0 || (m === 0 && d < 0)) {
            age--;
        }
        
        return age;
    }

    this.getAverageEstimation = function () {
        const sumEst = this.estimations.reduce((acc, num) => acc + num, 0);
        const averageEst = sumEst / this.estimations.length;
        return +averageEst.toFixed(2); // округлює після коми до 2 чисел
    }

    this.attendance = new Array(25).fill(null);
    
    this.present = function(n) {
        for (let i = 0; i < n; i++) {
            if (this.attendance.includes(null)) {
                const index = this.attendance.indexOf(null);
                this.attendance[index] = true;
            }
            else {
                break;
            }
        }
        return this;
    }

    this.absent = function(n) {
        for (let i = 0; i < n; i++) {
            if (this.attendance.includes(null)) {
                const index = this.attendance.indexOf(null);
                this.attendance[index] = false;
            }
            else {
                break;
            }
        }
        return this;
    }

    this.summary = function() {
        const averageEstimation = this.getAverageEstimation();
        const validAttendance = this.attendance.filter(val => val !== null);
        const averageAttendance = validAttendance.filter(val => val === true).length / validAttendance.length;

        if (averageEstimation > 90 && averageAttendance > 0.9) {
            return 'молодець!';
        }
        else if (averageEstimation > 90 || averageAttendance > 0.9) {
            return "добре, але можна краще";
        }
        else {
            return "редиска!";
        }
    }
}

const student1 = new Student('Jack', 'Wilson', '2001-08-02', [90, 95, 92, 88, 96]);
const student2 = new Student('Alan', 'Smith', '2002-05-14', [50, 40, 23, 56, 70]);
const student3 = new Student('Alan', 'Smith', '2002-11-05', [80, 55, 50, 78, 86]);

student1.present(23).absent(2);
student2.present(5).absent(20);
student3.present(25).absent(0);

console.log(`${student1.getAge()} роки. В навчанні ${student1.summary()}`);
console.log(`${student2.getAge()} роки. В навчанні ${student2.summary()}`);
console.log(`${student3.getAge()} роки. В навчанні ${student3.summary()}`);