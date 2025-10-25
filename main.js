(() => {
  class Employee {
    constructor(name, age) {
      this.name = name;
      this.age = age;
      this.annualSalary = 0;
    }
  }

  class PartTime extends Employee {
    constructor(name, age, payRate, hours) {
      super(name, age);
      this.payRate = payRate;
      this.hours = hours;
      this.employeeType = "Part Time";
    }

    calculatePay = () => {
      this.annualSalary = this.payRate * this.hours * 52;
    };
  }

  class Manager extends Employee {
    constructor(name, age, payRate) {
      super(name, age);
      this.payRate = payRate;
      this.hours = 40; // Managers work 40+ hours
      this.employeeType = "Full Time";
    }

    calculatePay = () => {
      this.annualSalary = this.payRate * this.hours * 52 - 1000;
    };
  }

  class Main {
    constructor() {
      this.employees = [];
      this.init();
    }

    init = () => {
      // Start with some hardcoded employees
      this.addEmployee("Shira,30,20,10");
      this.addEmployee("Scott,32,18,40");
      this.addEmployee("Kelley,28,15,8");

      this.showMenu();
    };

    addEmployee = (employeeData) => {
      const [name, age, payRate, hours] = employeeData
        .split(",")
        .map((item) => item.trim());
      let employee;
      if (parseInt(hours) >= 40) {
        employee = new Manager(name, age, payRate);
      } else {
        employee = new PartTime(name, age, payRate, hours);
      }
      employee.calculatePay();
      this.employees.push(employee);
      alert(`${name} has been added.`);
      this.displayEmployees();
    };

    removeEmployee = (identifier) => {
      const initialLength = this.employees.length;
      this.employees = this.employees.filter((employee, index) =>
        isNaN(identifier)
          ? employee.name.toLowerCase() !== identifier.toLowerCase()
          : index !== identifier - 1
      );
      if (this.employees.length < initialLength) {
        alert(`Employee has been removed.`);
      }
      this.displayEmployees();
    };

    editEmployee = (index, newPayRate) => {
      if (index < 1 || index > this.employees.length) return;
      const employee = this.employees[index - 1];
      employee.payRate = newPayRate;
      employee.calculatePay();
      this.displayEmployees();
    };

    displayEmployees = () => {
      console.clear();
      console.log("ID\tName\tAge\tSalary\tHours\tPay\tF/T");
      this.employees.forEach((employee, index) => {
        console.log(
          `${index + 1}\t${employee.name}\t${employee.age}\t${
            employee.annualSalary
          }\t${employee.hours}\t${employee.payRate}\t${employee.employeeType}`
        );
      });
    };

    showMenu = () => {
      console.clear();
      const choice = prompt(
        `Main Menu\n1. Add Employee\n2. Remove Employee\n3. Edit Employee\n4. Display Employees\n\nEnter selection:`
      );
      console.clear();

      switch (choice) {
        case "1":
          const newEmployee = prompt(
            "Enter employee details (name, age, payRate, hours):"
          );
          console.clear();
          this.addEmployee(newEmployee);
          break;
        case "2":
          const identifier = prompt("Enter employee number or name to remove:");
          console.clear();
          isNaN(identifier)
            ? this.removeEmployee(identifier)
            : this.removeEmployee(parseInt(identifier));
          break;
        case "3":
          const editIndex = parseInt(prompt("Enter employee number to edit:"));
          const newPayRate = parseFloat(
            prompt(`Enter new pay rate for employee ${editIndex}:`)
          );
          console.clear();
          this.editEmployee(editIndex, newPayRate);
          break;
        case "4":
          this.displayEmployees();
          break;
        default:
          console.log("Invalid selection, please try again.");
      }

      // Wait 5 seconds (5000 ms) before re-displaying the menu
      setTimeout(this.showMenu, 5000);
    };
  }

  new Main();
})();
