const mongoose = require("mongoose");
const Product = require("../models/Product");

const FIELDS = ["name", "description", "price", "category", "imageUrl", "stock"];
const pick = (body) =>
  Object.fromEntries(FIELDS.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));

const validId = (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(400).json({ success: false, message: "Invalid product ID" });
    return false;
  }
  return true;
};

const validate = (data, partial = false) => {
  if (!partial)
    for (const f of ["name", "price", "category"])
      if (data[f] === undefined || data[f] === "") return `${f} is required`;
  if (data.name !== undefined && (typeof data.name !== "string" || !data.name.trim()))
    return "name must be a non-empty string";
  if (data.category !== undefined && (typeof data.category !== "string" || !data.category.trim()))
    return "category must be a non-empty string";
  if (data.price !== undefined && (typeof data.price !== "number" || !(data.price >= 0)))
    return "price must be a non-negative number";
  if (data.stock !== undefined && (!Number.isInteger(data.stock) || data.stock < 0))
    return "stock must be a non-negative integer";
  return null;
};

exports.getAll = async (req, res, next) => {
  try {
    res.status(200).json(await Product.find().sort({ createdAt: 1 }));
  } catch (e) {
    next(e);
  }
};

exports.getOne = async (req, res, next) => {
  try {
    if (!validId(req, res)) return;
    const p = await Product.findById(req.params.id);
    if (!p) return res.status(404).json({ success: false, message: "Product not found" });
    res.status(200).json(p);
  } catch (e) {
    next(e);
  }
};

exports.create = async (req, res, next) => {
  try {
    const data = pick(req.body || {});
    const err = validate(data);
    if (err) return res.status(400).json({ success: false, message: err });
    res.status(201).json(await Product.create(data));
  } catch (e) {
    next(e);
  }
};

exports.update = async (req, res, next) => {
  try {
    if (!validId(req, res)) return;
    const data = pick(req.body || {});
    if (!Object.keys(data).length)
      return res.status(400).json({ success: false, message: "No valid fields to update" });
    const err = validate(data, true);
    if (err) return res.status(400).json({ success: false, message: err });
    const p = await Product.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
    if (!p) return res.status(404).json({ success: false, message: "Product not found" });
    res.status(200).json(p);
  } catch (e) {
    next(e);
  }
};

exports.remove = async (req, res, next) => {
  try {
    if (!validId(req, res)) return;
    const p = await Product.findByIdAndDelete(req.params.id);
    if (!p) return res.status(404).json({ success: false, message: "Product not found" });
    res.status(200).json({ success: true, message: "Product deleted" });
  } catch (e) {
    next(e);
  }
};
