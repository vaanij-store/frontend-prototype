document.addEventListener('DOMContentLoaded', () => {
    const products = [
        {
            name: 'Laptop Pro X',
            price: '999.00',
            image: 'https://images.unsplash.com/photo-1541807084-5c52b6023c54?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80'
        },
        {
            name: 'Wireless Headphones',
            price: '79.99',
            image: 'https://images.unsplash.com/photo-1505740420928-5e560c06a8e9?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80'
        },
        {
            name: 'Smart Watch',
            price: '129.50',
            image: 'https://images.unsplash.com/photo-1546868832-ef2895648834?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80'
        },
        {
            name: 'Gaming Mouse',
            price: '49.99',
            image: 'https://images.unsplash.com/photo-1615714349788-b0a37e5c5f8e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80'
        },
        {
            name: '4K Monitor',
            price: '299.00',
            image: 'https://images.unsplash.com/photo-1593642532454-e138e28d7904?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80'
        },
        {
            name: 'Mechanical Keyboard',
            price: '89.99',
            image: 'https://images.unsplash.com/photo-1616891007204-6f2f2f7f7f7f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80'
        }
    ];

    const productGrid = document.querySelector('.product-grid');

    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');

        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <h3 class="product-title">${product.name}</h3>
            <p class="product-price">$${product.price}</p>
            <button class="add-to-cart">Add to Cart</button>
        `;

        productGrid.appendChild(productCard);
    });
});