// ── Helpers (provided — do not modify) ──────────────────────────────────────
//
// These four functions manage the loading indicator and error panel in index.html.
// Read them now so you know what they do — you will call them in Tasks 3–5.

function showLoading() {
  document.getElementById('loading').style.display = 'flex';
}

function hideLoading() {
  document.getElementById('loading').style.display = 'none';
}

function showError(message) {
  const errorEl  = document.getElementById('error');
  const messageEl = document.getElementById('error-message');
  errorEl.style.display  = 'block';
  messageEl.textContent  = message;
}

function hideError() {
  const errorEl  = document.getElementById('error');
  const messageEl = document.getElementById('error-message');
  errorEl.style.display  = 'none';
  messageEl.textContent  = '';
}


// ── Task 1 – fetchProducts ──────────────────────────────────────────────────────

async function fetchProducts() {
    const response = await fetch('https://dummyjson.com/products');

    if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();

    return data.products;
}
  // Your code should:
  //   1. Call fetch() with the URL above, using await
  //   2. Check response.ok — fetch() does NOT throw on 404 or 500, only on
  //      network failures. If response.ok is false, throw a new Error that
  //      includes response.status in the message
  //   3. Call .json() on the response to parse the body, using await again and store //      it in a local variable data
  //   4. Return the resulting array products from the local variable data 



// ── Task 2 – displayProducts ────────────────────────────────────────────────────

function displayProducts(Products) {
    const container = document.getElementById('Product-list');

    container.innerHTML = '';

    Products.forEach(function(Product) {
        const card = document.createElement('div');

        card.className = 'Product-card';

        card.innerHTML = `
            <h3>${Product.title}</h3>
            <p>${Product.category}</p>
        `;

        container.appendChild(card);
    });
}


// ── Tasks 3–5 – loadProducts ────────────────────────────────────────────────────

async function loadProducts() {
  // TODO Task 3: call fetchProducts() and pass the result to displayProducts()
  //
  // TODO Task 4: wrap everything in a try/catch block.
  //              In the catch block, call showError() with a friendly message —
  //              do not show the raw error object to the product.
  //
  // TODO Task 5: call showLoading() before the try block.
  //              Add a finally block that calls hideLoading().
}


// ── Initialisation ───────────────────────────────────────────────────────────

// TODO Task 3: call loadProducts() here so it runs when the page loads.



fetchProducts().then(products => {
    console.log('Fetched Products:', products);
});
