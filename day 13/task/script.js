const productList = document.getElementById("productList");
const searchInput = document.getElementById("searchInput");

const loading = document.getElementById("loading");
const error = document.getElementById("error");
const empty = document.getElementById("empty");

let products = [];

// Fetch API
async function fetchProducts() {
  loading.classList.remove("hidden");
  error.classList.add("hidden");

  try {
    const response = await fetch(
      "https://dummyjson.com/products?limit=20&skip=20",
    );

    if (!response.ok) {
      throw new Error("API request failed");
    }

    const data = await response.json();

    products = data.products;

    displayProducts(products);
  } catch (err) {
    error.classList.remove("hidden");
    console.log(err);
  } finally {
    loading.classList.add("hidden");
  }
}

// Display Products
function displayProducts(data) {
  productList.innerHTML = "";

  empty.classList.add("hidden");

  if (data.length === 0) {
    empty.classList.remove("hidden");
    return;
  }

  data.forEach((product) => {
    productList.innerHTML += `
            <div class="product-card">

                <img src="${product.thumbnail}"
                     alt="${product.title}">

                <h3>${product.title}</h3>

                <p>Category: ${product.category}</p>

                <p class="price">
                    Price: $${product.price}
                </p>

            </div>
        `;
  });
}

// Live Search
searchInput.addEventListener("input", function () {
  const searchValue = searchInput.value.toLowerCase();

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchValue),
  );

  displayProducts(filteredProducts);
});

// Load API
fetchProducts();
