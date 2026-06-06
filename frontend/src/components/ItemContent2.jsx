import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import fallbackImg from "../assets/hop-qua-tet.webp";
import { CartContext } from '../context/CartContext';

const ItemContent2 = ({ item }) => {
    const { addToCart, cartItems } = useContext(CartContext);
    const navigate = useNavigate();

    const imageUrl = item.images && item.images.length > 0
        ? `http://localhost:3000${item.images[0]}`
        : fallbackImg;

    const detailLink = item.sku && item.sku.includes('HPP')
        ? `/gio-qua-tet/${item.sku}`
        : `/qua-tet/${item.sku}`;

    const handleBuyNow = () => {
        const existingItem = cartItems.find(cartItem => cartItem._id === item._id);
        const currentQuantity = existingItem ? existingItem.quantity : 0;

        if (currentQuantity >= item.stock) {
            alert(`Rất tiếc! Chỉ còn ${item.stock} sản phẩm trong kho.`);
            return;
        }

        addToCart(item);
        navigate('/thanh-toan');
    }

    return (
        <div className='w-full flex flex-col h-full'>


            <Link to={detailLink} className='relative w-full aspect-square overflow-hidden rounded-md group shrink-0 block'>
                {item.salePrice && (
                    <div className='absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 z-10 rounded'>
                        SALE
                    </div>
                )}
                <img src={imageUrl} alt={item.name} className='absolute top-0 left-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105' />
            </Link>


            <Link to={detailLink} className="my-2 text-gray-800 font-medium hover:text-[#a88148] cursor-pointer line-clamp-2 grow">
                {item.name} <span className="uppercase font-bold text-gray-400 text-sm">{item.sku}</span>
            </Link>

            <div className="mb-3 min-h-8 flex items-center flex-wrap gap-x-3 shrink-0">
                {item.salePrice ? (
                    <>
                        <span className='text-gray-400 font-medium line-through text-sm'>{item.originalPrice.toLocaleString('vi-VN')} ₫</span>
                        <span className='text-red-600 font-bold text-lg'>{item.salePrice.toLocaleString('vi-VN')} ₫</span>
                    </>
                ) : (
                    <span className='text-red-600 font-bold text-lg'>{item.originalPrice.toLocaleString('vi-VN')} ₫</span>
                )}
            </div>

            <button onClick={handleBuyNow} className="bg-[#cc3333] hover:bg-[#a62525] transition-colors uppercase text-white font-semibold text-sm w-full py-2.5 rounded-lg mt-auto shrink-0">
                <span className="mr-2"><i className="fa-solid fa-bag-shopping"></i></span>
                Mua hàng
            </button>

        </div>
    )
}

export default ItemContent2;