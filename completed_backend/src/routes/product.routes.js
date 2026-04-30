const express = require('express');
const router = express.Router();

router.get('/products', (req, res) => {
  res.json([
    { id: 1, name: "Hoodie Black", price: 150000 },
    { id: 2, name: "Hoodie White", price: 170000 }
  ]);
});

module.exports = router;