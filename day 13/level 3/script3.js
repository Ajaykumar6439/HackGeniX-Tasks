let currentPage = 1;

const limit = 6;

const totalPages = 17;

async function getPosts() {
  const container = document.getElementById("posts");

  container.innerHTML = "Loading...";

  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts?_page=${currentPage}&_limit=${limit}`,
    );

    if (!response.ok) {
      throw new Error("Failed to fetch posts");
    }

    const posts = await response.json();

    container.innerHTML = "";

    posts.forEach((post) => {
      const card = document.createElement("div");

      card.innerHTML = `
                <h3>${post.title}</h3>
                <p>${post.body}</p>
                <hr>
            `;

      container.appendChild(card);
    });

    document.getElementById("page").textContent = "Page " + currentPage;

    document.getElementById("prev").disabled = currentPage === 1;

    document.getElementById("next").disabled = currentPage === totalPages;
  } catch (error) {
    container.textContent = "Error loading posts";
  }
}

function nextPage() {
  if (currentPage < totalPages) {
    currentPage++;
    getPosts();
  }
}

function previousPage() {
  if (currentPage > 1) {
    currentPage--;
    getPosts();
  }
}

getPosts();
