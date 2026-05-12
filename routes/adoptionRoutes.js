const express = require('express');
const router = express.Router();
const adoptionController = require('../controllers/adoptionController');
const { auth, adminAuth } = require('../middleware/auth');

router.post('/', auth, adoptionController.createRequest);
router.get('/', auth, adminAuth, adoptionController.getAllRequests);
router.get('/my-requests', auth, adoptionController.getUserRequests);
router.put('/:id', auth, adminAuth, adoptionController.updateRequestStatus);

module.exports = router;
