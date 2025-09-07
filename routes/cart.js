const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Cart = require('../models/Cart');

// Get user's cart
router.get('/', auth, async (req, res) => {
  let cart = await Cart.findOne({ userId: req.user.id }).populate('items.itemId');
  if(!cart) cart = { items: [] };
  res.json(cart);
});

// Add item to cart
router.post('/add', auth, async (req, res) => {
  const { itemId, quantity } = req.body;
  let cart = await Cart.findOne({ userId: req.user.id });
  if(!cart) {
    cart = new Cart({ userId: req.user.id, items: [{ itemId, quantity }] });
  } else {
    const index = cart.items.findIndex(i => i.itemId.toString() === itemId);
    if(index > -1) cart.items[index].quantity += quantity;
    else cart.items.push({ itemId, quantity });
  }
  await cart.save();
  res.json(cart);
});

// Remove item from cart
router.post('/remove', auth, async (req, res) => {
  const { itemId } = req.body;
  let cart = await Cart.findOne({ userId: req.user.id });
  if(cart) {
    cart.items = cart.items.filter(i => i.itemId.toString() !== itemId);
    await cart.save();
  }
  res.json(cart);
});

module.exports = router;
