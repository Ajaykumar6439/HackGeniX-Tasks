async function getUsers() {
  const result = document.getElementById("result");

  const cachedData = localStorage.getItem("users");

  const cachedTime = localStorage.getItem("usersTime");

  const currentTime = Date.now();

  const fiveMinutes = 5 * 60 * 1000;

  if (
    cachedData &&
    cachedTime &&
    currentTime - Number(cachedTime) < fiveMinutes
  ) {
    console.log("Data loaded from Cache");

    displayUsers(JSON.parse(cachedData));

    return;
  }

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      throw new Error("Failed to fetch users");
    }

    const users = await response.json();

    localStorage.setItem("users", JSON.stringify(users));

    localStorage.setItem("usersTime", currentTime);

    console.log("Data loaded from API");

    displayUsers(users);
  } catch (error) {
    result.textContent = "Error loading users";
  }
}

function displayUsers(users) {
  const result = document.getElementById("result");

  result.innerHTML = "";

  users.forEach((user) => {
    const card = document.createElement("div");

    card.innerHTML = `
            <h3>${user.name}</h3>
            <p>Email: ${user.email}</p>
            <hr>
        `;

    result.appendChild(card);
  });
}

getUsers();
