import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllOrders, updateOrderStatus } from '../api/orderService';

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const statusMap = {
        pending: { label: 'Đã nhận', color: 'bg-yellow-100 text-yellow-700' },
        processing: { label: 'Đang chuẩn bị', color: 'bg-blue-100 text-blue-700' },
        shipping: { label: 'Đang giao', color: 'bg-purple-100 text-purple-700' },
        delivered: { label: 'Đã giao', color: 'bg-green-100 text-green-700' },
        cancelled: { label: 'Đã hủy', color: 'bg-red-100 text-red-700' },
        returned: { label: 'Hoàn trả', color: 'bg-gray-100 text-gray-700' }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        const data = await getAllOrders();
        setOrders(data);
    };

    const handleStatusChange = async (id, newStatus) => {
        try {
            await updateOrderStatus(id, newStatus);
            fetchOrders();
        } catch (error) {
            alert("Lỗi cập nhật trạng thái");
        }
    };
    return (
        <div className="flex justify-center bg-[#fff8f1] min-h-screen pb-16">
            <div className="w-290 mt-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-8">Quản lý Đơn hàng</h1>

                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="p-4 font-bold">Mã đơn</th>
                                <th className="p-4 font-bold">Khách hàng</th>
                                <th className="p-4 font-bold">Tổng tiền</th>
                                <th className="p-4 font-bold">Trạng thái</th>
                                <th className="p-4 font-bold">Hành động</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map(order => (
                                <tr key={order._id} className="border-b hover:bg-gray-50 transition-colors">

                                    <td className="p-4 font-mono font-bold">
                                        <Link to={`/admin/orders/${order._id}`} className="text-blue-600 hover:underline">
                                            {order.orderId}
                                        </Link>
                                    </td>
                                    <td className="p-4 text-sm">
                                        <p className="font-bold">{order.customerInfo.fullName}</p>
                                        <p className="text-gray-500">{order.customerInfo.phone}</p>
                                    </td>
                                    <td className="p-4 font-bold">{order.total.toLocaleString()} đ</td>
                                    <td className="p-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${statusMap[order.status].color}`}>
                                            {statusMap[order.status].label}
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        <select
                                            value={order.status}
                                            onChange={(e) => handleStatusChange(order._id, e.target.value)}
                                            className="text-xs border rounded p-1 outline-none"
                                        >
                                            {Object.keys(statusMap).map(key => (
                                                <option key={key} value={key}>{statusMap[key].label}</option>
                                            ))}
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminOrders;