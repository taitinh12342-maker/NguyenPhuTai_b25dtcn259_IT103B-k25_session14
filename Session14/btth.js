const products = [
  { id: 1, name: "Bánh Chưng", price: 150000, img: "" },

  { id: 2, name: "Giò Lụa", price: 180000, img: "" },

  { id: 3, name: "Cành Đào", price: 500000, img: "" },

  { id: 4, name: "Mứt Tết", price: 120000, img: "" },

  { id: 5, name: "Lì Xì (Tệp)", price: 20000, img: "" },

  { id: 6, name: "Dưa Hấu", price: 60000, img: "" },
];
const formatCurrency = (price) => {
  return price.toLocaleString("it-IT", { style: "currency", currency: "VND" });
};
const renderProducts = (propducts) => {
  if (Array.isArray(products)) {
    let html = "";
    products.forEach((products) => {
      //Tạo chuỗi HTML đại diện cho từng sản phẩm
      html += `
            <div class="product-card">
            <img src =
            </div>
            `;
    });

    // Đại diện mã HTML vào thẻ danh sách sản phẩm
  }
};
