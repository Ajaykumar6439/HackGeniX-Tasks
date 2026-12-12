// Fetch 8 Products from API
const productList = document.getElementById("productList");
const spinner = document.getElementById("spinner");
const error = document.getElementById("error");

let products = [];

// Display Products
function displayProducts(data) {
  productList.innerHTML = "";

  data.forEach((product) => {
    productList.innerHTML += `
            <div class="col-md-6 col-lg-3">
                <div class="card product-card shadow-sm">
                    <img src="${product.thumbnail}"
                         class="card-img-top"
                         alt="${product.title}">

                    <div class="card-body">
                        <h5 class="card-title">${product.title}</h5>
                        <p class="card-text">${product.description}</p>
                        <p class="fw-bold text-primary">
                            Price: $${product.price}
                        </p>
                        <span class="badge bg-success">
                            ${product.category}
                        </span>
                    </div>
                </div>
            </div>
        `;
  });
}

// Fetch API Data
async function fetchProducts() {
  spinner.classList.remove("d-none");
  error.classList.add("d-none");

  try {
    const response = await fetch("https://dummyjson.com/products?limit=8");

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    const data = await response.json();

    products = data.products;
    displayProducts(products);
  } catch (err) {
    error.classList.remove("d-none");
    error.textContent = "Unable to load products. Please try again.";
    console.log(err);
  } finally {
    spinner.classList.add("d-none");
  }
}

// Sort Products by Price
document.getElementById("sortBtn").addEventListener("click", function () {
  const sortedProducts = [...products].sort((a, b) => a.price - b.price);

  displayProducts(sortedProducts);
});

// Contact Form Validation
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    alert("Please fill all fields!");
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    alert("Please enter a valid email!");
    return;
  }

  document.getElementById("success").classList.remove("d-none");

  contactForm.reset();
});

// Load Products
fetchProducts();
