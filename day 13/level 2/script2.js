async function getPosts() {
  const userId = document.getElementById("userId").value;

  const container = document.getElementById("posts");

  container.innerHTML = "";

  if (userId === "") {
    return;
  }

  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts?userId=${userId}`,
    );

    if (!response.ok) {
      throw new Error("Failed to fetch posts");
    }

    const posts = await response.json();

    posts.forEach((post) => {
      const card = document.createElement("div");

      card.innerHTML = `
                <h3>${post.title}</h3>
                <p>${post.body}</p>
            `;

      container.appendChild(card);
    });
  } catch (error) {
    container.textContent = "Error loading posts";
  }
}
