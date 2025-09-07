const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Item = require('../models/Item');

router.get('/', async (req, res) => {
  try {
    const { category, minPrice, maxPrice } = req.query;
    let filter = {};
    if (category) filter.category = category;
    if (minPrice || maxPrice) filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);

    const items = await Item.find(filter);
    res.json(items);
  } catch (err) {
    console.log(err);
    res.status(500).send('Server error');
  }
});

// Create item
router.post('/', auth, async (req, res) => {
  try {
    const { name, price, category, description } = req.body;
    const newItem = new Item({ name, price, category, description });
    await newItem.save();
    res.json(newItem);
  } catch (err) {
    console.log(err);
    res.status(500).send('Server error');
  }
});

// Update item
router.put('/:id', auth, async (req, res) => {
  try {
    const item = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(item);
  } catch (err) {
    console.log(err);
    res.status(500).send('Server error');
  }
});

// Delete item
router.delete('/:id', auth, async (req, res) => {
  try {
    await Item.findByIdAndDelete(req.params.id);
    res.json({ message: 'Item deleted' });
  } catch (err) {
    console.log(err);
    res.status(500).send('Server error');
  }
});

module.exports = router;
