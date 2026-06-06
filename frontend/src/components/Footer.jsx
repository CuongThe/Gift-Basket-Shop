import React from 'react'
import Happyb from '../assets/happyb.png'
import Hotline from '../assets/hotline-footer.png'
import Payment from '../assets/payments.png'
import Check from '../assets/dathongbao-bocongthuong.png'
import Dmca from '../assets/_dmca_premi_badge_5.png'


import Right from '../assets/nenphai.png'
import Left from '../assets/nentrai.png'
import Hoatiettet from '../assets/hoatiettet.png'


const Footer = () => {
    return (
        <>
            <div className='w-full h-20 bg-gray-100' style={{backgroundImage: `url(${Hoatiettet})`}}></div>
            <div className="flex justify-center bg-[#fff8f1] relative">
                <div className="w-290">
                    <div className='pt-8 flex flex-col items-center relative'>
                        <img className='h-20' src={Happyb} alt="" />
                        <div className='flex pt-14 justify-between'>
                            <div className='w-[calc(50%-20px)]'>
                                <h1 className='text-xl mb-4'>VỀ HAPPYBOX</h1>
                                <p className='text-sm py-2'>
                                    <span className='font-bold'>Happybox </span>
                                    là thương hiệu quà tặng cao cấp của Công ty Cổ Phần Happy Century.
                                    Với kinh nghiệm nhiều năm trong lĩnh vực quà Tết, chúng tôi tự tin mang lại cho khách hàng những món quà ý nghĩa,
                                    sang trọng, đẳng cấp và chất lượng với thông điệp
                                    <span className='font-bold'> “Gắn Kết Tình Thân“</span>.
                                </p>
                                <img className='mt-10' src={Hotline} alt="" />
                            </div>
                            <div className='w-[calc(50%-20px)]'>
                                <h1 className='text-xl mb-4 font-medium'>CÔNG TY CỔ PHẦN HAPPY CENTURY </h1>
                                <p className='text-sm py-2'>
                                    <span className='mr-2 text-brand-dark-red'><i class="fa-solid fa-house"></i></span>
                                    Địa chỉ: 14/14 Đường Bàu Bàng, Phường Tân Bình, Tp HCM (Địa chỉ cũ: 14/14 Bàu Bàng, P. 13, Q. Tân Bình, Tp.HCM)
                                </p>
                                <p className='text-sm py-2'>
                                    <span className='mr-2 text-brand-dark-red'><i class="fa-solid fa-phone"></i></span>
                                    Phone:  0933 365 989 – 0912 330 360 – 0901 838 568
                                </p>
                                <p className='text-sm py-2'>
                                    <span className='mr-2 text-brand-dark-red'><i class="fa-solid fa-envelope"></i></span>
                                    Email: info@hacen.vn – info@happybox.vn
                                </p>
                                <p className='text-sm py-2'>
                                    <span className='mr-2 text-brand-dark-red'><i class="fa-solid fa-barcode"></i></span>
                                    Mã số thuế: 0317293940 – Cấp bởi: Sở Kế Hoạch và Đầu Tư TPHCM
                                </p>
                                <p className='text-sm py-2'>
                                    <span className='mr-2 text-brand-dark-red'><i class="fa-solid fa-barcode"></i></span>
                                    Giấy phép phân phối/bán buôn/bán lẻ ꓣượu số: 581/GP-SCT do Sở Công Thương TP HCM cấp ngày 10/10/2024
                                </p>
                                <p className='text-sm py-2'>
                                    <span className='mr-2 text-brand-dark-red'><i class="fa-solid fa-phone"></i></span>
                                    <span className='font-medium'>Góp ý & Khiếu nại:</span> (09:30 – 20:00) <span className='font-medium'>0901 247 868</span>
                                </p>
                                <p className='text-sm py-2'>
                                    <span className='mr-2 text-brand-dark-red'><i class="fa-solid fa-truck"></i></span>
                                    <span className='font-medium'>Giao Hàng Toàn Quốc</span>
                                </p>
                            </div>
                        </div>
                        <div className='grid grid-cols-2 mt-14 w-full'>
                            <p className='m-1 text-sm inline-block py-2 px-2 border border-brand-yellow rounded-xl'><span className='mr-2'><i class="fa-solid fa-house"></i></span> Tp Hồ Chí Minh: 14/14 Bàu Bàng, P. Tân Bình, Tp Hồ Chí Minh</p>
                            <p className='m-1 text-sm inline-block py-2 px-2 border border-brand-yellow rounded-xl'><span className='mr-2'><i class="fa-solid fa-location-dot"></i></span> Hà Nội: 50 Ngõ 2 Hoàng Quốc Việt, P. Nghĩa Đô, Tp Hà Nội</p>
                            <p className='m-1 text-sm inline-block py-2 px-2 border border-brand-yellow rounded-xl'><span className='mr-2'><i class="fa-solid fa-location-dot"></i></span> Cần Thơ: A3-18 Nguyễn Văn Lưu, KDC Nam Long, P.Cái Răng, TP.Cần Thơ</p>
                            <p className='m-1 text-sm inline-block py-2 px-2 border border-brand-yellow rounded-xl'><span className='mr-2'><i class="fa-solid fa-location-dot"></i></span> Đồng Nai: 86B Đường 2 Tháng 9, KP4, TT Trảng Bom, Đồng Nai</p>
                        </div>

                        <div className='border-3 border-brand-yellow rounded-2xl overflow-hidden mt-14'>
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15676.585403615325!2d106.644133!3d10.800101!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f89b19a5da1%3A0x5c6b0616f396c151!2zUXXDoCB04bq_dCAyMDI2IC0gSOG7mXAgcXXDoCB04bq_dCBjYW8gY-G6pXAgSGFwcHlib3g!5e0!3m2!1svi!2sus!4v1775700695382!5m2!1svi!2sus"
                                width="1160"
                                height="245"
                                style={{ border: 0 }}
                                allowfullscreen=""
                                loading="lazy"
                                referrerpolicy="no-referrer-when-downgrade">
                            </iframe>
                        </div>

                        <p className='text-sm mt-6 text-center'>
                            Tặng <span className='font-bold'>quà Tết</span> là một trong những văn hoá truyền thống của người Việt Nam mỗi dịp Tết đến Xuân về.
                            Cứ mỗi độ tiết trời giao thoa, báo hiệu một mùa Xuân mới đang sắp gõ cửa thì mỗi người hay mỗi gia đình chúng ta lại nô nức chuẩn bị
                            những phần quà Tết ý nghĩa nhất để đi biếu, gửi lời tri ân đến người thân, bạn bè. Quà tặng ngày Tết có nhiều loại, đa dạng về mẫu mã, chất lượng,…
                            Có gia đình sẽ chuẩn bị những <span className='font-bold'>giỏ quà Tết</span> hay <span className='font-bold'>hộp quà Tết</span> có thể là những hộp Yến Sào, những chai vang đắt tiền, những gói bánh kẹp nhập khẩu từ nước ngoài về.
                            Cũng có những gia đình chọn những món quà Tết là những món ăn dân dã, đặc trưng của Tết Nguyên Đán như Bánh Chưng Xanh, Bánh Tét quen thuộc hay là những giỏ mứt
                            tết thơm ngon, bổ dưỡng.. <span className='font-bold'>Happybox không bán ꓣượu cho trẻ chưa đủ tuổi vị thành niên</span>
                        </p>

                        <img src={Payment} alt="" className='my-6' />
                        <div className='flex justify-between items-center'>
                            <img src={Check} alt="" className='w-[calc(50%-10px)] object-cover h-full' />
                            <img src={Dmca} alt="" className='w-[calc(50%-10px)] object-cover h-full' />
                        </div>
                        <p className='mb-8 text-sm'>© 2023 - 2025 Happybox. All rights reserved</p>

                    </div>
                </div>
                <img className='absolute top-0 right-0' src={Right} alt="" />
                <img className='absolute bottom-0 left-0' src={Left} alt="" />
            </div>
        </>    
    )
}

export default Footer