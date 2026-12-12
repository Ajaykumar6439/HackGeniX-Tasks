async function getUserTodos() {
  const result = document.getElementById("result");

  result.innerHTML = "Loading...";

  try {
    const [userResponse, todoResponse] = await Promise.all([
      fetch("https://jsonplaceholder.typicode.com/users"),
      fetch("https://jsonplaceholder.typicode.com/todos"),
    ]);

    if (!userResponse.ok || !todoResponse.ok) {
      throw new Error("Failed to fetch data");
    }

    const users = await userResponse.json();
    const todos = await todoResponse.json();

    result.innerHTML = "";

    users.forEach((user) => {
      const completedCount = todos.filter(
        (todo) => todo.userId === user.id && todo.completed === true,
      ).length;

      const card = document.createElement("div");

      card.innerHTML = `
                <h3>${user.name}</h3>
                <p>Completed Todos: ${completedCount}</p>
            `;

      result.appendChild(card);
    });
  } catch (error) {
    result.innerHTML = "Error loading data";
  }
}

getUserTodos();
