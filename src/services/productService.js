const { getProducts, getCategories } = require('../data/inMemoryStore');

// Service functions now operate on in-memory data

async function getAllProducts() {
    return getProducts();
}

async function getProductById(id) {
    const products = getProducts();
    return products.find(p => p.id === parseInt(id));
}

async function addProduct(productData) {
    const products = getProducts();
    const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
    const newProduct = { id: newId, ...productData };
    products.push(newProduct);
    return newProduct;
}

async function updateProduct(id, updateData) {
    const products = getProducts();
    const index = products.findIndex(p => p.id === parseInt(id));
    if (index === -1) {
        return null;
    }
    products[index] = { ...products[index], ...updateData, id: parseInt(id) };
    return products[index];
}

async function deleteProduct(id) {
    const products = getProducts();
    const index = products.findIndex(p => p.id === parseInt(id));
    if (index === -1) {
        return false; // No product was deleted
    }
    products.splice(index, 1);
    return true; // Product was deleted
}

async function getAllCategories() {
    return getCategories();
}

module.exports = {
    getAllProducts,
    getProductById,
    addProduct,
    updateProduct,
    deleteProduct,
    getAllCategories
};
