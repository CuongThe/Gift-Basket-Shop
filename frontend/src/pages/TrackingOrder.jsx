import React, { useState } from 'react';
import { trackOrder } from '../api/orderService';

const TrackingOrder = () => {
    const [orderId, setOrderId] = useState('');
    const [orderDetail, setOrderDetail] = useState(null);
    const [error, setError] = useState('');

    const statusMap = {
        pending: 'Đã nhận đơn', processing: 'Đang chuẩn bị hàng',
        shipping: 'Đang giao hàng', delivered: 'Giao hàng thành công',
        cancelled: 'Đã hủy', returned: 'Đã hoàn trả'
    };

    const handleTrack = async (e) => {
        e.preventDefault();
        setError('');
        setOrderDetail(null);

        const cleanOrderId = orderId.trim().toUpperCase();

        if (!cleanOrderId) {
            setError('Vui lòng nhập mã đơn hàng!');
            return;
        }
        try {
            const data = await trackOrder(cleanOrderId);
            setOrderDetail(data);
        } catch (err) {
            setError('Không tìm thấy mã đơn hàng này. Vui lòng kiểm tra lại!');
        }
    };

    return (
        <div className="flex justify-center bg-[#fff8f1] min-h-screen py-16 px-4">
            <div className="w-full max-w-2xl">
                <div className="text-center mb-10">
                    <h1 className="text-3xl font-bold text-gray-800">Theo dõi trạng thái đơn hàng</h1>
                    <p className="text-gray-500 mt-2">Nhập mã đơn hàng (VD: HB1001) để xem quá trình vận chuyển.</p>
                </div>

                <form onSubmit={handleTrack} className="flex gap-2 mb-10">
                    <input
                        type="text" value={orderId} onChange={(e) => setOrderId(e.target.value)}
                        placeholder="Nhập mã đơn hàng của bạn..."
                        className="flex-1 p-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#a88148]"
                        required
                    />
                    <button type="submit" className="bg-[#a88148] text-white px-8 rounded-xl font-bold hover:bg-[#8e6c3a] transition-all">
                        KIỂM TRA
                    </button>
                </form>

                {error && <div className="text-red-500 text-center bg-red-50 p-4 rounded-lg border border-red-100">{error}</div>}

                {orderDetail && (
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden animate-fade-in">
                        <div className="bg-[#a88148] p-6 text-white flex justify-between items-center">
                            <div>
                                <p className="text-sm opacity-80 uppercase">Trạng thái đơn hàng {orderDetail.orderId}</p>
                                <h2 className="text-2xl font-bold">{statusMap[orderDetail.status]}</h2>
                            </div>
                            <i className="fa-solid fa-box-open text-4xl opacity-30"></i>
                        </div>

                        <div className="p-8">
                            <h3 className="font-bold mb-4 border-b pb-2">Thông tin sản phẩm:</h3>
                            <div className="space-y-4">
                                {orderDetail.items.map((item, idx) => (
                                    <div key={idx} className="flex justify-between text-sm">
                                        <span>{item.name} <b className="ml-2">x{item.quantity}</b></span>
                                        <span className="font-bold">{(item.price * item.quantity).toLocaleString()} đ</span>
                                    </div>
                                ))}
                                <div className="border-t pt-4 flex justify-between font-bold text-lg text-red-600">
                                    <span>Tổng thanh toán:</span>
                                    <span>{orderDetail.total.toLocaleString()} đ</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TrackingOrder;