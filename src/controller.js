const db = require('./db');


//create item
async function createItem(req, res, next) {
    try {
        const { name, description } = req.body;
        const item = await db.one('INSERT INTO items(name, description) VALUES($1, $2) RETURNING *', [name, description]);
        res.status(201).json(item);
    } catch (error) {
        next(error);
    }
}

//update item
async function updateItem(req, res, next) {
    try {
        const { id, name, description } = req.body;
        const item = await db.one('UPDATE items SET name = $1, description = $2 WHERE id = $3 RETURNING *', [name, description, id]);
        res.status(200).json(item);
    } catch (error) {
        next(error);
    }
}

// delete item
async function deleteItem(req, res, next) {
    try {
        const { id } = req.params;
        await db.none('DELETE FROM items WHERE id = $1', [id]);
        res.status(204).send();
    } catch (error) {
        next(error);
    }
}

// get item or all items
async function getItem(req, res, next) {
    try {
        const { id } = req.params;
        const item = await db.one('SELECT * FROM items WHERE id = $1', [id]);
        res.status(200).json(item);
    } catch (error) {
        next(error);
    }
}

async function getItems(req, res, next) {
    try {
        const items = await db.any('SELECT * FROM items');
        res.status(200).json(items);
    } catch (error) {
        next(error);
    }
}

module.exports = {
    createItem,
    updateItem,
    deleteItem,
    getItem,
    getItems
};