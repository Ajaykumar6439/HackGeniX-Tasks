document
  .getElementById("postForm")
  .addEventListener("submit", async function (event) {
    event.preventDefault();

    const title = document.getElementById("title").value;
    const body = document.getElementById("body").value;

    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: title,
            body: body,
            userId: 1,
          }),
        },
      );

      if (!response.ok) {
        throw new Error("Failed to create post");
      }

      const data = await response.json();

      document.getElementById("result").textContent =
        "Post Created Successfully! ID: " + data.id;
    } catch (error) {
      document.getElementById("result").textContent = "Error: " + error.message;
    }
  });
