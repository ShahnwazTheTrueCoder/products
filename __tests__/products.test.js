const request = require('supertest');
const app = require('../index'); // No longer need server
const { resetProducts } = require('../src/data/inMemoryStore');

// No more fs or path needed

beforeEach(() => {
    // Reset the in-memory store before each test
    resetProducts();
});

// No afterAll needed as there's no server to close

describe('Products API', () => {
    it('GET /products --> should return all products', async () => {
        const response = await request(app).get('/products');
        expect(response.statusCode).toBe(200);
        // The file now loads 100 initial products
        expect(response.body.length).toBe(100);
    });

    it('GET /products/:id --> should return a single product', async () => {
        const response = await request(app).get('/products/1');
        expect(response.statusCode).toBe(200);
        expect(response.body.name).toBe('Laptop');
    });

    it('GET /products/:id --> should return 404 for non-existent product', async () => {
        const response = await request(app).get('/products/999'); // Use an ID that won't exist
        expect(response.statusCode).toBe(404);
    });

    it('POST /products --> should create a new product', async () => {
        const initialProducts = await request(app).get('/products');
        const initialLength = initialProducts.body.length;

        const newProduct = { name: 'Keyboard', price: 100, categoryId: 1 };
        const response = await request(app)
            .post('/products')
            .send(newProduct);

        expect(response.statusCode).toBe(201);
        expect(response.body.name).toBe('Keyboard');
        expect(response.body.id).toBeDefined();

        // Verify the product was actually added
        const finalProducts = await request(app).get('/products');
        expect(finalProducts.body.length).toBe(initialLength + 1);
    });

    it('PUT /products/:id --> should update a product', async () => {
        const updatedData = { price: 1300 };
        const response = await request(app)
            .put('/products/1')
            .send(updatedData);

        expect(response.statusCode).toBe(200);
        expect(response.body.price).toBe(1300);
    });

    it('PUT /products/:id --> should return 404 for non-existent product', async () => {
        const updatedData = { price: 1300 };
        const response = await request(app)
            .put('/products/999')
            .send(updatedData);

        expect(response.statusCode).toBe(404);
    });

    it('DELETE /products/:id --> should delete a product', async () => {
        const initialProducts = await request(app).get('/products');
        const initialLength = initialProducts.body.length;
        
        const response = await request(app).delete('/products/2');
        expect(response.statusCode).toBe(204);

        // Verify the product was actually deleted
        const finalProducts = await request(app).get('/products');
        expect(finalProducts.body.length).toBe(initialLength - 1);
    });

    it('DELETE /products/:id --> should return 404 for non-existent product', async () => {
        const response = await request(app).delete('/products/999');
        expect(response.statusCode).toBe(404);
    });
});
