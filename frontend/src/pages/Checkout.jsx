import React, { useContext, useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { createOrder } from '../api/orderService';

const Checkout = () => {
    
    const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart, getCartCount } = useContext(CartContext);
    const navigate = useNavigate();
    
    
    const [formData, setFormData] = useState({
        fullName: '', phone: '', email: '', province: '', ward: '', address: '',
        vat: false, notes: '', termsAccepted: false
    });

    const [provinces, setProvinces] = useState([]);
    const [districts, setDistricts] = useState([]);
    const [wards, setWards] = useState([]);

    const [selectedProvinceCode, setSelectedProvinceCode] = useState('');
    const [selectedDistrictCode, setSelectedDistrictCode] = useState('');
    const [selectedDistrictName, setSelectedDistrictName] = useState('');
    const [selectedWardName, setSelectedWardName] = useState('');

    useEffect(() => {
        const fetchProvinces = async () => {
            try {
                const response = await fetch('https://provinces.open-api.vn/api/?depth=1');
                const data = await response.json();
                setProvinces(data);
            } catch (error) {
                console.error("Lỗi fetch tỉnh thành:", error);
            }
        };
        fetchProvinces();
    }, []);

    const handleProvinceChange = async (e) => {
        const pCode = e.target.value;
        setSelectedProvinceCode(pCode);
        
        setSelectedDistrictCode('');
        setSelectedDistrictName('');
        setSelectedWardName('');
        setDistricts([]);
        setWards([]);

        if (!pCode) {
            setFormData(prev => ({ ...prev, province: '', ward: '' }));
            return;
        }

        const provinceObj = provinces.find(p => String(p.code) === String(pCode));
        const provinceName = provinceObj ? provinceObj.name : '';
        setFormData(prev => ({ ...prev, province: provinceName, ward: '' }));

        try {
            const response = await fetch(`https://provinces.open-api.vn/api/p/${pCode}?depth=2`);
            const data = await response.json();
            setDistricts(data.districts || []);
        } catch (error) {
            console.error("Lỗi fetch quận huyện:", error);
        }
    };

    const handleDistrictChange = async (e) => {
        const dCode = e.target.value;
        setSelectedDistrictCode(dCode);
        
        setSelectedWardName('');
        setWards([]);

        if (!dCode) {
            setSelectedDistrictName('');
            setFormData(prev => ({ ...prev, ward: '' }));
            return;
        }

        const districtObj = districts.find(d => String(d.code) === String(dCode));
        const districtName = districtObj ? districtObj.name : '';
        setSelectedDistrictName(districtName);
        setFormData(prev => ({ ...prev, ward: '' }));

        try {
            const response = await fetch(`https://provinces.open-api.vn/api/d/${dCode}?depth=2`);
            const data = await response.json();
            setWards(data.wards || []);
        } catch (error) {
            console.error("Lỗi fetch phường xã:", error);
        }
    };

    const handleWardChange = (e) => {
        const wName = e.target.value;
        setSelectedWardName(wName);
        
        if (!wName) {
            setFormData(prev => ({ ...prev, ward: '' }));
        } else {
            setFormData(prev => ({ ...prev, ward: `${wName}, ${selectedDistrictName}` }));
        }
    };

    const subTotal = getCartTotal();
    const vatAmount = subTotal * 0.08;
    const total = subTotal + vatAmount;

    const handleChange = (e) => {
        const value = e.target.type === 'checkbox' || e.target.type === 'radio' ? e.target.checked : e.target.value;
        setFormData({ ...formData, [e.target.name]: value });
    };

    const handleOrder = async (e) => {
        e.preventDefault();
        if (!formData.termsAccepted) return alert("Vui lòng đồng ý điều khoản!");
        if (cartItems.length === 0) return alert("Giỏ hàng trống!");

        const orderData = {
            customerInfo: formData,
            items: cartItems.map(item => ({
                productId: item._id,
                name: item.name,
                sku: item.sku,
                quantity: item.quantity,
                price: item.salePrice || item.originalPrice,
                image: item.images[0],
                onModel: item.sku.includes('HPP') ? 'GiftPack' : 'Gift'
            })),
            subTotal, vatAmount, total
        };

        try {

            const savedOrder = await createOrder(orderData);
            clearCart();

            navigate('/dat-hang-thanh-cong', { state: savedOrder });
        } catch (error) {
            alert("Lỗi đặt hàng: " + error.message);
        }
    };

    if (cartItems.length === 0) {
        return (
            <div className="flex justify-center bg-[#fff8f1] min-h-[60vh] py-16">
                <div className="text-center bg-white p-12 rounded-2xl shadow-sm border border-gray-100">
                    <i className="fa-solid fa-cart-arrow-down text-6xl text-gray-300 mb-4"></i>
                    <h2 className="text-2xl font-bold mb-4">Chưa có sản phẩm nào trong giỏ hàng.</h2>
                    <Link to="/" className="bg-[#a88148] text-white px-8 py-3 rounded-full uppercase font-bold hover:bg-[#8e6c3a]">Quay lại cửa hàng</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="flex justify-center bg-[#fff8f1] min-h-screen py-10">
            <div className="w-300 flex flex-col lg:flex-row gap-10 px-4">


                <div className="w-full lg:w-7/12">
                    <h2 className="text-xl font-bold mb-6 text-gray-800">Thông tin thanh toán</h2>
                    <form id="checkout-form" onSubmit={handleOrder} className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 space-y-5">

                        <div>
                            <label className="block text-sm font-semibold mb-2">Họ và tên <span className="text-red-500">*</span></label>
                            <input type="text" name="fullName" required onChange={handleChange} placeholder="Nhập họ và tên" className="w-full p-3 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#a88148]" />
                        </div>

                        <div className="grid grid-cols-2 gap-5">
                            <div>
                                <label className="block text-sm font-semibold mb-2">Số điện thoại <span className="text-red-500">*</span></label>
                                <input type="tel" name="phone" required onChange={handleChange} placeholder="Nhập số điện thoại" className="w-full p-3 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#a88148]" />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold mb-2">Địa chỉ email <span className="text-red-500">*</span></label>
                                <input type="email" name="email" required onChange={handleChange} placeholder="Nhập địa chỉ email" className="w-full p-3 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#a88148]" />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                            <div>
                                <label className="block text-sm font-semibold mb-2">Tỉnh/Thành phố <span className="text-red-500">*</span></label>
                                <select 
                                    name="province" 
                                    required 
                                    value={selectedProvinceCode} 
                                    onChange={handleProvinceChange} 
                                    className="w-full p-3 border rounded-lg text-gray-600 focus:outline-none focus:ring-1 focus:ring-[#a88148]"
                                >
                                    <option value="">Chọn Tỉnh/Thành phố</option>
                                    {provinces.map(p => (
                                        <option key={p.code} value={p.code}>{p.name}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold mb-2">Quận/Huyện <span className="text-red-500">*</span></label>
                                <select 
                                    name="district" 
                                    required 
                                    value={selectedDistrictCode} 
                                    onChange={handleDistrictChange} 
                                    className="w-full p-3 border rounded-lg text-gray-600 focus:outline-none focus:ring-1 focus:ring-[#a88148]"
                                    disabled={!selectedProvinceCode}
                                >
                                    <option value="">Chọn Quận/Huyện</option>
                                    {districts.map(d => (
                                        <option key={d.code} value={d.code}>{d.name}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold mb-2">Phường/Xã <span className="text-red-500">*</span></label>
                                <select 
                                    name="ward" 
                                    required 
                                    value={selectedWardName} 
                                    onChange={handleWardChange} 
                                    className="w-full p-3 border rounded-lg text-gray-600 focus:outline-none focus:ring-1 focus:ring-[#a88148]"
                                    disabled={!selectedDistrictCode}
                                >
                                    <option value="">Chọn Phường/Xã</option>
                                    {wards.map(w => (
                                        <option key={w.code} value={w.name}>{w.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold mb-2">Địa chỉ <span className="text-red-500">*</span></label>
                            <input type="text" name="address" required onChange={handleChange} placeholder="Nhập địa chỉ cụ thể. Số nhà, tên đường..." className="w-full p-3 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#a88148]" />
                        </div>

                        <div className="bg-gray-50 p-4 rounded-lg flex gap-6 border">
                            <label className="flex items-center cursor-pointer">
                                <input type="radio" name="vat" checked={!formData.vat} onChange={() => setFormData({ ...formData, vat: false })} className="mr-2 w-4 h-4 text-[#a88148]" />
                                KHÔNG xuất hoá đơn VAT
                            </label>
                            <label className="flex items-center cursor-pointer">
                                <input type="radio" name="vat" checked={formData.vat} onChange={() => setFormData({ ...formData, vat: true })} className="mr-2 w-4 h-4 text-[#a88148]" />
                                Có xuất hoá đơn VAT
                            </label>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold mb-2">Ghi chú đơn hàng (tuỳ chọn)</label>
                            <textarea name="notes" onChange={handleChange} rows="3" placeholder="Ghi chú về đơn hàng, ví dụ: thời gian hay chỉ dẫn địa điểm giao hàng chi tiết hơn." className="w-full p-3 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#a88148]"></textarea>
                        </div>
                    </form>
                </div>


                <div className="w-full lg:w-5/12">
                    <div className="flex justify-between items-center mb-6">
                        <Link to="/" className="text-gray-500 hover:text-[#a88148] text-sm"><i className="fa-solid fa-angle-left mr-2"></i> Mua thêm sản phẩm khác</Link>
                        <span className="text-sm font-medium">Giỏ hàng của bạn</span>
                    </div>

                    <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">

                        <div className="space-y-6 mb-6 pb-6 border-b">
                            {cartItems.map(item => (
                                <div key={item._id} className="flex gap-4 items-center">
                                    <img src={`http://localhost:3000${item.images[0]}`} alt={item.name} className="w-20 h-20 object-cover rounded-lg border" />
                                    <div className="flex-1">
                                        <h4 className="text-sm font-bold text-gray-800 leading-tight mb-2">{item.name} {item.sku}</h4>
                                        <button onClick={() => removeFromCart(item._id)} className="text-gray-400 hover:text-red-500"><i className="fa-regular fa-trash-can"></i></button>
                                    </div>
                                    <div className="flex flex-col items-end gap-2">
                                        <span className="font-bold text-gray-600">{(item.salePrice || item.originalPrice).toLocaleString('vi-VN')} ₫</span>
                                        <div className="flex border rounded-md">
                                            <button type="button" onClick={() => updateQuantity(item._id, -1)} className="px-3 py-1 hover:bg-gray-100 text-gray-500">-</button>
                                            <span className="px-3 py-1 border-x text-sm flex items-center">{item.quantity}</span>
                                            <button type="button" onClick={() => updateQuantity(item._id, 1)} className="px-3 py-1 hover:bg-gray-100 text-gray-500">+</button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>




                        <div className="space-y-4 text-sm text-gray-600 mb-6">
                            <div className="flex justify-between"><span>Tạm tính ({getCartCount()} sản phẩm):</span><span className="font-medium text-gray-800">{subTotal.toLocaleString('vi-VN')} ₫</span></div>
                            <div className="flex justify-between"><span>Vận chuyển</span><span className="font-medium text-gray-800">Giao hàng miễn phí</span></div>
                            <div className="flex justify-between font-bold text-gray-800"><span>VAT (8%):</span><span>{vatAmount.toLocaleString('vi-VN')} ₫</span></div>
                            <div className="flex justify-between items-center pt-4 border-t">
                                <span className="font-bold text-gray-800 text-base">Tổng:</span>
                                <span className="text-[#cc3333] font-bold text-3xl">{total.toLocaleString('vi-VN')} ₫</span>
                            </div>
                        </div>


                        <div className="bg-gray-50 p-4 border rounded-lg mb-6 text-sm text-gray-600">
                            <p className="font-bold text-gray-800 mb-2">Trả tiền mặt khi nhận hàng</p>
                            <p className="bg-gray-200/50 p-3 rounded text-gray-500">Nhận hàng và trả tiền mặt trực tiếp cho nhân viên giao hàng</p>
                        </div>

                        <label className="flex items-start cursor-pointer text-sm mb-6 text-gray-600">
                            <input type="checkbox" name="termsAccepted" onChange={handleChange} className="mt-1 mr-3 text-[#a88148]" />
                            <span>Tôi đã đọc và đồng ý với <span className="font-bold text-gray-800">điều khoản và điều kiện</span> của website <span className="text-red-500">*</span></span>
                        </label>

                        <button form="checkout-form" type="submit" className="w-full bg-[#6c8c6c] hover:bg-[#5a7a5a] transition-colors text-white py-4 rounded-lg font-bold tracking-wide text-lg shadow-md">
                            ĐẶT HÀNG
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;