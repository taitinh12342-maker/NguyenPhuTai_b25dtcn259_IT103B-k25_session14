// Các cách để lấy phần tử trong DOM
const headingElement = document.getElementById("heading-1");

// Lấy ra danh sách các phần tử theo tên thẻ
const paragraphElement = document.getElementsByTagName("p");
console.log("paragraphElement:", paragraphElement);

// Lấy ra danh sách các phần tử theo class
const heading2Element = document.getElementsByClassName("heading-2");
console.log("heading2Element:", heading2Element);

// Lấy ra phần tử theo selector
const heading3Element = document.querySelector(".heading-3");
console.log(heading3Element);

// Lẩy ra tất cả phần tử theo selector
const allHeadingElement = document.querySelectorAll(".heading-3");
console.log(allHeadingElement);

// Lây ra các input type radio có name = gender
const allCheckboxGender = document.querySelectorAll("input[name = 'gender']");
allCheckboxGender.forEach((gender) => {
  console.log("gender: ", gender);
});
