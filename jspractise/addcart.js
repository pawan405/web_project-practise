const addButtons = document.querySelectorAll(".add-btn");
const cartItems = document.getElementById("cart-items");
const totalPrice = document.getElementById("total-price");
let total = 0;

addButtons.forEach((button) => {
  button.onclick = function () {
    const name = this.getAttribute("data-name");
    const price = parseFloat(this.getAttribute("data-price"));

    // Parent div for this cart item
    const cartDiv = document.createElement("div");
    cartDiv.className = "cart-item";

    // Text for product
    const cartText = document.createElement("span");
    cartText.textContent = `${name} - $${price.toFixed(2)}`;

    // Remove button
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.className = "remove-btn";

    removeBtn.onclick = function () {
      cartItems.removeChild(cartDiv);
      total -= price;
      totalPrice.textContent = `$${total.toFixed(2)}`;
    };

    // Add to cart section
    cartDiv.appendChild(cartText);
    cartDiv.appendChild(removeBtn);
    cartItems.appendChild(cartDiv);

    // Update total
    total += price;
    totalPrice.textContent = `$${total.toFixed(2)}`;
  };
});
