import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getOrderById } from '../api/orderService';

const AdminOrderDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [order, setOrder] = useState(null);

    useEffect(() => {
        const fetchOrder = async () => {
            const data = await getOrderById(id);
            setOrder(data);
        };
        fetchOrder();
    }, [id]);

    if (!order) return <div className="p-10 text-center">Đang tải chi tiết...</div>;

    return (
        <div className="flex justify-center bg-[#fff8f1] min-h-screen pb-16">
            <div className="w-290 mt-8">
                <button onClick={() => navigate(-1)} className="mb-6 text-gray-500 hover:text-gray-800">
                    <i className="fa-solid fa-arrow-left mr-2"></i>Quay lại danh sách
                </button>

                <div className="grid grid-cols-3 gap-8">
                    
                    <div className="col-span-1 space-y-6">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <h2 className="text-lg font-bold mb-4 text-[#a88148] border-b pb-2">Thông tin khách hàng</h2>
                            <div className="space-y-3 text-sm">
                                <p><b>Họ tên:</b> {order.customerInfo.fullName}</p>
                                <p><b>SĐT:</b> {order.customerInfo.phone}</p>
                                <p><b>Email:</b> {order.customerInfo.email}</p>
                                <p><b>Địa chỉ:</b> {order.customerInfo.address}, {order.customerInfo.ward}, {order.customerInfo.province}</p>
                                <p><b>Ghi chú:</b> {order.customerInfo.notes || 'Không có'}</p>
                                <p><b>Hóa đơn VAT:</b> {order.customerInfo.vat ? 'Có' : 'Không'}</p>
                            </div>
                        </div>
                    </div>

                    
                    <div className="col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold">Chi tiết đơn {order.orderId}</h2>
                            <span className="bg-gray-100 px-4 py-1 rounded-full text-sm font-bold">
                                Tổng cộng {order.items.reduce((sum, i) => sum + i.quantity, 0)} sản phẩm
                            </span>
                        </div>

                        <table className="w-full text-left mb-8">
                            <thead className="bg-gray-50 text-xs uppercase">
                                <tr>
                                    <th className="p-4">Sản phẩm</th>
                                    <th className="p-4">SKU</th>
                                    <th className="p-4 text-center">SL</th>
                                    <th className="p-4 text-right">Đơn giá</th>
                                    <th className="p-4 text-right">Thành tiền</th>
                                </tr>
                            </thead>
                            <tbody>
                                {order.items.map((item, idx) => (
                                    <tr key={idx} className="border-b text-sm">
                                        <td className="p-4 font-medium">{item.name}</td>
                                        <td className="p-4 font-mono text-gray-500">{item.sku}</td>
                                        <td className="p-4 text-center">{item.quantity}</td>
                                        <td className="p-4 text-right">{item.price.toLocaleString()} đ</td>
                                        <td className="p-4 text-right font-bold">{(item.price * item.quantity).toLocaleString()} đ</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        <div className="flex justify-end">
                            <div className="w-64 space-y-3 text-sm">
                                <div className="flex justify-between"><span>Tạm tính:</span><span>{order.subTotal.toLocaleString()} đ</span></div>
                                <div className="flex justify-between"><span>VAT (8%):</span><span>{order.vatAmount.toLocaleString()} đ</span></div>
                                <div className="flex justify-between text-xl font-bold text-red-600 border-t pt-3">
                                    <span>TỔNG CỘNG:</span><span>{order.total.toLocaleString()} đ</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminOrderDetail;