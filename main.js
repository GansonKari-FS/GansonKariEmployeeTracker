// alert("testing");

// start of IFFE
(() => {
  // employee class
  class Employee {
    constructor(name, age) {
      this.name = name;
      this.age = age;
      this.salary = 0;
    }
  }

  // parttime class
  // extends employee
  class PartTime extends Employee {
    constructor(name, age, payRate, hours) {
      super(name, age);
      this.payRate = payRate;
      this.hours = hours;
      this.employeeType = `Part Time`;
    }

    // parttime pay calculated
    calculatePay = () => {
      this.salary = this.payRate * this.hours * 52;
    };
  }

  // manager class
  class Manager extends Employee {
    constructor(name, age, payRate) {
      super(name, age);
      this.payRate = payRate;
      this.hours = 40; // Managers work 40+ hours
      this.employeeType = "Full Time";
    }

    // manager pay rate
    calculatePay = () => {
      this.annualSalary = this.payRate * this.hours * 52 - 1000;
    };
  }
  // end of Iffe
})();
