const productNameInput = document.getElementById("product-name");
const productPriceInput = document.getElementById("product-price");
const addProductButton = document.getElementById("add-product");
const cart = document.getElementById("cart");
const totalPriceSpan = document.getElementById("total-price");
// const removeButton = document.getElementById("removeButton");

let cartArray = [];
let totalPrice = 0;

cart.addEventListener("click", (event) => {
	const item = event.target.closest("li");
	if (!item) return;

	const index = item.dataset.index;

	if (event.target.classList.contains("increase")) {
		cartArray[index].quantity++;
	}

	if (event.target.classList.contains("decrease")) {
		if (cartArray[index].quantity > 1) {
			cartArray[index].quantity--;
		}
	}

	if (event.target.classList.contains("removeButton")) {
		cartArray.splice(index, 1);
	}

	displayCart();
});

// add product
addProductButton.addEventListener("click", function () {
	let productName = productNameInput.value;
	let productPrice = productPriceInput.value;

	if (productName === "" || productPrice === "" || productPrice <= 0 || isNaN(productPrice)) {
		return alert("Please complete all fields properly!");
	}

	cartArray.push({
		name: productName,
		price: Number(productPrice),
		quantity: 1
	});

	productNameInput.value = "";
	productPriceInput.value = "";

	displayCart();
});

function updateTotalPrice() {
	let total = 0;

	for (let item of cartArray) {
		total += item.price * item.quantity;
	}

	totalPriceSpan.textContent = total.toFixed(2);

}

function displayCart() {
	cart.innerHTML = "";

	for (let i = 0; i < cartArray.length; i++) {
		let listItem = document.createElement("li");

		listItem.dataset.index = i;

		const subtotal = (cartArray[i].price * cartArray[i].quantity).toFixed(2);

		listItem.innerHTML = `
			<span>${cartArray[i].name} — $${cartArray[i].price}</span>

			<button class="decrease" ${cartArray[i].quantity === 1 ? "disabled" : ""}>−</button>
			<span>${cartArray[i].quantity}</span>
			<button class="increase">+</button>

			<span>Subtotal: $${subtotal}</span>

			<button class="removeButton">Remove</button>
		`;

		cart.appendChild(listItem);
	}

	updateTotalPrice();
}
