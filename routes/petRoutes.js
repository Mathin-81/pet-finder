const express = require('express');
const router = express.Router();
const petController = require('../controllers/petController');
const { auth, adminAuth } = require('../middleware/auth');

router.get('/', petController.getAllPets);
router.get('/:id', petController.getPetById);
router.post('/', auth, adminAuth, petController.createPet);
router.put('/:id', auth, adminAuth, petController.updatePet);
router.delete('/:id', auth, adminAuth, petController.deletePet);

module.exports = router;
