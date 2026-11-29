const books = [
    {
        id: 1,
        title: "Wings of Fire",
        author: "A.P.J. Abdul Kalam",
        price: 299,
        image: "https://covers.openlibrary.org/b/isbn/9788173711466-L.jpg"
    },
    {
        id: 2,
        title: "The Guide",
        author: "R.K. Narayan",
        price: 249,
        image: "https://covers.openlibrary.org/b/isbn/9780143039648-L.jpg"
    },
    {
        id: 3,
        title: "Train to Pakistan",
        author: "Khushwant Singh",
        price: 279,
        image: "https://covers.openlibrary.org/b/isbn/9780143065883-L.jpg"
    },
    {
        id: 4,
        title: "The God of Small Things",
        author: "Arundhati Roy",
        price: 399,
        image: "https://covers.openlibrary.org/b/isbn/9780006550686-L.jpg"
    },
    
];

let cart = [];


function displayBooks() {
    const bookList = document.getElementById("book-list");

    bookList.innerHTML = books.map(book => `
        <div class="book">
            <img src="${book.image}"
                 alt="${book.name}"
                 onerror="this.src='https://placehold.co/200x280?text=Book'">

            <h3>${book.name}</h3>
            <p>Author: ${book.author}</p>
            <p class="price">₹${book.price}</p>

            <button onclick="addToCart(${book.id})">
                Add to Cart
            </button>
        </div>
    `).join("");
}


function addToCart(id) {
    let existingBook = cart.find(item => item.id === id);

    if (existingBook) {
        existingBook.quantity++;
    } else {
        cart.push({
            id: id,
            quantity: 1
        });
    }

    displayCart();
}

function displayCart() {
    const cartItems = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty!</p>";
        totalElement.innerText = 0;
        return;
    }

    let total = 0;

    cartItems.innerHTML = cart.map(item => {
        let book = books.find(b => b.id === item.id);

        total += book.price * item.quantity;

        return `
            <div class="cart-item">
                <div>
                    <h3>${book.name}</h3>
                    <p>Price: ₹${book.price}</p>
                    <p>Quantity: ${item.quantity}</p>
                    <p>Subtotal: ₹${book.price * item.quantity}</p>
                </div>

                <button onclick="removeFromCart(${book.id})">
                    Remove
                </button>
            </div>
        `;
    }).join("");

    totalElement.innerText = total;
}


function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    displayCart();
}


function clearCart() {
    cart = [];
    displayCart();
}


displayBooks();
displayCart();