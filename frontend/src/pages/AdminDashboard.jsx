import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllGift } from '../api/giftService';
import { getAllGiftPack } from '../api/giftPackService';
import { getAllOrders } from '../api/orderService';
import {
    Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend,
    PointElement, LineElement, ArcElement
} from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, PointElement, LineElement, ArcElement);

const AdminDashboard = () => {
    const [stats, setStats] = useState({ totalGifts: 0, totalPacks: 0, totalOrders: 0, totalStock: 0 });
    const [inventoryData, setInventoryData] = useState(null);
    const [financeData, setFinanceData] = useState(null);
    const [topSellingData, setTopSellingData] = useState(null);

    useEffect(() => {
        const fetchAndProcessData = async () => {
            try {
                const [gifts, packs, orders] = await Promise.all([
                    getAllGift(), getAllGiftPack(), getAllOrders()
                ]);

                const allProducts = [...gifts, ...packs];
                const deliveredOrders = orders.filter(o => o.status === 'delivered');


                const totalStock = allProducts.reduce((sum, item) => sum + (item.stock || 0), 0);
                setStats({ totalGifts: gifts.length, totalPacks: packs.length, totalOrders: orders.length, totalStock });


                setInventoryData({
                    labels: allProducts.map(p => p.sku),
                    datasets: [{
                        label: 'Số lượng tồn kho',
                        data: allProducts.map(p => p.stock || 0),
                        backgroundColor: 'rgba(168, 129, 72, 0.7)',
                        borderRadius: 4
                    }]
                });


                const last7Days = Array.from({ length: 7 }, (_, i) => {
                    const d = new Date();
                    d.setDate(d.getDate() - i);
                    return d.toLocaleDateString('vi-VN');
                }).reverse();

                const revenueByDay = {};
                const costByDay = {};

                last7Days.forEach(day => { revenueByDay[day] = 0; costByDay[day] = 0; });

                deliveredOrders.forEach(order => {
                    const dateStr = new Date(order.createdAt).toLocaleDateString('vi-VN');
                    if (revenueByDay[dateStr] !== undefined) {
                        revenueByDay[dateStr] += order.total;

                        let orderCost = 0;
                        order.items.forEach(item => {

                            const productInfo = allProducts.find(p => p.sku === item.sku);
                            const costPrice = productInfo ? productInfo.importPrice : (item.price * 0.6);
                            orderCost += (costPrice * item.quantity);
                        });
                        costByDay[dateStr] += orderCost;
                    }
                });

                setFinanceData({
                    labels: last7Days,
                    datasets: [
                        { label: 'Doanh thu (Thu từ khách)', data: Object.values(revenueByDay), borderColor: '#a88148', backgroundColor: '#a88148', tension: 0.3, fill: false },
                        { label: 'Giá vốn (Chi nhập hàng)', data: Object.values(costByDay), borderColor: '#cc3333', backgroundColor: '#cc3333', tension: 0.3, fill: false, borderDash: [5, 5] }
                    ]
                });


                const salesCount = {};
                deliveredOrders.forEach(o => {
                    o.items.forEach(item => { salesCount[item.sku] = (salesCount[item.sku] || 0) + item.quantity; });
                });
                const topSelling = Object.entries(salesCount).sort(([, a], [, b]) => b - a).slice(0, 5);

                setTopSellingData({
                    labels: topSelling.map(item => item[0]),
                    datasets: [{
                        data: topSelling.map(item => item[1]),
                        backgroundColor: ['#a88148', '#d2462b', '#e2a356', '#4a5568', '#8ba870'],
                        hoverOffset: 4
                    }]
                });

            } catch (error) {
                console.error("Lỗi tải thống kê:", error);
            }
        };
        fetchAndProcessData();
    }, []);

    const dashboardCards = [
        { title: "Đơn Hàng", count: stats.totalOrders, link: "/admin/orders", icon: "fa-clipboard-check", color: "bg-green-500" },
        { title: "Quà Tết", count: stats.totalGifts, link: "/admin/qua-tet-admin", icon: "fa-gift", color: "bg-blue-500" },
        { title: "Giỏ Quà Tết", count: stats.totalPacks, link: "/admin/gio-qua-tet-admin", icon: "fa-box-open", color: "bg-orange-500" },
    ];

    return (
        <div className="flex justify-center p-8 bg-[#fff8f1] min-h-screen">
            <div className="w-290 space-y-8">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-800">Bảng Quản Trị Doanh Nghiệp</h1>
                    <p className="text-gray-500 mt-2">Dữ liệu phân tích tài chính dựa trên biên lợi nhuận ròng thực tế.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {dashboardCards.map((card, index) => (
                        <Link to={card.link} key={index} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition-all group flex items-center justify-between">
                            <div>
                                <p className="text-gray-500 font-medium text-sm">{card.title}</p>
                                <h2 className="text-3xl font-extrabold text-gray-800 mt-1">{card.count}</h2>
                            </div>
                            <div className={`${card.color} w-14 h-14 rounded-2xl flex items-center justify-center text-white text-xl shadow-md group-hover:scale-110 transition-transform`}>
                                <i className={`fa-solid ${card.icon}`}></i>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                        <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Dòng tiền: Doanh thu Bán hàng vs Giá vốn Nhập hàng</h3>
                        <div className="h-[300px]">
                            {financeData ? <Line data={financeData} options={{ responsive: true, maintainAspectRatio: false }} /> : <p>Đang tải dữ liệu...</p>}
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                        <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Top sản phẩm bán chạy</h3>
                        <div className="h-[300px] flex justify-center items-center">
                            {topSellingData ? <Doughnut data={topSellingData} options={{ responsive: true, maintainAspectRatio: false }} /> : <p>Chưa có dữ liệu giao hàng</p>}
                        </div>
                    </div>

                    <div className="lg:col-span-3 bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                        <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Thống kê dữ liệu tồn kho toàn bộ sản phẩm</h3>
                        <div className="h-[350px] overflow-x-auto">
                            <div className="min-w-[1000px] h-full">
                                {inventoryData ? <Bar data={inventoryData} options={{ responsive: true, maintainAspectRatio: false }} /> : <p>Đang tải dữ liệu...</p>}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;