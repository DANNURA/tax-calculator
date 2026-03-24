export const notFoundHandler = (_req, res) => {
  res.status(404).json({ error: "Not Found" });
};

export const errorHandler = (error, _req, res, _next) => {
  console.error(error);
  const statusCode = error.statusCode ?? 500;
  const message =
    statusCode >= 500 ? "Internal Server Error" : error.message;

  res.status(statusCode).json({ error: message });
};
