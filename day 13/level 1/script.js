1;
async function getTodo() {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");

  if (!response.ok) {
    throw new Error("Failed to fetch");
  }

  const data = await response.json();

  console.log(data.title);
}

getTodo();
2;

async function getUsers() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  const users = await response.json();

  const names = users.map((user) => user.name);

  console.log(names);
}

getUsers();
3;

const student = {
  name: "Ajay",
  age: 21,
  skills: ["HTML", "CSS", "JavaScript"],
  address: {
    city: "Karur",
    state: "Tamil Nadu",
    country: "India",
  },
};

console.log(student);
4;

const students = {
  name: "Ajay",
  age: 21,
  course: "B.Sc Computer Science",
};

// Step 1: JavaScript Object
console.log(student);
console.log(typeof student);

// Step 2: Object to JSON String
const jsonData = JSON.stringify(student);

console.log(jsonData);
console.log(typeof jsonData);

// Step 3: JSON String to Object
const newStudent = JSON.parse(jsonData);

console.log(newStudent);
console.log(typeof newStudent);
