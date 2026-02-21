const createError = require("http-errors");
const User = require("../models/User");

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
    // created/updated 字段如果没给，就用当前时间（新手最稳）
    const payload = { ...req.body };
    if (!payload.created) payload.created = new Date();
    if (!payload.updated) payload.updated = new Date();

    const created = await User.create(payload);
    res.json({ success: true, message: "User added successfully.", data: toClient(created) });
  } catch (err) { next(err); }
};

exports.getAll = async (req, res, next) => {
  try {
    const list = await User.find();
    res.json({ success: true, message: "Users list retrieved successfully.", data: list.map(toClient) });
  } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
  try {
    const one = await User.findById(req.params.id);
    if (!one) return next(createError(404, "User not found"));
    res.json({ success: true, message: "User retrieved successfully.", data: toClient(one) });
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const payload = { ...req.body, updated: new Date() };
    const updated = await User.findByIdAndUpdate(req.params.id, payload, { new: true });
    if (!updated) return next(createError(404, "User not found"));
    res.json({ success: true, message: "User updated successfully." });
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    const deleted = await User.findByIdAndDelete(req.params.id);
    if (!deleted) return next(createError(404, "User not found"));
    res.json({ success: true, message: "User removed successfully." });
  } catch (err) { next(err); }
};