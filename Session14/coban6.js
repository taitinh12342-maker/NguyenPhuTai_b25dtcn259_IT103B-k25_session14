const form = document.getElementById("product-form");
const productNameInput = document.getElementById("product-name");
const productPriceInput = document.getElementById("product-price");
const productList = document.getElementById("product-list");
form.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = productNameInput.value.trim();
  const price = productPriceInput.value.trim();

  if (name === "" || price === "") {
    alert("Vui lòng nhập đầy đủ thông tin!");
    return;
  }

  const product = {
    name: name,
    price: Number(price),
  };

  const li = document.createElement("li");
  li.classList.add("product-item");

  li.innerHTML = `
        <span>${product.name}</span> - 
        <strong>${product.price.toLocaleString()} VND</strong>
    `;

  productList.appendChild(li);

  productNameInput.value = "";
  productPriceInput.value = "";
});
productList.addEventListener("click", function (event) {
  if (event.target.classList.contains("delete-btn")) {
    const confirmDelete = confirm("Bạn có chắc muốn xóa sản phẩm này?");

    if (confirmDelete) {
      const li = event.target.closest("li");
      li.remove();
    }
  }
});
if (event.target.classList.contains("edit-price-btn")) {
  const li = event.target.closest("li");
  const priceElement = li.querySelector(".product-price");

  const newPrice = prompt("Nhập giá mới (VND):");

  if (newPrice === null) return;

  const priceNumber = Number(newPrice);
  if (isNaN(priceNumber) || priceNumber <= 0) {
    alert("Giá không hợp lệ!");
    return;
  }
  priceElement.textContent = priceNumber.toLocaleString() + " VND";
}
const searchInput = document.getElementById("search-input");

searchInput.addEventListener("input", function () {
  const keyword = searchInput.value.toLowerCase().trim();

  const products = document.querySelectorAll(".product-item");

  products.forEach(function (product) {
    const productName = product
      .querySelector(".product-name")
      .textContent.toLowerCase();

    if (productName.includes(keyword)) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });
});
let products = [
  { id: 1, name: "Iphone 15", price: 25000000 },
  { id: 2, name: "Samsung S24", price: 22000000 },
  { id: 3, name: "Xiaomi 14", price: 15000000 },
];

function renderProducts(list) {
  const container = document.getElementById("product-list");
  container.innerHTML = "";

  list.forEach((product) => {
    container.innerHTML += `
            <div class="product">
                <h3>${product.name}</h3>
                <p>Giá: ${product.price.toLocaleString()} VNĐ</p>
            </div>
        `;
  });
}

renderProducts(products);
document.getElementById("sort-asc").addEventListener("click", function () {
  products.sort((a, b) => a.price - b.price);
  renderProducts(products);
});

document.getElementById("sort-desc").addEventListener("click", function () {
  products.sort((a, b) => b.price - a.price);
  renderProducts(products);
});
