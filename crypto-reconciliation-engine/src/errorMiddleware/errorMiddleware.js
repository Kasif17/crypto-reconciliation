const errorMiddleware = (
  err,
  req,
  res,
  next
) => {
  console.error(err);

  return res.status(500).json({
    success: false,
    message: err.message || "Server Error"
  });
};

export default errorMiddleware;