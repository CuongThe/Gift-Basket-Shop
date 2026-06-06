import React, { useState, useEffect } from 'react';
import ToolBar from '../components/ToolBar';
import ItemContent2 from '../components/ItemContent2';
import { getAllGiftPack } from '../api/giftPackService';

const GiftPack = () => {
    const [packs, setPacks] = useState([]);
    const [visibleCount, setVisibleCount] = useState(12);
    const [sortOption, setSortOption] = useState("default");

    useEffect(() => {
        const fetchPacks = async () => {
            try {
                const data = await getAllGiftPack();
                setPacks(data);
            } catch (error) {
                console.error("Lỗi:", error);
            }
        };
        fetchPacks();
    }, []);

    const sortedPacks = [...packs].sort((a, b) => {
        const priceA = a.salePrice || a.originalPrice;
        const priceB = b.salePrice || b.originalPrice;
        
        if (sortOption === "price_asc") return priceA - priceB;
        if (sortOption === "price_desc") return priceB - priceA;
        if (sortOption === "latest") return new Date(b.createdAt) - new Date(a.createdAt);
        return 0; 
    });

    const handleLoadMore = () => setVisibleCount(prev => prev + 12);

    return (
        <div className="flex justify-center bg-[#fff8f1] pb-16">
            <div className="w-290">
                <ToolBar 
                    path="Giỏ Quà Tết" 
                    totalItems={packs.length} 
                    visibleItems={Math.min(visibleCount, packs.length)}
                    onSortChange={setSortOption} 
                />
                <h1 className='text-2xl font-medium mt-4'>Giỏ quà Tết Happybox, món quà ý nghĩa đủ đầy dịp Tết Nguyên Đán</h1>
                <p className='text-gray-600 mt-4 mb-8 leading-relaxed'>
                    <span className='font-bold'>Giỏ quà Tết</span> là một món quà vô cùng ý nghĩa và không thể nào thiếu trong dịp chào đón năm mới. Giỏ quà tết không chỉ mang ý nghĩa chúc phúc một năm mới sung túc, ấm no mà còn thể hiện sự quan tâm chân thành của người tặng. Happybox cung cấp những sản phẩm quà tết ý nghĩa, sang trọng phù hợp với nhiều đối tượng. Có thể tặng Gia đình, Người thân, Thầy cô, Bạn bè hoặc thậm chí tặng đối tác, đồng nghiệp.
                </p>
                <h2 className='text-2xl font-medium mb-6 text-[#a88148]'>Bộ sưu tập giỏ quà Tết Nguyên Đán</h2>
                
                <div className='grid grid-cols-4 gap-8'>
                    
                    {sortedPacks.slice(0, visibleCount).map((item, index) => (
                        <div key={item._id} className="animate-zoom-in" style={{ animationDelay: `${(index % 12) * 0.05}s` }}>
                            <ItemContent2 item={item} />
                        </div>
                    ))}
                </div>

                {visibleCount < packs.length && (
                    <div className='flex justify-center mt-10'>
                        <button onClick={handleLoadMore} className="uppercase font-medium border-2 border-[#a88148] text-[#a88148] hover:bg-[#a88148] hover:text-white transition-colors rounded-full px-12 py-3">
                            Tải thêm sản phẩm
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}

export default GiftPack;