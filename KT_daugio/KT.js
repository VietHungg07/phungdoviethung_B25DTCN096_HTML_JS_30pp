let products = [];

let productForm = document.getElementById("product-form");
let tbody = document.getElementById("product-tbody");
productForm.addEventListener("submit", function (e) {
  let code = document.getElementById("product-code").value;
  let name = document.getElementById("product-name").value;
  let price = document.getElementById("product-price").value;
  let product = {
    code: code,
    name: name,
    price: price
  };

  products.push(product);
  render();
});
function render() {
  let html = "";
  products.forEach(function (vh, index) {
    html += `
      <tr>
        <td>${index + 1}</td>
        <td>${vh.code}</td>
        <td>${vh.name}</td>
        <td>${vh.price}</td>
        <td>
          <button onclick="editProduct(${index})">Sửa</button>
          <button onclick="deleteProduct(${index})">Xóa</button>
        </td>
      </tr>
    `;
  });
  tbody.innerHTML = html;
  localStorage.setItem("products", JSON.stringify(products));
}