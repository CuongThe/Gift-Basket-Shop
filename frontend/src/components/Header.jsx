import React, { useState, useEffect, useContext } from 'react';
import Logo from '../assets/happybox-logo.png'
import { useNavigate } from 'react-router-dom'; 
import { CartContext } from '../context/CartContext';

const Header = () => {
    const [keyword, setKeyword] = useState(""); 
    const navigate = useNavigate(); 

    const { getCartTotal, getCartCount } = useContext(CartContext);

    
    const handleSearch = (e) => {
        if (e.key === 'Enter' && keyword.trim() !== '') {
            navigate(`/search?keyword=${encodeURIComponent(keyword.trim())}`);
        }
    }

    return (
        <div className={`bg-linear-to-r from-brand-dark-red to-brand-light-red h-23 flex justify-center sticky top-0 z-50 shadow-md`}>
            <div className='w-290 flex justify-between items-center py-2'>
                <div className='flex justify-between h-full items-center'>
                    <img src={Logo} alt="Logo" onClick={() => navigate("/")} className='h-full object-cover pr-17.5 cursor-pointer' />

                    
                    <div className="relative">
                        <input
                            type="text"
                            placeholder='Tìm kiếm sản phẩm (Enter để tìm)'
                            value={keyword}
                            onChange={(e) => setKeyword(e.target.value)}
                            onKeyDown={handleSearch}
                            className=' border border-solid rounded-full h-10 w-112.5 bg-[#f5e6d8] px-5 pr-10 focus:outline-none focus:ring-2 focus:ring-[#a88148] transition-all'
                        />
                        <i
                            onClick={() => { if (keyword.trim() !== '') navigate(`/search?keyword=${encodeURIComponent(keyword.trim())}`) }}
                            className="fa-solid fa-magnifying-glass absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer hover:text-[#a88148]"
                        ></i>
                    </div>

                </div>
                <div className='flex justify-between h-full items-center relative'>
                    
                    <p onClick={() => navigate('/tra-cuu-don-hang')}
                        className='p-2 text-2xl text-brand-yellow cursor-pointer hover:opacity-80 transition-all flex items-center border-r border-brand-yellow/30 pr-5'>
                        <i className="fa-solid fa-truck-fast"></i>
                        <span className='hidden md:block text-sm font-medium ml-2 uppercase'>Tra cứu đơn</span>
                    </p>

                    <p onClick={() => navigate('/thanh-toan')} className='p-2 pl-5 text-2xl text-brand-yellow cursor-pointer flex items-center hover:opacity-80 transition-opacity'>
                        <div className="relative">
                            <i className="fa-solid fa-bag-shopping"></i>
                            {getCartCount() > 0 && (
                                <span className="absolute -top-2 -right-3 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                                    {getCartCount()}
                                </span>
                            )}
                        </div>
                        
                        <span className='p-1 text-xl font-medium ml-2'>
                            {getCartTotal().toLocaleString('vi-VN')} ₫
                        </span>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Header;