const handleClick = () => {
  console.log("Clicked");
};

const btnElement = document.querySelector("#btn");
const inputElement = document.querySelector("#input");

// Cách 2
btnElement.onclick = () => {
  console.log("Click me");
};

// Cách 3 (recommend)
btnElement.addEventListener("click", () => {
  console.log("Click me");
});

// event là tham số không bắt buộc của hàm trong sự kiện
// trả về thông tin sự kiện
inputElement.addEventListener("input", () => {
  console.log("Changing...", event.target.value);
});
