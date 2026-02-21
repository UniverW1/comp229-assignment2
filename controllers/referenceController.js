const createError = require("http-errors");
const Reference = require("../models/Reference");

function toClient(doc) {
  if (!doc) return null;
  const obj = doc.toObject ? doc.toObject() : doc;
  obj.id = obj._id.toString();
  delete obj._id;
  delete obj.__v;
  return obj;
}

exports.add = async (req, res, next) => {
  try {
    const created = await Reference.create(req.body);
    res.json({ success: true, message: "Reference added successfully.", data: toClient(created) });
  } catch (err) { next(err); }
};

exports.getAll = async (req, res, next) => {
  try {
    const list = await Reference.find();
    res.json({ success: true, message: "References list retrieved successfully.", data: list.map(toClient) });
  } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
  try {
    const one = await Reference.findById(req.params.id);
    if (!one) return next(createError(404, "Reference not found"));
    res.json({ success: true, message: "Reference retrieved successfully.", data: toClient(one) });
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const updated = await Reference.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return next(createError(404, "Reference not found"));
    res.json({ success: true, message: "Reference updated successfully." });
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    const deleted = await Reference.findByIdAndDelete(req.params.id);
    if (!deleted) return next(createError(404, "Reference not found"));
    res.json({ success: true, message: "Reference removed successfully." });
  } catch (err) { next(err); }
};