async function getPosts() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts?_limit=10",
    );

    if (!response.ok) {
      throw new Error("Failed to fetch posts");
    }

    const posts = await response.json();

    const container = document.getElementById("posts");

    posts.forEach((post) => {
      const card = document.createElement("div");

      card.innerHTML = `
                <h3>${post.title}</h3>
                <p>${post.body.substring(0, 80)}</p>
            `;

      container.appendChild(card);
    });
  } catch (error) {
    console.log(error.message);
  }
}

getPosts();
