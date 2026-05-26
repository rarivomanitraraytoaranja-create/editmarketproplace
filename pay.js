module.exports = (req, res) => {
  const { id, method } = req.body || {};
  res.status(200).json({ 
    number: "0348372193",
    status: "success"
  });
};