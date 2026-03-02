const express = require('express');
const app = express();
const port = 3000;
const path = require('path');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Раздаем статические файлы
app.use('/images', express.static(path.join(__dirname, 'public/images')));
app.use('/styles', express.static(path.join(__dirname, 'styles')));
app.use(express.static(path.join(__dirname, 'public')));

let products = [
    {
        id: 1,
        name: 'Кот Обычный',
        price: 1000000,
        image: '/images/product4.jpg',
        description: 'Самый обычный кот для домашнего уюта'
    },
    {
        id: 2,
        name: 'Кот Пушистый',
        price: 2000000,
        image: '/images/product3.jpg',
        description: 'Пушистый друг с мягкой шерсткой'
    },

    {
        id: 3,
        name: 'Кот Забавный',
        price: 3000000,
        image: '/images/product2.jpg',
        description: 'Веселый кот, который поднимет настроение'
    },
    {
        id: 4,
        name: 'Кот Злой',
        price: 4000000,
        image: '/images/product1.jpg',
        description: 'Строгий охранник вашего дома'
    }
];

// Логирование запросов
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/api/products', (req, res) => {
    res.json(products);
});

app.get('/api/products/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));

    if (!product) {
        return res.status(404).json({ message: 'Товар не найден' });
    }

    res.json(product);
});

app.post('/api/products', (req, res) => {
    const { name, price, description, image } = req.body;

    if (!name || !price) {
        return res.status(400).json({ message: 'Название и цена обязательны' });
    }

    const newProduct = {
        id: Date.now(),
        name,
        price: Number(price),
        image: image || '/images/default.jpg',
        description: description || 'Новый товар'
    };

    products.push(newProduct);
    res.status(201).json(newProduct);
});

app.put('/api/products/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { name, price, description, image } = req.body;

    const productIndex = products.findIndex(p => p.id === id);

    if (productIndex === -1) {
        return res.status(404).json({ message: 'Товар не найден' });
    }

    if (!name || !price) {
        return res.status(400).json({ message: 'Название и цена обязательны' });
    }

    products[productIndex] = {
        id,
        name,
        price: Number(price),
        image: image || products[productIndex].image, // сохраняем старое изображение, если не указано новое
        description: description || products[productIndex].description
    };

    res.json(products[productIndex]);
});

app.patch('/api/products/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { name, price, description, image } = req.body;

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({ message: 'Товар не найден' });
    }

    if (name !== undefined) product.name = name;
    if (price !== undefined) product.price = Number(price);
    if (description !== undefined) product.description = description;
    if (image !== undefined) product.image = image;

    res.json(product);
});

app.delete('/api/products/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const productExists = products.some(p => p.id === id);

    if (!productExists) {
        return res.status(404).json({ message: 'Товар не найден' });
    }

    products = products.filter(p => p.id !== id);
    res.json({ message: 'Товар успешно удален' });
});

app.get('/api/stats', (req, res) => {
    if (products.length === 0) {
        return res.json({
            total: 0,
            averagePrice: 0,
            maxPrice: 0,
            minPrice: 0,
            message: 'Нет товаров'
        });
    }

    const total = products.length;
    const prices = products.map(p => p.price);
    const averagePrice = prices.reduce((a, b) => a + b, 0) / total;
    const maxPrice = Math.max(...prices);
    const minPrice = Math.min(...prices);

    const stats = {
        total,
        averagePrice: Number(averagePrice.toFixed(2)),
        maxPrice,
        minPrice
    };

    res.json(stats);
});

app.get('/api/search', (req, res) => {
    const { query, minPrice, maxPrice } = req.query;

    let filteredProducts = [...products];

    if (query) {
        filteredProducts = filteredProducts.filter(p =>
            p.name.toLowerCase().includes(query.toLowerCase()) ||
            (p.description && p.description.toLowerCase().includes(query.toLowerCase()))
        );
    }

    if (minPrice) {
        filteredProducts = filteredProducts.filter(p => p.price >= Number(minPrice));
    }

    if (maxPrice) {
        filteredProducts = filteredProducts.filter(p => p.price <= Number(maxPrice));
    }

    res.json(filteredProducts);
});

app.use((req, res) => {
    res.status(404).json({ message: 'Маршрут не найден' });
});

app.listen(port, () => {
    console.log(`Сервер запущен на http://localhost:${port}`);
    console.log(`API доступно по адресу http://localhost:${port}/api/products`);
});