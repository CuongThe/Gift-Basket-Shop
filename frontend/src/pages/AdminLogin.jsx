import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'; 

const AdminLogin = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:3000/api/auth/login', { username, password });
            localStorage.setItem('adminToken', res.data.token);
            navigate('/admin'); 
        } catch (error) {
            alert(error.response?.data?.message || "Lỗi đăng nhập");
        }
    };

    return (
        <div className="min-h-screen bg-[#fff8f1] flex items-center justify-center">
            <form onSubmit={handleLogin} className="bg-white p-10 rounded-2xl shadow-xl w-96">
                <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold text-gray-800">Đăng Nhập Quản Trị</h2>
                    <p className="text-sm text-gray-500 mt-2">Hệ thống Happybox</p>
                </div>
                <div className="space-y-5">
                    <input type="text" placeholder="Tài khoản" value={username} onChange={e => setUsername(e.target.value)} required className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a88148]"/>
                    <input type="password" placeholder="Mật khẩu" value={password} onChange={e => setPassword(e.target.value)} required className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a88148]"/>
                    <button type="submit" className="w-full bg-[#a88148] text-white py-3 rounded-lg font-bold hover:bg-[#8e6c3a]">ĐĂNG NHẬP</button>
                </div>
            </form>
        </div>
    );
};

export default AdminLogin;