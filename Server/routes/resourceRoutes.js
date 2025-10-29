const express = require('express');
const router = express.Router();
const { getResources, addResource, updateResource, deleteResource } = require('../controllers/resourceController');

// GET all resources
router.get('/', getResources);

// POST a new resource
router.post('/', addResource);

// PUT (update) a resource by ID
router.put('/:id', updateResource);

// DELETE a resource by ID
router.delete('/:id', deleteResource);

module.exports = router;
