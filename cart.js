// Function to load cart items from Local Storage
function loadCartItems() {
    const cart = JSON.parse(localStorage.getItem('cart')) || []; // Retrieve the cart from Local Storage
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    cartItems.innerHTML = '';  // Clear the cart

    let total = 0;

    cart.forEach((item, index) => {
        const subtotal = item.price * item.quantity;
        total += subtotal;

        // Ensure image exists; if not, use a default image
        const imageUrl = item.image || './images/default-product-image.jpg'; // Use a default image if no image is found

        const row = `
            <tr>
                <td><img src="${imageUrl}" alt="${item.name}" class="cart-product-image"></td> <!-- Product Image -->
                <td>${item.name} (Size: ${item.size})</td> <!-- Show product name and size -->
                <td>$${item.price}</td>
                <td>${item.quantity}</td>
                <td>$${subtotal}</td>
                <td><button class="btn btn-danger" onclick="deleteItem(${index})">Delete</button></td>
            </tr>
        `;
        cartItems.innerHTML += row;
    });

    cartTotal.innerText = `$${total}`;
}

// Function to delete an item from the cart
function deleteItem(index) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Remove the item from the cart array
    cart.splice(index, 1);

    // Save the updated cart back to Local Storage
    localStorage.setItem('cart', JSON.stringify(cart));

    // Reload the cart items after deletion
    loadCartItems();
}

// Load items when the page loads
window.onload = loadCartItems;
