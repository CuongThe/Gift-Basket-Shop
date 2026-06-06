const Gift = require("../models/Gift");

const fs = require("fs");
const path = require("path");

const generateUniqueSKU = async () => {
  const lastGift = await Gift.findOne().sort({ createdAt: -1 });

  let lastNumber = 99;

  if (lastGift && lastGift.sku) {
    const extractedNumber = parseInt(lastGift.sku.replace("HPG", ""));
    if (!isNaN(extractedNumber)) {
      lastNumber = extractedNumber;
    }
  }

  let isUnique = false;
  let nextSku = "";

  while (!isUnique) {
    lastNumber += 1;

    const numberString = String(lastNumber).padStart(3, "0");
    nextSku = `HPG${numberString}`;

    const exists = await Gift.findOne({ sku: nextSku });
    if (!exists) {
      isUnique = true;
    }
  }

  return nextSku;
};

exports.createGift = async (req, res, next) => {
  try {
    const sku = await generateUniqueSKU();

    const imagePath = req.file ? [`/uploads/${req.file.filename}`] : [];

    const newGift = new Gift({
      name: req.body.name,
      sku: sku,
      importPrice: req.body.importPrice || 0,
      originalPrice: req.body.originalPrice,
      salePrice: req.body.salePrice,
      components: req.body.components,
      stock: req.body.stock || 0,
      images: imagePath,
    });

    const saveGift = await newGift.save();
    res.status(201).json(saveGift);
  } catch (error) {
    if (error.code === 11000) {
      return res
        .status(400)
        .json({ message: "Mã SKU đã tồn tại, vui lòng thử lại!" });
    }
    res.status(400).json({ message: error.message });
  }
};

exports.getAllGift = async (req, res, next) => {
  try {
    const gifts = await Gift.find({ isDeleted: false });
    res.status(200).json(gifts);
  } catch (error) {
    next(error);
  }
};

exports.getGiftById = async (req, res, next) => {
  try {
    const gift = await Gift.findById(req.params.id);
    if (!gift) {
      return res.status(404).json({ message: "Không tìm thấy sản phẩm!" });
    }
    res.status(200).json(gift);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getHiddenGift = async (req, res, next) => {
  try {
    const hiddenGifts = await Gift.find({ isDeleted: true });
    res.status(200).json(hiddenGifts);
  } catch (error) {
    next(error);
  }
};

exports.restoreGift = async (req, res, next) => {
  try {
    const gift = await Gift.findByIdAndUpdate(
      req.params.id,
      { isDeleted: false },
      { new: true },
    );
    if (!gift)
      return res.status(404).json({ message: "Không tìm thấy sản phẩm!" });

    res.status(200).json({ message: "Đã khôi phục sản phẩm thành công!" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.updateGift = async (req, res, next) => {
  try {
    const giftId = req.params.id;

    const existingGift = await Gift.findById(giftId);
    if (!existingGift) {
      return res
        .status(404)
        .json({ message: "Không tìm thấy sản phẩm để cập nhật!" });
    }

    existingGift.name = req.body.name || existingGift.name;
    existingGift.originalPrice = req.body.originalPrice || existingGift.originalPrice;
    existingGift.salePrice = req.body.salePrice || existingGift.salePrice;
    existingGift.components = req.body.components || existingGift.components;
    if (req.body.importPrice !== undefined) existingGift.importPrice = req.body.importPrice;
    if (req.body.stock !== undefined) existingGift.stock = req.body.stock;

    if (req.file) {
      const newImagePath = `/uploads/${req.file.filename}`;
      if (existingGift.images && existingGift.images.length > 0) {
        const oldImagePath = existingGift.images[0];
        const fullOldPath = path.join(__dirname, "..", "public", oldImagePath);
        if (fs.existsSync(fullOldPath)) {
          fs.unlinkSync(fullOldPath);
          console.log("Đã xóa ảnh cũ thành công:", fullOldPath);
        }
      }
      existingGift.images = [newImagePath];
    }
    const updatedGift = await existingGift.save();
    res.status(200).json(updatedGift);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.softDeleteGift = async (req, res, next) => {
  try {
    const gift = await Gift.findByIdAndUpdate(
      req.params.id,
      { isDeleted: true },
      { new: true },
    );
    if (!gift)
      return res.status(404).json({ message: "Không tìm thấy sản phẩm!" });

    res.status(200).json({ message: "Đã đưa sản phẩm vào thùng rác!" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.hardDeleteGift = async (req, res, next) => {
  try {
    const gift = await Gift.findById(req.params.id);
    if (!gift)
      return res.status(404).json({ message: "Không tìm thấy sản phẩm!" });

    if (gift.images && gift.images.length > 0) {
      const oldImagePath = gift.images[0];
      const fullOldPath = path.join(__dirname, "..", "public", oldImagePath);

      if (fs.existsSync(fullOldPath)) {
        fs.unlinkSync(fullOldPath);
        console.log("Đã dọn dẹp ảnh bị xóa:", fullOldPath);
      }
    }

    await Gift.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Đã xóa vĩnh viễn sản phẩm và hình ảnh!" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getGiftBySku = async (req, res, next) => {
    try {
        const gift = await Gift.findOne({ sku: req.params.sku, isDeleted: false });
        if (!gift) return res.status(404).json({ message: "Không tìm thấy sản phẩm!" });
        res.status(200).json(gift);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
