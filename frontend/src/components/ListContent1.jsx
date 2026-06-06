import React, { useState, useEffect } from 'react';
import ItemContent1 from './ItemContent1';
import { getAllGift } from '../api/giftService';
import { getAllGiftPack } from '../api/giftPackService';

const ListContent1 = () => {
    const [saleItems, setSaleItems] = useState([]);
    const [visibleCount, setVisibleCount] = useState(2); 

    useEffect(() => {
        const fetchSaleItems = async () => {
            try {
                
                const [gifts, packs] = await Promise.all([getAllGift(), getAllGiftPack()]);
                
                
                const saleGifts = gifts.filter(item => item.salePrice);
                const salePacks = packs.filter(item => item.salePrice);

                
                setSaleItems([...saleGifts, ...salePacks]);
            } catch (error) {
                console.error("Lỗi tải hàng Sale:", error);
            }
        };
        fetchSaleItems();
    }, []);

    const handleLoadMore = () => {
        setVisibleCount(prev => prev + 2); 
    };

    return (
        <div className='flex items-center flex-col'>
            <div className='grid grid-cols-2 gap-4 w-full'>
                {saleItems.slice(0, visibleCount).map(item => (
                    <ItemContent1 key={item._id} item={item} />
                ))}
            </div>

            {visibleCount < saleItems.length && (
                <button 
                    onClick={handleLoadMore}
                    className='mt-8 py-3 px-12 bg-[#fff8f1] hover:bg-[#f7eee5] text-[#a88148] font-bold uppercase text-sm border-2 border-[#a88148] rounded-full transition-colors'
                >
                    Tải thêm sản phẩm
                </button>
            )}
        </div>
    )
}

export default ListContent1;