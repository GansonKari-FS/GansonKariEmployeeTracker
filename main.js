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
  // end of Iffe
})();
