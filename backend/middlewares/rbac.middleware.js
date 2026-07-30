const allowRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    return next();
  };
};

exports.isAdmin = allowRoles('admin');
exports.isUser = allowRoles('user', 'admin');
exports.isAgent = allowRoles('agent', 'admin');
exports.allowRoles = allowRoles;
