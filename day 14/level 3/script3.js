let employees = [];

let employeeList = document.getElementById("employeeList");
let search = document.getElementById("search");
let sortBtn = document.getElementById("sortBtn");
let spinner = document.getElementById("spinner");
let error = document.getElementById("error");

// Fetch Employees
async function getEmployees() {
  try {
    let response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      throw new Error("API Error");
    }

    employees = await response.json();

    displayEmployees(employees);
  } catch (err) {
    error.classList.remove("d-none");
  } finally {
    spinner.classList.add("d-none");
  }
}

// Display Employees
function displayEmployees(data) {
  employeeList.innerHTML = "";

  if (data.length === 0) {
    employeeList.innerHTML = "<p class='text-center'>No Employees Found</p>";
    return;
  }

  data.forEach((emp) => {
    employeeList.innerHTML += `
            <div class="col-md-4 col-sm-6 mb-3">
                <div class="card shadow-sm h-100">
                    <div class="card-body">
                        <h5 class="card-title">${emp.name}</h5>
                        <p>Email: ${emp.email}</p>
                        <p>City: ${emp.address.city}</p>
                        <span class="badge bg-success">Active</span>
                    </div>
                </div>
            </div>
        `;
  });
}

// Search Employees
search.addEventListener("input", function () {
  let value = search.value.toLowerCase();

  let filtered = employees.filter((emp) =>
    emp.name.toLowerCase().includes(value),
  );

  displayEmployees(filtered);
});

// Sort A-Z
sortBtn.addEventListener("click", function () {
  employees.sort((a, b) => a.name.localeCompare(b.name));

  displayEmployees(employees);
});

// Start
getEmployees();
