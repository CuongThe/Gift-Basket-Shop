import React, { useState, useEffect } from 'react';
import ItemContent2 from "./ItemContent2";
import { getAllGift } from '../api/giftService';
import { getAllGiftPack } from '../api/giftPackService';
import { Link } from 'react-router-dom';

const ListContent2 = ({ type }) => {
    const [items, setItems] = useState([]);
    const [currentPage, setCurrentPage] = useState(0);
    const itemsPerPage = 12;

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = type === 'gift' ? await getAllGift() : await getAllGiftPack();
                setItems(data);
            } catch (error) {
                console.error("Lỗi tải dữ liệu:", error);
            }
        };
        fetchData();
    }, [type]);


    const totalPages = Math.ceil(items.length / itemsPerPage);
    const startIndex = currentPage * itemsPerPage;
    const currentItems = items.slice(startIndex, startIndex + itemsPerPage);

    const nextSlide = () => {
        if (currentPage < totalPages - 1) setCurrentPage(prev => prev + 1);
    };

    const prevSlide = () => {
        if (currentPage > 0) setCurrentPage(prev => prev - 1);
    };

    const redirectLink = type === 'gift' ? '/qua-tet' : '/gio-qua-tet';

    return (
        <div className='flex items-center flex-col relative w-full'>

            {currentPage > 0 && (
                <button onClick={prevSlide} className='absolute top-1/2 -left-16 -translate-y-1/2 text-4xl text-gray-400 hover:text-[#a88148] transition-colors'>
                    <i className="fa-solid fa-angle-left"></i>
                </button>
            )}


            <div key={currentPage} className='grid grid-cols-4 gap-8 w-full min-h-100'>

                {currentItems.map((item, index) => (
                    <div
                        key={item._id}
                        className="animate-zoom-in"
                        style={{ animationDelay: `${index * 0.05}s` }}
                    >
                        <ItemContent2 item={item} />
                    </div>
                ))}
            </div>


            {currentPage < totalPages - 1 && (
                <button onClick={nextSlide} className='absolute top-1/2 -right-16 -translate-y-1/2 text-4xl text-gray-400 hover:text-[#a88148] transition-colors'>
                    <i className="fa-solid fa-angle-right"></i>
                </button>
            )}

            <Link to={redirectLink}>
                <button className="uppercase font-medium bg-[#cc3333] hover:bg-[#a62525] transition-colors rounded-full text-white px-10 py-3 mt-10">
                    Xem tất cả
                </button>
            </Link>
        </div>
    )
}

export default ListContent2;