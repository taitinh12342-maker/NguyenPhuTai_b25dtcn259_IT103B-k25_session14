// Truy cập nội dung của 1 phần tử
const heading1Elemnet = document.querySelector("#heading-1");
const heading2Elemnet = document.querySelector("#heading-2");
const heading3Elemnet = document.querySelector("#heading-3");
const heading4Elemnet = document.querySelector("#heading-4");
const contentElement = document.querySelector("#content");
const boxElement = document.querySelector("#box");
const bodyElement = document.body;
console.log("innerHtml:", heading1Elemnet.innerHTML);

console.log("innerText:", heading1Elemnet.innerText);

console.log("textcontent:", heading1Elemnet.textContent);

// Thay đổi nội dung của 1 phần tử
heading2Elemnet.textContent = "Tiêu đề 2 đã thay đổi";

heading3Elemnet.innerText = "Tiêu đề 3 đã thay đổi";

heading4Elemnet.innerHTML = "<u>Thẻ gạch chân</u>";

// Thay đổi style của 1 phần tử
contentElement.style.color = "red";
contentElement.style.fontSize = "40px";
contentElement.style.fontWeight = "700";

// Thêm class vào trong phần tử HTML
boxElement.classList.add("box");

// Xóa class khỏi phần tử Html
boxElement.classList.remove("box-1");

// Tạo phần tử bằng JS
const divElement = document.createElement("div");
divElement.textContent = "Thẻ div được tạo";
divElement.style.color = "blue";

// Lấy ra thuộc tính của thẻ
console.log("id: ", divElement.getAttribute("id"));
console.log("data-set: ", divElement.getAttribute("data-set"));

// Tạo thuộc tính
divElement.setAttribute("id", "div-1");
divElement.setAttribute("class", "div-1");
divElement.setAttribute("data-set", "dat");

// Gán phần tử vào giao diện
bodyElement.append(divElement);
