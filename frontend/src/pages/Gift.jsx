import React, { useState, useEffect } from 'react';
import ToolBar from '../components/ToolBar';
import ItemContent2 from '../components/ItemContent2';
import { getAllGift } from '../api/giftService';

const Gift = () => {
    const [gifts, setGifts] = useState([]);
    const [visibleCount, setVisibleCount] = useState(12);
    const [sortOption, setSortOption] = useState("default"); 

    useEffect(() => {
        const fetchGifts = async () => {
            try {
                const data = await getAllGift();
                setGifts(data);
            } catch (error) { console.error("Lỗi:", error); }
        };
        fetchGifts();
    }, []);

    
    const sortedGifts = [...gifts].sort((a, b) => {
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
                    path="Quà Tết" 
                    totalItems={gifts.length} 
                    visibleItems={Math.min(visibleCount, gifts.length)}
                    onSortChange={setSortOption} 
                />
                
                <h1 className='text-2xl font-medium mt-4'>Quà Tết 2027 cao cấp, Hộp quà Tết đẹp tặng người thân sang trọng và ý nghĩa</h1>
                <p className='text-gray-600 mt-4 mb-8 leading-relaxed'>Tết là văn hoá truyền thống của người Việt, là dịp để gắn kết tình thân gia đình, tết 2027 còn là cơ hội để các công ty, đoàn thể quan tâm, thể hiện tình cảm của mình với đối tác, với nhân viên của mình bằng những Set quà tết, hộp quà tết ý nghĩa. Quà tết 2027 tại Happybox với thiết kế đa dạng (giỏ quà, khay quà, hộp quà Tết…) Với hơn 296+ set quà tặng vô cùng sang trọng, kết hợp hài hoà cùng những loại vang nhập khẩu thượng hạng, bánh mứt, các loại hạt dinh dưỡng cao cấp cùng dịch vụ in ấn logo theo yêu cầu tạo nên sự đặc sắc, và nét độc đáo rất riêng..</p>
                <h2 className='text-2xl font-medium mb-6 text-[#a88148]'>Bộ sưu tập hộp quà Tết Nguyên Đán</h2>
                
                <div className='grid grid-cols-4 gap-8'>
                    
                    {sortedGifts.slice(0, visibleCount).map((item, index) => (
                        <div key={item._id} className="animate-zoom-in" style={{ animationDelay: `${(index % 12) * 0.05}s` }}>
                            <ItemContent2 item={item} />
                        </div>
                    ))}
                </div>

                {visibleCount < gifts.length && (
                    <div className='flex justify-center mt-10'>
                        <button onClick={handleLoadMore} className="uppercase font-medium border-2 border-[#a88148] text-[#a88148] hover:bg-[#a88148] hover:text-white transition-colors rounded-full px-12 py-3">Tải thêm sản phẩm</button>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Gift;