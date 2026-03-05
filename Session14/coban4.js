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
