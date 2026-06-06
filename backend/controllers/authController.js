const Admin = require("../models/Admin");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;
        
        const admin = await Admin.findOne({ username });
        if (!admin) return res.status(400).json({ message: "Sai tài khoản hoặc mật khẩu!" });

        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch) return res.status(400).json({ message: "Sai tài khoản hoặc mật khẩu!" });

        const token = jwt.sign(
            { id: admin._id, username: admin.username }, 
            process.env.JWT_SECRET, 
            { expiresIn: '1d' }
        );

        res.status(200).json({ message: "Đăng nhập thành công", token });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.initAdmin = async (req, res) => {
    try {
        const adminExists = await Admin.findOne({ username: "admin" });
        if (adminExists) return res.status(400).json({ message: "Admin đã tồn tại!" });

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash("123456", salt);

        const newAdmin = new Admin({ username: "admin", password: hashedPassword });
        await newAdmin.save();

        res.status(201).json({ message: "Tạo tài khoản admin/123456 thành công!" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
