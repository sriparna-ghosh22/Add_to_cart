function fetchData(sortBy, sortOrder) {
  fetch('https://dummyjson.com/products?sortBy='+sortBy+'&order='+sortOrder)
    .then((res) => res.json())
    .then((data) => {
      let printData = "";
      data?.products?.forEach((item) => {
        printData += `<tr>
                            <td><img src="${item.thumbnail}" width="100" height="100" alt="${item.title}"></td>
                            <td>${item.title}</td>
                            <td>${item.sku}</td>
                            <td>${item.price}</td>
                            <td>${item.availabilityStatus}</td>
                            <td>${item.rating}</td>
                            <td>${item.discountPercentage}</td>
                            <td>
                                <!-- Add to Cart Button -->
                                <button class="add-to-cart" onclick="addToCart('${item.id}', '${item.title}', ${item.price})">Add to Cart</button>
                            </td>
                        </tr>`;
      });
      document.getElementById("printTable").innerHTML = printData;
    });
}


fetchData("title", "asc");


function sorByFun(e) {
  if (e.target.value) {
    let orderValue = document.getElementById("sortOrder").value;
    fetchData(e.target.value, orderValue);
  } else {
    fetchData("title", "asc");
  }
}

function sorOrderFun(e) {
  let sortBy = document.getElementById("sortBy").value;
  if (sortBy) {
    fetchData(sortBy, e.target.value);
  } else {
    fetchData("title", "asc");
  }
}


function getCart() {
  const cart = localStorage.getItem("shoppingCart");
  return cart ? JSON.parse(cart) : [];
}


function saveCart(cart) {
  localStorage.setItem("shoppingCart", JSON.stringify(cart));
  renderCart(); 
}


function addToCart(productId, title, price) {
  const cart = getCart();
  const existingItemIndex = cart.findIndex((item) => item.id === productId);

  if (existingItemIndex > -1) {
   
    cart[existingItemIndex].quantity += 1;
  } else {
    
    cart.push({ id: productId, title, price, quantity: 1 });
  }

  saveCart(cart);
  alert(`${title} added to cart!`);
}


function removeFromCart(productId) {
  let cart = getCart();
  const existingItemIndex = cart.findIndex((item) => item.id === productId);

  if (existingItemIndex > -1) {
    if (cart[existingItemIndex].quantity > 1) {
      cart[existingItemIndex].quantity -= 1;
    } else {
      
      cart.splice(existingItemIndex, 1);
    }
  }

  saveCart(cart);
}


function clearCart() {
  saveCart([]); 
  alert("Cart cleared!");
}


function renderCart() {
  const cartItemsList = document.getElementById("cartItemsList");
  const cart = getCart();
  cartItemsList.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartItemsList.innerHTML = "<p>Your cart is empty.</p>";
    document.getElementById("cartTotal").innerText = "Total: $0.00";
    return;
  }

  cart.forEach((item) => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;
    const itemDiv = document.createElement("div");
    itemDiv.innerHTML = `
                    <span>${item.title} (x${
      item.quantity
    }) - $${itemTotal.toFixed(2)}</span>
                    <button class="remove-from-cart" onclick="removeFromCart('${
                      item.id
                    }')">Remove One</button>
                `;
    cartItemsList.appendChild(itemDiv);
  });

  document.getElementById("cartTotal").innerText = `Total: $${total.toFixed(
    2
  )}`;
}


document.addEventListener("DOMContentLoaded", renderCart);
