const express = require('express');
const cors = require('cors');
const app = express();
const port = 3002;

app.use(cors());
app.use(express.json());

// Import routes
const productsRouter = require('./routes/products');

app.use('/api/products', productsRouter);

app.get('/', (req, res) => {
  res.send('Welcome to the E-Commerce API');
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
