const createError = require("http-errors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

function toClient(doc) {
  if (!doc) return null;
  const obj = doc.toObject ? doc.toObject() : doc;
  obj.id = obj._id.toString();
  delete obj._id;
  delete obj.__v;
  return obj;
}

exports.signup = async (req, res, next) => {
  try {
    const { firstname, lastname, email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return next(createError(400, "Email already exists"));
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const created = await User.create({
      firstname,
      lastname,
      email,
      password: hashedPassword,
      created: new Date(),
      updated: new Date(),
    });

    res.json({
      success: true,
      message: "User registered successfully.",
      data: toClient(created),
    });
  } catch (err) {
    next(err);
  }
};

exports.signin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return next(createError(401, "Invalid email or password"));
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return next(createError(401, "Invalid email or password"));
    }

    const token = jwt.sign(
      {
        id: user._id.toString(),
        email: user.email,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      success: true,
      message: "Sign in successful.",
      token,
      data: toClient(user),
    });
  } catch (err) {
    next(err);
  }
};

exports.add = async (req, res, next) => {
  try {
    const payload = { ...req.body };

    const existingUser = await User.findOne({ email: payload.email });
    if (existingUser) {
      return next(createError(400, "Email already exists"));
    }

    payload.password = await bcrypt.hash(payload.password, 10);
    if (!payload.created) payload.created = new Date();
    if (!payload.updated) payload.updated = new Date();

    const created = await User.create(payload);

    res.json({
      success: true,
      message: "User added successfully.",
      data: toClient(created),
    });
  } catch (err) {
    next(err);
  }
};

exports.getAll = async (req, res, next) => {
  try {
    const list = await User.find();
    res.json({
      success: true,
      message: "Users list retrieved successfully.",
      data: list.map(toClient),
    });
  } catch (err) {
    next(err);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const one = await User.findById(req.params.id);
    if (!one) return next(createError(404, "User not found"));

    res.json({
      success: true,
      message: "User retrieved successfully.",
      data: toClient(one),
    });
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const payload = { ...req.body, updated: new Date() };

    if (payload.password) {
      payload.password = await bcrypt.hash(payload.password, 10);
    }

    const updated = await User.findByIdAndUpdate(req.params.id, payload, {
      new: true,
    });

    if (!updated) return next(createError(404, "User not found"));

    res.json({
      success: true,
      message: "User updated successfully.",
    });
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const deleted = await User.findByIdAndDelete(req.params.id);
    if (!deleted) return next(createError(404, "User not found"));

    res.json({
      success: true,
      message: "User removed successfully.",
    });
  } catch (err) {
    next(err);
  }
};