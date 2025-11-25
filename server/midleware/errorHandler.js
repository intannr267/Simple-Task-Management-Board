function errorHandler(err, req, res, next) {
  console.error(err);

  if (err.errors && Array.isArray(err.errors) && err.errors[0].msg) {
    return res.status(400).json({
      error: err.errors.map((e) => e.msg),
    });
  }

  if (
    err.name === "SequelizeValidationError" ||
    err.name === "SequelizeUniqueConstraintError"
  ) {
    return res.status(400).json({
      error: err.errors.map((e) => e.message),
    });
  }

  if (err.status) {
    return res.status(err.status).json({
      error: err.message,
    });
  }
  return res.status(500).json({
    error: "Internal Server Error",
  });
}

module.exports = errorHandler;
