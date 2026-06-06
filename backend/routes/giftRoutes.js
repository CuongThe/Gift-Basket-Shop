const express = require("express")
const router = express.Router()
const giftController = require("../controllers/giftController")
const multer = require("multer");
const authMiddleware = require("../middleware/authMiddleware");

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'public/uploads/')
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
        cb(null, uniqueSuffix + '-' + file.originalname)
    }
});
const upload = multer({ storage: storage });

router.get("/gifts", giftController.getAllGift);
router.post("/gifts", authMiddleware, upload.single("images"), giftController.createGift);

router.get("/gifts/hidden", authMiddleware, giftController.getHiddenGift); 
router.get("/gifts/sku/:sku", giftController.getGiftBySku);

router.get("/gifts/:id", giftController.getGiftById);
router.put("/gifts/:id", authMiddleware, upload.single("images"), giftController.updateGift);
router.patch("/gifts/:id/soft-delete", authMiddleware, giftController.softDeleteGift);
router.patch("/gifts/:id/restore", authMiddleware, giftController.restoreGift);
router.delete("/gifts/:id", authMiddleware, giftController.hardDeleteGift);

module.exports = router