const products = document.querySelectorAll(".product");
const cartList = document.getElementById("cart-list");
const totalEl = document.getElementById("total");

let cart = {};
let total = 0;

products.forEach(product => {
  const plusBtn = product.querySelector(".plus");
  const minusBtn = product.querySelector(".minus");
  const qtyEl = product.querySelector(".qty");

  const name = product.dataset.name;
  const price = parseInt(product.dataset.price);

  plusBtn.addEventListener("click", () => {
    cart[name] = (cart[name] || 0) + 1;
    total += price;
    qtyEl.textContent = cart[name];
    updateCart();
  });

  minusBtn.addEventListener("click", () => {
    if (cart[name] && cart[name] > 0) {
      cart[name]--;
      total -= price;
      qtyEl.textContent = cart[name];
      if (cart[name] === 0) delete cart[name];
      updateCart();
    }
  });
});

function updateCart() {
  cartList.innerHTML = "";
  for (let item in cart) {
    let li = document.createElement("li");
    li.textContent = `${item} x ${cart[item]}`;
    cartList.appendChild(li);
  }
  totalEl.textContent = total;
}
