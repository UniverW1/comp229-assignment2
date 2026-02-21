const createError = require("http-errors");
const Service = require("../models/Service");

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
    const created = await Service.create(req.body);
    res.json({
      success: true,
      message: "Service added successfully.",
      data: toClient(created),
    });
  } catch (err) {
    next(err);
  }
};

exports.getAll = async (req, res, next) => {
  try {
    const list = await Service.find();
    res.json({
      success: true,
      message: "Services list retrieved successfully.",
      data: list.map(toClient),
    });
  } catch (err) {
    next(err);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const one = await Service.findById(req.params.id);
    if (!one) return next(createError(404, "Service not found"));
    res.json({
      success: true,
      message: "Service retrieved successfully.",
      data: toClient(one),
    });
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const updated = await Service.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!updated) return next(createError(404, "Service not found"));
    res.json({
      success: true,
      message: "Service updated successfully.",
    });
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const deleted = await Service.findByIdAndDelete(req.params.id);
    if (!deleted) return next(createError(404, "Service not found"));
    res.json({
      success: true,
      message: "Service removed successfully.",
    });
  } catch (err) {
    next(err);
  }
};