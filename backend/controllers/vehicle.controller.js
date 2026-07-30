exports.getVehicles = async (req, res) => {
  res.json({ message: 'Vehicle list endpoint' });
};

exports.createVehicle = async (req, res) => {
  res.status(201).json({ message: 'Create vehicle endpoint' });
};
