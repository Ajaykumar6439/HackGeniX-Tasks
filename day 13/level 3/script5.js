async function getDashboard() {
  const result = document.getElementById("result");

  try {
    const [userResponse, postResponse, todoResponse] = await Promise.all([
      fetch("https://jsonplaceholder.typicode.com/users"),

      fetch("https://jsonplaceholder.typicode.com/posts"),

      fetch("https://jsonplaceholder.typicode.com/todos"),
    ]);

    if (!userResponse.ok || !postResponse.ok || !todoResponse.ok) {
      throw new Error("Failed to fetch data");
    }

    const users = await userResponse.json();

    const posts = await postResponse.json();

    const todos = await todoResponse.json();

    const completedTodos = todos.filter(
      (todo) => todo.completed === true,
    ).length;

    const percentage = ((completedTodos / todos.length) * 100).toFixed(2);

    result.innerHTML = `
            <h3>Total Users: ${users.length}</h3>

            <h3>Total Posts: ${posts.length}</h3>

            <h3>Total Todos: ${todos.length}</h3>

            <h3>Completed Todos: ${completedTodos}</h3>

            <h3>Completion Percentage: ${percentage}%</h3>
        `;
  } catch (error) {
    result.textContent = "Error loading dashboard";
  }
}

getDashboard();
