exports.getTrips = async (req, res) => {
  res.json({ message: 'Trip list endpoint' });
};

exports.createTrip = async (req, res) => {
  res.status(201).json({ message: 'Create trip endpoint' });
};
