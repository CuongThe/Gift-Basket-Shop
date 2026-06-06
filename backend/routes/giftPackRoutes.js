const express = require("express");
const router = express.Router();
const giftPackController = require("../controllers/giftPackController");
const multer = require("multer");
const authMiddleware = require("../middleware/authMiddleware");

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'public/uploads/'),
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + '-' + file.originalname);
    }
});
const upload = multer({ storage: storage });

router.get("/gift-packs", giftPackController.getAllGiftPack);
router.post("/gift-packs", authMiddleware, upload.single("images"), giftPackController.createGiftPack);
router.get("/gift-packs/hidden", authMiddleware, giftPackController.getHiddenGiftPack); 
router.get("/gift-packs/sku/:sku", giftPackController.getGiftPackBySku);
router.get("/gift-packs/:id", giftPackController.getGiftPackById);
router.put("/gift-packs/:id", authMiddleware, upload.single("images"), giftPackController.updateGiftPack);
router.patch("/gift-packs/:id/soft-delete", authMiddleware, giftPackController.softDeleteGiftPack);
router.patch("/gift-packs/:id/restore", authMiddleware, giftPackController.restoreGiftPack); 
router.delete("/gift-packs/:id", authMiddleware, giftPackController.hardDeleteGiftPack);

module.exports = router;