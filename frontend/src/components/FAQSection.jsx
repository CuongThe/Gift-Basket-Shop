import React, { useState } from 'react';
import FAQimg from "../assets/cau-hoi-600x378.webp"

const FAQSection = () => {
    
    const [openIndex, setOpenIndex] = useState(0); 

    const faqs = [
        {
            question: "Happybox có hỗ trợ in logo và thiết kế quà tết theo yêu cầu không?",
            answer: "Happybox rất linh hoạt trong việc hỗ trợ in ấn logo cũng như thiết kế quà theo yêu cầu của khách hàng. Chúng tôi cam kết mang đến cho bạn những hộp quà Tết độc đáo và riêng biệt theo mong muốn, dù là doanh nghiệp hay các cá nhân, tạo nên một trải nghiệm tặng quà đặc biệt trong các dịp Lễ Tết và các Sự kiện."
        },
        {
            question: "Mua quà Tết tại Happybox có xuất hoá đơn VAT ko?",
            answer: "Happybox là thương hiệu thuộc sở hữu của Công ty Cổ phần Happy Century. Sản phẩm quà tặng do Happybox cung cấp đều đi kèm với hóa đơn VAT đầy đủ và có sẵn hợp đồng mua bán hàng hóa nếu khách hàng có nhu cầu."
        },
        {
            question: "Happybox có miễn phí vận chuyển khi mua quà Tết không?",
            answer: "Happybox luôn có chính sách vận chuyển ưu đãi cho khách hàng. Mức phí hỗ trợ tối đa cho khách là 5% tổng đơn hàng. Ngoài ra trong nội thành TP. Hồ Chí Minh, Happybox có dịch vụ giao hàng hỏa tốc trong 2 -3h (Happybox sẽ tính phí và hỗ trợ dựa theo thực tế), khách hàng có thể nhận hàng nhanh chóng không cần chờ đợi lâu."
        },
        {
            question: "Happybox có chiết khấu khi mua quà tết với số lượng lớn không?",
            answer: "Khi quý khách mua quà Tết số lượng lớn từ Happybox, chúng tôi sẽ có chính sách chiết khấu hấp dẫn. Chiết khấu cao sẽ được áp dụng khi quý khách đặt mua từ 05 phần trở lên. Chúng tôi cam kết mang lại giải pháp tiết kiệm và giá trị cho khách hàng mua sắm số lượng lớn. Để biết thêm thông tin chi tiết và nhận báo giá chiết khấu, vui lòng liên hệ với chúng tôi qua các kênh hỗ trợ khách hàng."
        },
        {
            question: "Xu hướng lựa chọn quà Tết Bính Ngọ 2026 là gì?",
            answer: "Tết Bính Ngọ 2026 đánh dấu sự trở lại mạnh mẽ của xu hướng biếu tặng tinh gọn, sang trọng và ý nghĩa. Người tiêu dùng ngày càng ưu tiên những hộp quà chất lượng cao, thiết kế tối giản nhưng tinh tế, thể hiện sự chỉn chu và đẳng cấp. Bên cạnh đó, quà tặng vì sức khỏe như yến sào, đông trùng hạ thảo, trà thảo mộc, hạt dinh dưỡng tiếp tục dẫn đầu xu hướng nhờ thông điệp chăm sóc và gắn kết yêu thương."
        }
    ];

    const toggleFAQ = (index) => {
        
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="bg-[#f8eedb] rounded-3xl p-8 md:p-10 flex flex-col md:flex-row gap-10 mt-16 mb-8 w-full">
            
            
            <div className="w-full md:w-5/12 flex flex-col">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Câu hỏi thường gặp khi mua quà Tết</h2>
                <p className="text-gray-600 text-sm leading-relaxed mb-8">
                    Các câu hỏi và Giải đáp giúp bạn lựa chọn được những phần quà ưng ý khi mua quà Tết tại <span className="font-bold text-gray-800">Happybox</span> – thương hiệu hàng đầu về quà tặng Lễ, Tết & Sự kiện tại Việt Nam
                </p>
                
                
                <div className="mt-auto flex justify-center">
                    <img src={FAQimg} alt="" />
                    
                </div>
            </div>

            
            <div className="w-full md:w-7/12 flex flex-col space-y-3">
                {faqs.map((faq, index) => {
                    const isOpen = openIndex === index;
                    
                    return (
                        <div 
                            key={index} 
                            className={`border transition-colors duration-300 rounded-lg overflow-hidden
                                ${isOpen ? 'border-gray-300 bg-white/40' : 'border-[#ebdcc4] bg-transparent hover:bg-white/20'}`}
                        >
                            
                            <button 
                                onClick={() => toggleFAQ(index)}
                                className="w-full flex items-center text-left p-4 focus:outline-none"
                            >
                                <span className="text-gray-400 font-bold mr-4 text-lg w-4 text-center">
                                    {isOpen ? '-' : '+'}
                                </span>
                                <span className={`font-semibold text-sm transition-colors ${isOpen ? 'text-gray-900' : 'text-gray-600'}`}>
                                    {faq.question}
                                </span>
                            </button>

                            
                            <div 
                                className={`grid transition-all duration-500 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                            >
                                <div className="overflow-hidden">
                                    <p className="pb-5 pr-5 pl-12 text-gray-600 text-sm leading-relaxed">
                                        {faq.answer}
                                    </p>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
            
        </div>
    );
};

export default FAQSection;