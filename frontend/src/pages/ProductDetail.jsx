import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link, useLocation, useNavigate } from 'react-router-dom';
import { getGiftBySku } from '../api/giftService';
import { getGiftPackBySku } from '../api/giftPackService';
import fallbackImg from "../assets/hop-qua-tet.webp";
import FAQSection from '../components/FAQSection';
import { CartContext } from '../context/CartContext';

const ProductDetail = () => {
    const { sku } = useParams();
    const location = useLocation();
    const { addToCart } = useContext(CartContext);
    const navigate = useNavigate();


    const isGiftPack = location.pathname.includes('/gio-qua-tet');
    const categoryName = isGiftPack ? "Giỏ Quà Tết" : "Quà Tết";
    const categoryLink = isGiftPack ? "/gio-qua-tet" : "/qua-tet";

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    const handleBuyNow = () => {
        if (product.stock <= 0) {
            alert("Sản phẩm này hiện đã hết hàng!");
            return;
        }
        addToCart(product);
        navigate('/thanh-toan');
    }
    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const data = isGiftPack
                    ? await getGiftPackBySku(sku)
                    : await getGiftBySku(sku);
                setProduct(data);
            } catch (error) {
                console.error("Lỗi:", error);
                setProduct(null);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [sku, isGiftPack]);

    if (loading) return <div className="text-center py-20 text-gray-500">Đang tải thông tin sản phẩm...</div>;

    if (!product) return (
        <div className="text-center py-20 text-gray-500">
            <h2 className="text-2xl font-bold mb-4">Không tìm thấy sản phẩm</h2>
            <Link to="/" className="text-[#a88148] underline">Quay về trang chủ</Link>
        </div>
    );

    const imageUrl = product.images && product.images.length > 0
        ? `http://localhost:3000${product.images[0]}`
        : fallbackImg;

    return (
        <div className="flex justify-center bg-[#fff8f1] min-h-screen pb-16">
            <div className="w-290 mt-6">


                <div className='text-sm mb-6 text-gray-600'>
                    <Link to="/" className='hover:text-[#a88148]'><i className="fa-solid fa-house mr-2"></i>Trang chủ</Link>
                    <span className="mx-2">/</span>
                    <Link to={categoryLink} className='hover:text-[#a88148]'>{categoryName}</Link>
                    <span className="mx-2">/</span>
                    <span className='text-gray-800 font-medium'>{product.name} {product.sku}</span>
                </div>

                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-12 animate-fade-in">
                    <div className="w-full md:w-1/2">
                        <div className="relative w-full aspect-square border border-gray-200 rounded-xl overflow-hidden bg-gray-50">
                            {product.salePrice && (
                                <div className='absolute top-4 right-4 bg-red-600 text-white text-sm font-bold px-3 py-1.5 z-10 rounded'>
                                    SALE
                                </div>
                            )}
                            <img src={imageUrl} alt={product.name} className="w-full h-full object-cover animate-zoom-in" />
                        </div>
                    </div>


                    <div className="w-full md:w-1/2 flex flex-col">
                        <h1 className="text-3xl font-bold text-gray-800 mb-4 leading-tight">
                            {product.name} <span className="uppercase text-gray-500">{product.sku}</span>
                        </h1>

                        <div className="mb-6 flex items-end gap-4 border-b border-gray-100 pb-6">
                            {product.salePrice ? (
                                <>
                                    <span className="text-gray-400 font-medium line-through text-xl">{product.originalPrice.toLocaleString('vi-VN')} ₫</span>
                                    <span className="text-red-600 font-bold text-4xl">{product.salePrice.toLocaleString('vi-VN')} ₫</span>
                                </>
                            ) : (
                                <span className="text-red-600 font-bold text-4xl">{product.originalPrice.toLocaleString('vi-VN')} ₫</span>
                            )}
                        </div>


                        <div className="mb-8 grow">
                            <ul className="space-y-3">
                                {product.components && product.components.map((comp, index) => (
                                    <li key={index} className="flex items-start text-gray-700">

                                        <i className="fa-solid fa-fan text-red-600 mt-1.5 mr-3 text-xs"></i>
                                        <span className="leading-relaxed">{comp}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>


                        <div className="mt-auto pt-4">
                            {product.stock > 0 ? (
                                <p className="text-sm text-green-600 font-semibold mb-3">
                                    <i className="fa-solid fa-check-circle mr-1"></i> Còn lại {product.stock} sản phẩm trong kho
                                </p>
                            ) : (
                                <p className="text-sm text-red-600 font-semibold mb-3">
                                    <i className="fa-solid fa-times-circle mr-1"></i> Đã hết hàng
                                </p>
                            )}

                            <button
                                onClick={handleBuyNow}
                                disabled={product.stock <= 0}
                                className={`w-full py-4 rounded-xl flex flex-col items-center justify-center shadow-md transition-colors 
                                    ${product.stock > 0 ? 'bg-[#d2462b] hover:bg-[#b0351e] text-white hover:shadow-lg' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
                            >
                                <span className="font-bold text-lg tracking-wide">ĐẶT MUA GIAO TẬN NƠI</span>
                                {product.stock > 0 && <span className="text-sm font-normal opacity-90">(THANH TOÁN KHI NHẬN HÀNG)</span>}
                            </button>
                        </div>
                    </div>
                </div>

                <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
                    <FAQSection />
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;