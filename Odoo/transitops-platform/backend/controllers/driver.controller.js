exports.getDrivers = async (req, res) => {
  res.json({ message: 'Driver list endpoint' });
};

exports.createDriver = async (req, res) => {
  res.status(201).json({ message: 'Create driver endpoint' });
};
