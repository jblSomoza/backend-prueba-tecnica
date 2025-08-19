const express = require('express');
const ctrl = require('./controller');

const router = express.Router();

router.get('/items/:id', ctrl.getItems);
router.post('/items', ctrl.createItem);
router.put('/items', ctrl.updateItem);
router.delete('/items/:id', ctrl.deleteItem);

module.exports = router;
