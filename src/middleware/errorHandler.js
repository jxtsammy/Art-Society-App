export const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  if (err.code === "P2002") {
    return res.status(409).json({ error: "A record with this value already exists" });
  }
  if (err.code === "P2025") {
    return res.status(404).json({ error: "Record not found" });
  }

  res.status(500).json({ error: "Something went wrong. Please try again." });
};
