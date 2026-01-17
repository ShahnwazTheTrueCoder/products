// src/data/inMemoryStore.js

// Load initial data from JSON files. `require` caches the file, so it's loaded once.
// Make a copy to prevent modifying the cached data directly.
let products = JSON.parse(JSON.stringify(require('../../data/products.json')));
let categories = JSON.parse(JSON.stringify(require('../../data/categories.json')));

function getProducts() {
    return products;
}

function getCategories() {
    return categories;
}

// This function is for testing purposes, to reset the data between tests.
function resetProducts() {
    products = JSON.parse(JSON.stringify(require('../../data/products.json')));
}

module.exports = {
    getProducts,
    getCategories,
    resetProducts
};
