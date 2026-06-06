import React from 'react';
import { Link } from 'react-router-dom';
import fallbackImg from "../assets/hop-qua-tet.webp";

const ItemContent1 = ({ item }) => {

    const imageUrl = item.images && item.images.length > 0
        ? `http://localhost:3000${item.images[0]}`
        : fallbackImg;

    const detailLink = item.sku && item.sku.includes('HPP')
        ? `/gio-qua-tet/${item.sku}`
        : `/qua-tet/${item.sku}`;

    return (
        <div className='w-full flex border-5 rounded-2xl border-brand-light-red bg-[#f7eee5]'>

            <div className='w-1/3 p-2'>

                <Link to={detailLink} className="block w-full h-full">
                    <img src={imageUrl} alt={item.name} className='rounded-md w-full h-full object-cover transition-transform duration-300 hover:opacity-90' />
                </Link>
            </div>

            <div className='p-2 flex flex-col justify-center'>

                <Link to={detailLink} className='font-semibold text-gray-800 line-clamp-2 hover:text-[#a88148] transition-colors'>
                    {item.name} <span className="uppercase text-gray-500">({item.sku})</span>
                </Link>

                <div className='text-brand-light-red text-xs my-1'>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                </div>

                <div>
                    {item.salePrice ? (
                        <>
                            <span className='pr-3 text-gray-400 font-bold line-through text-sm'>{item.originalPrice.toLocaleString('vi-VN')} ₫</span>
                            <span className='text-brand-light-red font-bold'>{item.salePrice.toLocaleString('vi-VN')} ₫</span>
                        </>
                    ) : (
                        <span className='text-brand-light-red font-bold'>{item.originalPrice.toLocaleString('vi-VN')} ₫</span>
                    )}
                </div>
            </div>
        </div>
    )
}

export default ItemContent1;