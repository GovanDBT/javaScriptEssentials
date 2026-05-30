// employees array object
const employees = [
      { id: 1, name: 'John Doe', age: 30, department: 'IT', salary: 50000 },
      { id: 2, name: 'Alice Smith', age: 28, department: 'HR', salary: 45000 },
      { id: 3, name: 'Bob Johnson', age: 35, department: 'Finance', salary: 60000 },
      //... More employee records can be added here
    ];

// function to display a list of all employees
function displayEmployees() {
    const totalEmployees = employees
        .map(employee => `<p>${employee.id}: ${employee.name} - ${employee.department} - ${employee.salary}</p>`)
        .join("");
    document.getElementById('employeesDetails').innerHTML = totalEmployees;
}

// function to calculate the total sum of all employees
function calculateTotalSalaries() {
    const totalSalaries = employees.reduce((acc, employee) => acc + employee.salary, 0);
    alert(`Total Employees Salaries: ${totalSalaries}`)
}

// function to display employees from the HR department only
function displayHREmployees() {
    const hrEmployees = employees.filter(employee => employee.department === "HR");
    const displayHREmployees = hrEmployees
        .map(employee => `<p>${employee.id}: ${employee.name} - ${employee.department} - ${employee.salary}</p>`)
        .join("");
    document.getElementById('employeesDetails').innerHTML = displayHREmployees;
}

// function find find an employee with a specific ID
function findEmployeeById(employeeId) {
    const foundEmployee = employees.find(employee => employee.id === employeeId);
    if (foundEmployee) {
        document.getElementById('employeesDetails').innerHTML = `<p>${foundEmployee.id}: ${foundEmployee.name} - ${foundEmployee.department} - ${foundEmployee.salary}</p>`
    } else {
        document.getElementById('employeesDetails').innerHTML = `<p>No employee with id ${employeeId} found</p>`;
    }
}