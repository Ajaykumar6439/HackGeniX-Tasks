async function getPost() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts/1",
    );

    if (!response.ok) {
      throw new Error("Failed to fetch");
    }

    const data = await response.json();

    document.getElementById("result").textContent = data.title;
  } catch (error) {
    document.getElementById("result").textContent = "Error loading post";
  }
}

getPost();
