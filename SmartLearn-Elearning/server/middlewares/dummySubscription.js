export default (req, res, next) => {
  if (req.user) {
    // Ensure subscription array exists
    if (!req.user.subscription) req.user.subscription = [];

    // Add "all-access" if not already present
    if (!req.user.subscription.includes("all-access")) {
      req.user.subscription.push("all-access");
    }

    // Optional flag (just for demo right now)
    req.user._isAllAccessDemo = true;
  }

  next();
};



