import React from 'react';
import { useLocation, Link, Navigate } from 'react-router-dom';

const OrderSuccess = () => {
    const location = useLocation();
    const orderData = location.state;


    if (!orderData) return <Navigate to="/" />;


    const { orderId, createdAt, date, items, subTotal, vatAmount, total, customerInfo } = orderData;

    const orderDateObj = createdAt ? new Date(createdAt) : new Date();
    const formattedDate = orderDateObj.toLocaleDateString('en-GB');

    return (
        <div className="flex justify-center bg-[#f4f6f8] min-h-screen py-12 px-4">
            <div className="w-full max-w-3xl bg-white shadow-xl rounded-xl overflow-hidden border border-gray-100">


                <div className="p-8 border-b border-gray-100">
                    <div className="border-2 border-dashed border-[#8eb746] p-4 flex items-center justify-center gap-4 bg-[#8eb746]/5 rounded-lg text-[#618128] font-bold text-xl">
                        <i className="fa-solid fa-cart-check text-4xl text-[#f39c12]"></i>
                        Cảm ơn bạn. Đơn hàng của bạn đã được nhận.
                    </div>
                </div>


                <div className="px-8 py-6 text-sm text-gray-700 space-y-4">
                    <div className="flex border-b border-gray-100 pb-3"><span className="w-40 text-gray-500">Mã đơn hàng:</span><span className="font-bold text-gray-900">{orderId}</span></div>


                    <div className="flex border-b border-gray-100 pb-3"><span className="w-40 text-gray-500">Ngày:</span><span className="font-bold text-gray-900">{formattedDate}</span></div>

                    <div className="flex border-b border-gray-100 pb-3"><span className="w-40 text-gray-500">Tổng cộng:</span><span className="font-bold text-gray-900">{total.toLocaleString('vi-VN')} ₫</span></div>
                    <div className="flex border-b border-gray-100 pb-3"><span className="w-40 text-gray-500">Số điện thoại:</span><span className="font-bold text-gray-900">{customerInfo.phone}</span></div>
                    <div className="flex border-b border-gray-100 pb-3"><span className="w-40 text-gray-500">Phương thức thanh toán:</span><span className="font-bold text-gray-900">Trả tiền mặt khi nhận hàng</span></div>
                    <div className="flex pt-1"><span className="w-40 text-gray-500">Địa chỉ:</span><span className="font-bold text-gray-900">{customerInfo.address}, {customerInfo.ward}, {customerInfo.province}</span></div>
                    <div className="bg-gray-50 text-center py-3 text-gray-500 rounded border mt-4">Nhận hàng và trả tiền mặt trực tiếp cho nhân viên giao hàng</div>
                </div>


                <div className="px-8 pb-10">
                    <h3 className="text-xl font-bold mb-4 mt-6 text-gray-800">CHI TIẾT ĐƠN HÀNG</h3>
                    <table className="w-full text-left border border-gray-200">
                        <thead>
                            <tr className="bg-gray-50">
                                <th className="p-4 border-b font-bold text-gray-800">SẢN PHẨM</th>
                                <th className="p-4 border-b font-bold text-gray-800 text-right w-40">TỔNG</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            {items.map(item => (
                                <tr key={item._id} className="border-b">
                                    <td className="p-4 text-gray-700">
                                        {item.name} {item.sku} <span className="font-bold text-gray-900 ml-2">× {item.quantity}</span>
                                    </td>


                                    <td className="p-4 text-right font-bold text-gray-600">
                                        {(item.price * item.quantity).toLocaleString('vi-VN')} ₫
                                    </td>
                                </tr>
                            ))}


                            <tr className="border-b"><td className="p-4 font-bold text-gray-800 bg-gray-50/50">TỔNG SỐ PHỤ:</td><td className="p-4 text-right font-medium">{subTotal.toLocaleString('vi-VN')} ₫</td></tr>
                            <tr className="border-b"><td className="p-4 font-bold text-gray-800 bg-gray-50/50">VẬN CHUYỂN:</td><td className="p-4 text-right text-gray-500">Giao hàng miễn phí</td></tr>
                            <tr className="border-b"><td className="p-4 font-bold text-gray-800 bg-gray-50/50">VAT (8%):</td><td className="p-4 text-right font-medium">{vatAmount.toLocaleString('vi-VN')} ₫</td></tr>
                            <tr className="border-b"><td className="p-4 font-bold text-gray-800 bg-gray-50/50">PHƯƠNG THỨC THANH TOÁN:</td><td className="p-4 text-right text-gray-500">Trả tiền mặt khi nhận hàng</td></tr>
                            <tr><td className="p-4 font-bold text-gray-800 bg-gray-50/50 text-lg">TỔNG CỘNG:</td><td className="p-4 text-right font-bold text-[#cc3333] text-xl">{total.toLocaleString('vi-VN')} ₫</td></tr>
                        </tbody>
                    </table>

                    <p className="mt-8 mb-8 text-sm font-bold text-gray-700">Xuất hóa đơn VAT: <span className="font-normal text-gray-500 ml-2">{customerInfo.vat ? 'Có' : 'Không'}</span></p>

                    <div className="flex flex-col items-center">
                        <Link to="/" className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-8 py-3 rounded-md uppercase font-medium text-sm transition-colors mb-6">
                            TIẾP TỤC MUA SẮM
                        </Link>

                        <div className="flex items-center text-sm">
                            <i className="fa-solid fa-phone-volume text-4xl text-[#78a22f] mr-4"></i>
                            <div>
                                <p className="text-gray-500 mb-1">Gặp khó khăn trong vấn đề đặt hàng?</p>
                                <p><span className="text-xl font-bold text-[#78a22f]">0918 330 360</span> <span className="text-gray-500">Gọi ngay để được hỗ trợ nhanh nhất!</span></p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default OrderSuccess;