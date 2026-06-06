const GiftPack = require("../models/GiftPack");
const fs = require("fs");
const path = require("path");

const generateUniqueSKU = async () => {
  const lastGiftPack = await GiftPack.findOne().sort({ createdAt: -1 });
  let lastNumber = 99;

  if (lastGiftPack && lastGiftPack.sku) {
    const extractedNumber = parseInt(lastGiftPack.sku.replace("HPP", "")); 
    if (!isNaN(extractedNumber)) lastNumber = extractedNumber;
  }

  let isUnique = false;
  let nextSku = "";

  while (!isUnique) {
    lastNumber += 1;
    const numberString = String(lastNumber).padStart(3, "0");
    nextSku = `HPP${numberString}`;
    const exists = await GiftPack.findOne({ sku: nextSku });
    if (!exists) isUnique = true;
  }
  return nextSku;
};

exports.createGiftPack = async (req, res, next) => {
  try {
    const sku = await generateUniqueSKU();
    const imagePath = req.file ? [`/uploads/${req.file.filename}`] : [];

    const newGiftPack = new GiftPack({
      name: req.body.name,
      sku: sku,
      importPrice: req.body.importPrice || 0,
      originalPrice: req.body.originalPrice,
      salePrice: req.body.salePrice,
      components: req.body.components,
      stock: req.body.stock || 0,
      images: imagePath,
    });

    const saveGiftPack = await newGiftPack.save();
    res.status(201).json(saveGiftPack);
  } catch (error) {
    if (error.code === 11000) return res.status(400).json({ message: "Mã SKU đã tồn tại!" });
    res.status(400).json({ message: error.message });
  }
};

exports.getAllGiftPack = async (req, res, next) => {
  try {
    const giftPacks = await GiftPack.find({ isDeleted: false });
    res.status(200).json(giftPacks);
  } catch (error) {
    next(error);
  }
};

exports.getGiftPackById = async (req, res, next) => {
  try {
    const giftPack = await GiftPack.findById(req.params.id);
    if (!giftPack) return res.status(404).json({ message: "Không tìm thấy sản phẩm!" });
    res.status(200).json(giftPack);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getHiddenGiftPack = async (req, res, next) => {
  try {
    const hiddenGiftPacks = await GiftPack.find({ isDeleted: true });
    res.status(200).json(hiddenGiftPacks);
  } catch (error) {
    next(error);
  }
};

exports.restoreGiftPack = async (req, res, next) => {
  try {
    const giftPack = await GiftPack.findByIdAndUpdate(req.params.id, { isDeleted: false }, { new: true });
    if (!giftPack) return res.status(404).json({ message: "Không tìm thấy sản phẩm!" });
    res.status(200).json({ message: "Đã khôi phục sản phẩm thành công!" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.updateGiftPack = async (req, res, next) => {
  try {
    const existingGiftPack = await GiftPack.findById(req.params.id);
    if (!existingGiftPack) return res.status(404).json({ message: "Không tìm thấy sản phẩm!" });

    existingGiftPack.name = req.body.name || existingGiftPack.name;
    existingGiftPack.originalPrice = req.body.originalPrice || existingGiftPack.originalPrice;
    existingGiftPack.salePrice = req.body.salePrice || existingGiftPack.salePrice;
    existingGiftPack.components = req.body.components || existingGiftPack.components;

    if (req.body.importPrice !== undefined) existingGiftPack.importPrice = req.body.importPrice;
    if (req.body.stock !== undefined) existingGiftPack.stock = req.body.stock;

    if (req.file) {
      const newImagePath = `/uploads/${req.file.filename}`;
      if (existingGiftPack.images && existingGiftPack.images.length > 0) {
        const oldImagePath = existingGiftPack.images[0];
        const fullOldPath = path.join(__dirname, "..", "public", oldImagePath);
        if (fs.existsSync(fullOldPath)) fs.unlinkSync(fullOldPath);
      }
      existingGiftPack.images = [newImagePath];
    }

    const updatedGiftPack = await existingGiftPack.save();
    res.status(200).json(updatedGiftPack);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.softDeleteGiftPack = async (req, res, next) => {
  try {
    const giftPack = await GiftPack.findByIdAndUpdate(req.params.id, { isDeleted: true }, { new: true });
    if (!giftPack) return res.status(404).json({ message: "Không tìm thấy sản phẩm!" });
    res.status(200).json({ message: "Đã đưa sản phẩm vào thùng rác!" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.hardDeleteGiftPack = async (req, res, next) => {
  try {
    const giftPack = await GiftPack.findById(req.params.id);
    if (!giftPack) return res.status(404).json({ message: "Không tìm thấy sản phẩm!" });

    if (giftPack.images && giftPack.images.length > 0) {
      const oldImagePath = giftPack.images[0];
      const fullOldPath = path.join(__dirname, "..", "public", oldImagePath);
      if (fs.existsSync(fullOldPath)) fs.unlinkSync(fullOldPath);
    }
    await GiftPack.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Đã xóa vĩnh viễn sản phẩm!" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getGiftPackBySku = async (req, res, next) => {
    try {
        const giftPack = await GiftPack.findOne({ sku: req.params.sku, isDeleted: false });
        if (!giftPack) return res.status(404).json({ message: "Không tìm thấy sản phẩm!" });
        res.status(200).json(giftPack);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
