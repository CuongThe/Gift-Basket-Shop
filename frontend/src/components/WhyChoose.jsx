import React from 'react'
import Bgbanner from "../assets/bg-banner.png"
import Offer from "../assets/icon-uu-dai-100x100.webp"
import Custom from "../assets/custom-100x100.webp"
import Brand from "../assets/brand-100x100.webp"
import Delivery from "../assets/delivery-truck-100x100.webp"



const WhyChoose = () => {
    return (
        <div className='pt-14 pb-14 flex flex-col items-center bg-[#fff8f1]'>
            <div className='w-full flex flex-col items-center py-8 bg-amber-200' style={{ backgroundImage: `url(${Bgbanner})` }}>
                <h1 className='mb-2 text-xl font-medium text-brand-yellow'>TẠI SAO CHỌN QUÀ TẶNG TẾT HAPPYBOX?</h1>
                <p className='text-brand-yellow'>Trên thị trường có rất nhiều thương hiệu cung cấp quà tặng Tết. Dưới đây là những lý do tại sao bạn nên chọn chúng tôi:</p>
            </div>

            <div className='w-290 flex mt-8 justify-around'>
                <div className='w-[calc(25%-20px)] flex flex-col items-center'>
                    <img className='w-1/4 mb-4 ' src={Offer} alt="" />
                    <h1 className='font-medium text-center'> 
                        NHIỀU ƯU ĐÃI HẤP DẪN
                    </h1>
                    <p className='text-sm text-center'>
                        Happybox luôn có chính sách ưu đãi hấp dẫn dành cho khách hàng lấy quà tết với số lượng lớn
                    </p>
                </div>
                <div className='w-[calc(25%-20px)] flex flex-col items-center'>
                    <img className='w-1/4 mb-4 ' src={Custom} alt="" />
                    <h1 className='font-medium text-center'> 
                        SẢN XUẤT QUÀ TẾT THEO YÊU CẦU
                    </h1>
                    <p className='text-sm text-center'>
                        Happybox tận tâm sản xuất quà tết theo yêu cầu của doanh nghiệp, cam kết về chất lượng và tiến độ hợp đồng
                    </p>
                </div>
                <div className='w-[calc(25%-20px)] flex flex-col items-center'>
                    <img className='w-1/4 mb-4 ' src={Brand} alt="" />
                    <h1 className='font-medium text-center'> 
                        IN LOGO THƯƠNG HIỆU CÔNG TY
                    </h1>
                    <p className='text-sm text-center'>
                        Happybox làm logo cho các công ty, doanh nghiệp đặt hàng với số lượng lớn, phù hợp tặng quà đối tác, khách hàng
                    </p>
                </div>
                <div className='w-[calc(25%-20px)] flex flex-col items-center'>
                    <img className='w-1/4 mb-4 ' src={Delivery} alt="" />
                    <h1 className='font-medium text-center'> 
                        GIAO HÀNG TOÀN QUỐC
                    </h1>
                    <p className='text-sm text-center'>
                        Happybox Giao hàng nhanh chóng trên Toàn quốc, đáp ứng yêu cầu khách hàng trong dịp các dịp lễ, tết..
                    </p>
                </div>
            </div>
        </div>
    )
}

export default WhyChoose