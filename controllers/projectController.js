const createError = require("http-errors");
const Project = require("../models/Project");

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
    const created = await Project.create(req.body);
    res.json({ success: true, message: "Project added successfully.", data: toClient(created) });
  } catch (err) { next(err); }
};

exports.getAll = async (req, res, next) => {
  try {
    const list = await Project.find();
    res.json({ success: true, message: "Projects list retrieved successfully.", data: list.map(toClient) });
  } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
  try {
    const one = await Project.findById(req.params.id);
    if (!one) return next(createError(404, "Project not found"));
    res.json({ success: true, message: "Project retrieved successfully.", data: toClient(one) });
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const updated = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return next(createError(404, "Project not found"));
    res.json({ success: true, message: "Project updated successfully." });
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    const deleted = await Project.findByIdAndDelete(req.params.id);
    if (!deleted) return next(createError(404, "Project not found"));
    res.json({ success: true, message: "Project removed successfully." });
  } catch (err) { next(err); }
};