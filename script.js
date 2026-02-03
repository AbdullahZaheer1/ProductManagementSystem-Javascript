// Add New Product
let productImage = document.querySelector('#productImage');
let productTitle = document.querySelector('#productTitle');
let productDescription = document.querySelector('#productDescription');
let productPrice = document.querySelector('#productPrice');
let AddProductBtn = document.querySelector("#AddProductBtn");
let imagePreview = document.querySelector('#imagePreview'); // Added missing element
let productsContainer = document.querySelector("#productsContainer");

// Handle image preview
productImage.addEventListener('input', function () {
    const url = this.value.trim();

    if (url) {
        imagePreview.innerHTML = `<img src="${url}" alt="Product Preview" onerror="this.onerror=null; this.parentElement.innerHTML='<span>Invalid image URL</span>'">`;
    } else {
        imagePreview.innerHTML = `<span>Image preview will appear here</span>`;
    }
});

// All Product List
let products = [
    {
        id: 1,
        Image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D",
        Title: "Watch",
        Description: "Premium watch noise-cancelling headphones with 30-hour battery life and superior sound quality.",
        Price: 10
    },
    {
        id: 2,
        Image: "https://plus.unsplash.com/premium_photo-1661769750859-64b5f1539aa8?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZHVjdCUyMGltYWdlfGVufDB8fDB8fHww",
        Title: "Smart Watch",
        Description: "Premium watch noise-cancelling headphones with 30-hour battery life and superior sound quality.",
        Price: 10
    }
];

// Initial display of products
updateProductDisplay();

// Add Product function
AddProductBtn.addEventListener("click", addProduct);

function addProduct() {
    if (productImage.value === "" || productTitle.value === "" || productDescription.value === "" || productPrice.value === "" || productPrice.value == 0) {
        alert("Please fill the required fields");
        return;
    }
    
    const newProduct = {
        id: Math.floor(Math.random() * 100000000000),
        Image: productImage.value,
        Title: productTitle.value,
        Description: productDescription.value,
        Price: Number(productPrice.value)
    };
    
    products.push(newProduct);
    
    // Clear form
    productImage.value = "";
    productTitle.value = "";
    productDescription.value = "";
    productPrice.value = "";
    imagePreview.innerHTML = `<span>Image preview will appear here</span>`;
    
    updateProductDisplay();
}

function updateProductDisplay() {
    // Clear the container first
    productsContainer.innerHTML = '';
    
    if (products.length === 0) {
        productsContainer.innerHTML = `
            <div class="empty-state" id="emptyState">
                <i class="fas fa-box-open"></i>
                <p>No products added yet. Start by adding your first product!</p>
            </div>
        `;
        document.querySelector(".product-count").innerHTML = `0 Products`;
        return;
    }
    
    // Update product count
    document.querySelector(".product-count").innerHTML = `${products.length} Products`;
    
    // Add each product to the display
    for (let i = 0; i < products.length; i++) {
        productsContainer.insertAdjacentHTML("beforeend", `
            <div class="product-card">
                <img src="${products[i].Image}" alt="${products[i].Title}" class="product-img">
                <div class="product-info">
                    <h3 class="product-title">${products[i].Title}</h3>
                    <p class="product-description">${products[i].Description}</p>
                    <div class="product-price">Price: ${products[i].Price}$</div>
                    <div class="card-footer">
                        <small>ID: ${products[i].id}</small>
                        <button class="btn btn-remove" onclick="removeProduct(${products[i].id})">
                            <i class="fas fa-trash-alt"></i> Remove
                        </button>
                    </div>
                </div>
            </div>
        `);
    }
}

// Remove Product function
function removeProduct(productId) {
    products = products.filter(product => product.id !== productId);
    updateProductDisplay();
}

// Event delegation for remove buttons (alternative approach)
productsContainer.addEventListener('click', function(event) {
    const removeBtn = event.target.closest('.btn-remove');
    if (removeBtn) {
        const productId = parseInt(removeBtn.id);
        removeProduct(productId);
    }
});