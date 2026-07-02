// Add to Cart
let cartCount = 0;
const cartCountElement = document.getElementById('cart-count');
document.querySelectorAll('.add_to_cart').forEach(button => {
  button.addEventListener('click', () => {
    cartCount++;
    cartCountElement.textContent = cartCount;
    alert("Product added to cart!");
  });
});


