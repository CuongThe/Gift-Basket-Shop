
import React, { useState } from 'react';

const Contac = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    const locations = [
        {
            title: "HAPPYBOX TP HỒ CHÍ MINH",
            address: "14/14 Đường Bàu Bàng, Phường Tân Bình, Tp HCM (Địa chỉ cũ: 14/14 Bàu Bàng, P. 13, Q. Tân Bình, Tp.HCM)",
            phone: "0906 330 360 - 0901 247 868 - 0918 330 360 (Bán lẻ)",
            email: "info@happybox.vn",
            website: "https://happybox.vn"
        },
        {
            title: "HAPPYBOX HÀ NỘI",
            address: "50 Ngõ 2 Hoàng Quốc Việt, Phường Nghĩa Đô, Quận Cầu Giấy, Hà Nội",
            phone: "0906 330 360 - 0912 330 360",
            email: "info@happybox.vn",
            website: "https://happybox.vn"
        },
        {
            title: "HAPPYBOX CẦN THƠ",
            address: "A3-18 Nguyễn Văn Lưu, KDC Nam Long, Phường Cái Răng, TP. Cần Thơ",
            phone: "0906 330 360 - 0901 247 868",
            email: "info@happybox.vn",
            website: "https://happybox.vn"
        }
    ];

    const toggleAccordion = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <>
            <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15676.585403615325!2d106.644133!3d10.800101!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f89b19a5da1%3A0x5c6b0616f396c151!2zUXXDoCB04bq_dCAyMDI2IC0gSOG7mXAgcXXDoCB04bq_dCBjYW8gY-G6pXAgSGFwcHlib3g!5e0!3m2!1svi!2sus!4v1775700695382!5m2!1svi!2sus"
                width="100%"
                height="500px"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade">
            </iframe>

            <div className="max-w-4xl mx-auto px-6 py-12">
                <div className="mb-8">
                    <p className="text-[#999999] text-xs tracking-widest uppercase mb-1 font-light">
                        Thương hiệu sở hữu thuộc Công ty cổ phần Happy Century
                    </p>
                    <div className="flex items-center gap-4">
                        <h1 className="text-2xl font-bold tracking-tight text-gray-800 uppercase shrink-0">
                            CỬA HÀNG QUÀ TẾT HAPPYBOX
                        </h1>
                        <div className="grow h-px bg-gray-200 mt-1"></div>
                    </div>
                </div>

                <div className="space-y-3 mb-12">
                    {locations.map((loc, idx) => {
                        const isOpen = activeIndex === idx;
                        return (
                            <div key={idx} className="border border-gray-200 rounded-md overflow-hidden bg-white shadow-xs">
                                <button
                                    onClick={() => toggleAccordion(idx)}
                                    className="w-full flex items-center gap-3 py-4 px-5 bg-[#fcfcfc] hover:bg-gray-50 transition-colors text-left text-gray-700 font-semibold cursor-pointer border-none outline-none"
                                >
                                    <span className="text-gray-400 w-4 text-center text-sm font-bold shrink-0">
                                        {isOpen ? (
                                            <i className="fa-solid fa-minus"></i>
                                        ) : (
                                            <i className="fa-solid fa-plus"></i>
                                        )}
                                    </span>
                                    <span className="text-gray-500 shrink-0 text-base">
                                        <i className="fa-regular fa-address-card"></i>
                                    </span>
                                    <span className="uppercase text-[13.5px] tracking-wider text-gray-600 font-bold">
                                        {loc.title}
                                    </span>
                                </button>

                                {isOpen && (
                                    <div className="p-6 bg-white border-t border-gray-100 flex flex-col gap-4 text-[13.5px] text-gray-600 animate-slide-down leading-relaxed">
                                        <div className="flex items-start gap-3">
                                            <span className="text-brand-light-red mt-0.5 w-5 text-center shrink-0 text-base">
                                                <i className="fa-solid fa-house"></i>
                                            </span>
                                            <div>
                                                <span className="font-semibold text-gray-700">Địa chỉ: </span>
                                                <span>{loc.address}</span>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <span className="text-brand-light-red mt-0.5 w-5 text-center shrink-0 text-base">
                                                <i className="fa-solid fa-phone"></i>
                                            </span>
                                            <div>
                                                <span className="font-semibold text-gray-700">Phone: </span>
                                                <a href={`tel:${loc.phone.split(' ')[0]}`} className="text-brand-light-red hover:underline font-medium">{loc.phone}</a>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <span className="text-brand-light-red mt-0.5 w-5 text-center shrink-0 text-base">
                                                <i className="fa-solid fa-envelope"></i>
                                            </span>
                                            <div>
                                                <span className="font-semibold text-gray-700">Email: </span>
                                                <a href={`mailto:${loc.email}`} className="text-brand-light-red hover:underline font-medium">{loc.email}</a>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <span className="text-brand-light-red mt-0.5 w-5 text-center shrink-0 text-base">
                                                <i className="fa-solid fa-globe"></i>
                                            </span>
                                            <div>
                                                <span className="font-semibold text-gray-700">Website: </span>
                                                <a href={loc.website} target="_blank" rel="noopener noreferrer" className="text-brand-light-red hover:underline font-medium">{loc.website}</a>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                <div className="pt-4">
                    <h2 className="text-xl font-bold text-gray-800 mb-8 uppercase tracking-wide">
                        Thông tin liên hệ
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 mb-10">
                        <div className="flex items-start gap-4">
                            <div className="text-gray-600 text-3xl mt-1 w-10 shrink-0 flex justify-center">
                                <i className="fa-regular fa-envelope"></i>
                            </div>
                            <div className="text-[13.5px] text-gray-700 space-y-1">
                                <p>
                                    <span className="font-semibold text-gray-500">Tel:</span> <a href="tel:0906330360" className="hover:text-brand-light-red">0906 330 360</a>
                                </p>
                                <p>
                                    <span className="font-semibold text-gray-500">E-Mail:</span> <a href="mailto:info@happybox.vn" className="hover:text-brand-light-red">info@happybox.vn</a>
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="text-gray-600 text-3xl mt-1 w-10 shrink-0 flex justify-center">
                                <i className="fa-regular fa-clock"></i>
                            </div>
                            <div className="text-[13.5px] text-gray-700 space-y-1">
                                <p className="font-semibold text-gray-800">Hỗ trợ khách hàng</p>
                                <p className="text-gray-500">24/7</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="text-gray-600 text-3xl mt-1 w-10 shrink-0 flex justify-center">
                                <i className="fa-regular fa-paper-plane"></i>
                            </div>
                            <div className="text-[13.5px] text-gray-700 space-y-1 leading-relaxed">
                                <p>14/14 Đường Bàu Bàng, Phường Tân Bình, Tp HCM</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="text-gray-600 text-3xl mt-1 w-10 shrink-0 flex justify-center">
                                <i className="fa-solid fa-rocket"></i>
                            </div>
                            <div className="text-[13.5px] text-gray-700 space-y-1">
                                <p className="font-semibold text-gray-800">Miễn phí giao hàng</p>
                                <p className="text-gray-500">Toàn Quốc</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 pl-14 mt-4">
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-[#3B5998] flex items-center justify-center text-white hover:scale-105 transition-transform duration-200">
                            <i className="fa-brands fa-facebook-f text-sm"></i>
                        </a>
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-[#1DA1F2] flex items-center justify-center text-white hover:scale-105 transition-transform duration-200">
                            <i className="fa-brands fa-twitter text-sm"></i>
                        </a>
                        <a href="mailto:info@happybox.vn" className="w-9 h-9 rounded-full bg-[#FF9900] flex items-center justify-center text-white hover:scale-105 transition-transform duration-200">
                            <i className="fa-solid fa-envelope text-sm"></i>
                        </a>
                        <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-[#BD081C] flex items-center justify-center text-white hover:scale-105 transition-transform duration-200">
                            <i className="fa-brands fa-pinterest-p text-sm"></i>
                        </a>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-[#0077B5] flex items-center justify-center text-white hover:scale-105 transition-transform duration-200">
                            <i className="fa-brands fa-linkedin-in text-sm"></i>
                        </a>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Contac;