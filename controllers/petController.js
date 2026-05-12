const Pet = require('../models/Pet');

exports.getAllPets = async (req, res) => {
  try {
    const { type, breed, age, location, status } = req.query;
    const filter = {};
    if (type) filter.type = new RegExp(type, 'i');
    if (breed) filter.breed = new RegExp(breed, 'i');
    if (age) filter.age = age;
    if (location) filter.location = new RegExp(location, 'i');
    if (status) filter.status = status;

    const pets = await Pet.find(filter).populate('addedBy', 'name').sort({ createdAt: -1 });
    res.json(pets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getPetById = async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id).populate('addedBy', 'name email');
    if (!pet) return res.status(404).json({ message: 'Pet not found' });
    res.json(pet);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createPet = async (req, res) => {
  try {
    const pet = new Pet({ ...req.body, addedBy: req.user.id });
    const savedPet = await pet.save();
    res.status(201).json(savedPet);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.updatePet = async (req, res) => {
  try {
    const pet = await Pet.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!pet) return res.status(404).json({ message: 'Pet not found' });
    res.json(pet);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deletePet = async (req, res) => {
  try {
    const pet = await Pet.findByIdAndDelete(req.params.id);
    if (!pet) return res.status(404).json({ message: 'Pet not found' });
    res.json({ message: 'Pet deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
