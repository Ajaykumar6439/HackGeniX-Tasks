let employees = [];

async function getEmployees() {
  const result = document.getElementById("result");

  result.innerHTML = "Loading...";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      throw new Error("Failed to fetch employees");
    }

    employees = await response.json();

    const companySelect = document.getElementById("company");

    employees.forEach((employee) => {
      const option = document.createElement("option");

      option.value = employee.company.name;
      option.textContent = employee.company.name;

      companySelect.appendChild(option);
    });

    displayEmployees(employees);
  } catch (error) {
    result.textContent = "Error loading employees";
  }
}

function displayEmployees(data) {
  const result = document.getElementById("result");

  result.innerHTML = "";

  if (data.length === 0) {
    result.textContent = "No results found";
    return;
  }

  data.forEach((employee) => {
    const card = document.createElement("div");

    card.innerHTML = `
            <h3>${employee.name}</h3>
            <p>Email: ${employee.email}</p>
            <p>Company: ${employee.company.name}</p>
        `;

    result.appendChild(card);
  });
}

function filterEmployees() {
  const search = document.getElementById("search").value.toLowerCase();

  const company = document.getElementById("company").value;

  const filtered = employees.filter((employee) => {
    const nameMatch = employee.name.toLowerCase().includes(search);

    const companyMatch = company === "" || employee.company.name === company;

    return nameMatch && companyMatch;
  });

  displayEmployees(filtered);
}

function sortEmployees() {
  employees.sort((a, b) => a.name.localeCompare(b.name));

  filterEmployees();
}

document.getElementById("search").addEventListener("input", filterEmployees);

document.getElementById("company").addEventListener("change", filterEmployees);

getEmployees();
