exports.getExpenseLogs = async (req, res) => {
  res.json({ message: 'Expense log list endpoint' });
};

exports.createExpenseLog = async (req, res) => {
  res.status(201).json({ message: 'Create expense log endpoint' });
};
