import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ToolBar from '../components/ToolBar';
import ItemContent2 from '../components/ItemContent2';
import { getAllGift } from '../api/giftService';
import { getAllGiftPack } from '../api/giftPackService';

const Search = () => {
    const [searchParams] = useSearchParams();
    const keyword = searchParams.get('keyword') || ''; 
    
    const [results, setResults] = useState([]);
    const [sortOption, setSortOption] = useState("default");
    const [visibleCount, setVisibleCount] = useState(12);

    const normalizeStr = (str) => {
        if (!str) return '';
        return str.normalize('NFD') 
                  .replace(/[\u0300-\u036f]/g, '') 
                  .replace(/đ/g, 'd').replace(/Đ/g, 'D') 
                  .toLowerCase();
    }

    useEffect(() => {
        const fetchSearchResults = async () => {
            try {
                const [gifts, packs] = await Promise.all([getAllGift(), getAllGiftPack()]);
                const allItems = [...gifts, ...packs];
    
                
                
                const normalizedKeyword = normalizeStr(keyword); 
                
                const searchWords = normalizedKeyword.split(' ').filter(w => w.trim() !== '');

                
                const filtered = allItems.filter(item => {
                    const normalizedName = normalizeStr(item.name);
                    const normalizedSku = normalizeStr(item.sku);

                    
                    const isMatchSku = normalizedSku.includes(normalizedKeyword.replace(/\s/g, ''));

                    
                    
                    const isMatchName = searchWords.length > 0 && searchWords.every(word => normalizedName.includes(word));

                    return isMatchName || isMatchSku;
                });
                
                setResults(filtered);
                setVisibleCount(12);
            } catch (error) {
                console.error("Lỗi tìm kiếm:", error);
            }
        };
        
        if (keyword) fetchSearchResults();
    }, [keyword]);

    
    const sortedResults = [...results].sort((a, b) => {
        const priceA = a.salePrice || a.originalPrice;
        const priceB = b.salePrice || b.originalPrice;
        
        if (sortOption === "price_asc") return priceA - priceB;
        if (sortOption === "price_desc") return priceB - priceA;
        if (sortOption === "latest") return new Date(b.createdAt) - new Date(a.createdAt);
        return 0; 
    });

    return (
        <div className="flex justify-center bg-[#fff8f1] min-h-[60vh] pb-16">
            <div className="w-290">
                <ToolBar 
                    path={`Tìm kiếm: "${keyword}"`} 
                    totalItems={results.length} 
                    visibleItems={Math.min(visibleCount, results.length)}
                    onSortChange={setSortOption} 
                />
                
                <h1 className='text-2xl font-medium mt-6 mb-8 text-[#a88148]'>
                    Kết quả tìm kiếm cho từ khóa: "{keyword}"
                </h1>
                
                {results.length === 0 ? (
                    <div className="text-center py-20 text-gray-500 bg-white rounded-2xl shadow-sm border border-gray-100">
                        <i className="fa-solid fa-magnifying-glass text-6xl mb-4 text-gray-300"></i>
                        <p className="text-xl">Rất tiếc, không tìm thấy sản phẩm nào phù hợp với từ khóa của bạn.</p>
                        <p className="text-sm mt-2">Vui lòng kiểm tra lại lỗi chính tả hoặc thử với từ khóa khác (VD: hộp quà, rượu, GQT...)</p>
                    </div>
                ) : (
                    <>
                        <div className='grid grid-cols-4 gap-8'>
                            {sortedResults.slice(0, visibleCount).map((item, index) => (
                                <div key={item._id} className="animate-zoom-in" style={{ animationDelay: `${(index % 12) * 0.05}s` }}>
                                    <ItemContent2 item={item} />
                                </div>
                            ))}
                        </div>

                        {visibleCount < results.length && (
                            <div className='flex justify-center mt-10'>
                                <button onClick={() => setVisibleCount(prev => prev + 12)} className="uppercase font-medium border-2 border-[#a88148] text-[#a88148] hover:bg-[#a88148] hover:text-white transition-colors rounded-full px-12 py-3">
                                    Tải thêm sản phẩm
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    )
}

export default Search;