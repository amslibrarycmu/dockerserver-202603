const requireAdminLevel = (requiredLevel) => {
  return (req, res, next) => {
    if (req.user && req.user.admin_level && req.user.admin_level >= requiredLevel) {
      next();
    } else {
 
      res.status(403).json({ message: `Forbidden: Admin level ${requiredLevel} or higher required.` });
    }
  };
};

module.exports = {
  requireAdminLevel,
};
