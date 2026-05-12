const AdoptionRequest = require('../models/AdoptionRequest');
const Pet = require('../models/Pet');

exports.createRequest = async (req, res) => {
  try {
    const { petId, message } = req.body;
    const request = new AdoptionRequest({ pet: petId, user: req.user.id, message });
    await request.save();
    res.status(201).json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllRequests = async (req, res) => {
  try {
    const requests = await AdoptionRequest.find().populate('pet').populate('user', '-password').sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getUserRequests = async (req, res) => {
  try {
    const requests = await AdoptionRequest.find({ user: req.user.id }).populate('pet').sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateRequestStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const request = await AdoptionRequest.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!request) return res.status(404).json({ message: 'Request not found' });

    if (status === 'approved') {
      await Pet.findByIdAndUpdate(request.pet, { status: 'adopted' });
    }
    res.json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
