import tetFamilyImg from '../assets/tetgiadinh.png'
import visionImg from '../assets/sm_03.png'
import missionImg from '../assets/sm_06.webp'
import connectionImg from '../assets/ketnoi.webp'
import happyboxHistoryImg from '../assets/lichsu-happybox.webp'

const About = () => {
    return (
        <>
            <div className="flex flex-col items-center pb-16 pt-8">
                <div className="w-290 pb-10">
                    <div className='flex'>
                        <img src={tetFamilyImg} alt="" className='mr-16 p-2 bg-white border border-gray-200' />
                        <div>
                            <p className='pb-2'>Happybox là thương hiệu quà tặng thuộc sở hữu của <span className='font-medium'>công ty Cổ Phần Happy Century.
                                Happybox</span> chuyên sáng tạo và cung cấp những món quà Sang Trọng Và Đẳng Cấp dành cho các cá nhân và
                                Doanh nghiệp trong các dịp Lễ Tết và các sự kiện thường ngày.
                            </p>
                            <p className='pb-6'>Tới thời điểm hiện nay, Happybox đã cung cấp hơn 200,000 phần quà ra thị trường.
                                Phục vụ hơn 2,500 doanh nghiệp và hơn 100,000 khách hàng cá nhân với các concept ý nghĩa văn hoá – Gắn kết tình thân.
                            </p>
                            <p className='pb-2'><span className='font-medium'>Bộ sưu tập quà Tết của Happybox</span> được nghiên cứu và phát triển liên tục bởi các chuyên gia kinh nghiệm trong ngành,
                                luôn đảm bảo những sản phẩm thơm ngon, bổ dưỡng và an toàn cho sức khoẻ của mọi người.
                            </p>
                            <p className='pb-2'>Các sản phẩm nhập khẩu cao cấp, phù hợp với nhu cầu của khách hàng.</p>
                            <p className='pb-2'>Happybox cam kết giao hàng đúng mẫu mã, đúng số lượng, đúng chất lượng, đúng địa điểm và đúng thời gian.</p>
                            <p className='pb-2'>Bảo hành đổi trả 100% nếu xảy ra trường hợp không đúng theo điều khoản đã ký kết.</p>
                            <p className='pb-2'>Logo doanh nghiệp được thiết kế theo yêu cầu tại vị trí đẹp và trang trọng nhất của những món quà.</p>
                            <p className='pb-2'>Đối với logo ép nổi UV 3D thời gian đặt trước sẽ từ 2-5 ngày.</p>
                        </div>
                    </div>
                </div>

                <div className="w-187.5 pb-6">
                    <div>
                        <img src={visionImg} alt="" className='w-full pb-6' />
                        <p className='pb-6'>
                            Chúng tôi hướng đến việc trở thành điểm đến hàng đầu cho những trải nghiệm quà tặng thanh lịch và ý nghĩa nhất
                            với đa dạng mẫu mã theo từng chủ đề và ngành nghề. Tại Happybox, mỗi sản phẩm phải mang đầy đủ ý nghĩa, nơi
                            mà mỗi phần quà là một câu chuyện riêng biệt.
                        </p>
                        <p>
                            Sản phẩm quà tặng Happybox với hàng trăm mẫu mã sản phẩm mới và hàng trăm ngàn phần quà đã được trao
                            đến tận tay từng người được tặng đều đặn mỗi năm.
                        </p>
                    </div>
                    <div>
                        <img src={missionImg} alt="" className='w-full pb-6' />
                        <p className='pb-6'>
                            Sứ mệnh của Happybox là nơi kết tinh giữa xu hướng hiện đại và những giá trị tinh hoa truyền thống của Việt Nam
                            qua những món quà tặng cao cấp và ý nghĩa.
                        </p>
                        <p>
                            Happybox tạo ra những sản phẩm quà tặng không chỉ là biểu tượng của sự sang trọng và chất lượng, mà còn là
                            ngôn ngữ của tình yêu thương và tri ân. Happybox tin rằng mỗi món quà đều có thể làm cho mỗi dịp biếu tặng trở
                            nên đặc biệt hơn với nhiều kỷ niệm và giá trị. Từ đó, mang đến những giá trị tình cảm thâm giao, gắn kết giữa người
                            với người, giữa doanh nghiệp và doanh nghiệp, giữa tổ chức và tổ chức và giao thoa tất cả với nhau thành một khối.
                        </p>
                    </div>

                    <img src={connectionImg} alt="" className='my-8' />

                    <h1 className='text-xl uppercase font-medium mb-8'>
                        GIÁ TRỊ CỐT LÕI
                    </h1>
                    <p>
                        Happybox gửi gắm trong từng phần quà tặng trao đến tay đến Người nhận mang đầy đủ sự
                        <span className='uppercase font-medium'> TẬN TÂM – TẬN TÌNH – TẬN TỤY – TẬN TRÁCH NHIỆM</span>
                    </p>

                    <div className='my-10'>
                        <div className='flex items-center bg-[#991e1e] p-4  rounded-xl mb-2'>
                            <span className='opacity-90 text-gray-100'><i class="fa-solid fa-shield-halved"></i></span>
                            <p className='opacity-90 ml-4 text-gray-100'><span className='font-medium'>Tận Tâm</span> - Chúng tôi đặt trái tim của mình vào từng sản phẩm, để mỗi hộp quà mang đến trải nghiệm tận tâm và chân thành nhất.</p>
                        </div>
                        <div className='flex items-center bg-[#991e1e] p-4  rounded-xl mb-2'>
                            <span className='opacity-90 text-gray-100'><i class="fa-solid fa-shield-halved"></i></span>
                            <p className='opacity-90 ml-4 text-gray-100'><span className='font-medium'>Tận Tình</span> - Sự chăm sóc và tận tình được đặt vào từng đường nét, từng chi tiết của sản phẩm, để tạo ra những món quà không chỉ đẹp mắt mà còn đậm chất tình cảm.</p>
                        </div>
                        <div className='flex items-center bg-[#991e1e] p-4  rounded-xl mb-2'>
                            <span className='opacity-90 text-gray-100'><i class="fa-solid fa-shield-halved"></i></span>
                            <p className='opacity-90 ml-4 text-gray-100'><span className='font-medium'>Tận Tụy</span> - Trong việc nghiên cứu, phát triển sản phẩm để đảm bảo chúng luôn đáp ứng đúng nhu cầu và mong đợi của khách hàng.</p>
                        </div>
                        <div className='flex items-center bg-[#991e1e] p-4  rounded-xl mb-2'>
                            <span className='opacity-90 text-gray-100'><i class="fa-solid fa-shield-halved"></i></span>
                            <p className='opacity-90 ml-4 text-gray-100'><span className='font-medium'>Tận Trách Nhiệm</span> - Chúng tôi cam kết đảm bảo mọi sản phẩm được giao đúng chất lượng, đúng mẫu mã, và đến đúng tay người nhận.</p>
                        </div>
                    </div>

                    <h1 className='text-xl uppercase font-medium mb-8'>
                        LỊCH SỬ PHÁT TRIỂN
                    </h1>
                    <p className='mb-8'>
                        Happybox là thương hiệu Quà tặng Cao cấp và Chuyên nghiệp được khởi nghiệp từ 2019 sau khoảng thời gian cung
                        cấp quà tặng với nhiều suy tư trăn trở của đội ngũ sáng lập từ nhu cầu của Khách hàng.
                    </p>
                    <p className='mb-8'>
                        Qua quá trình phát triển, từ cửa hàng chuyên về quà tặng đến CÔNG TY TNHH SMART UP FINITY và đến năm
                        2022 sau cổ phần hoá là CÔNG TY CỔ PHẦN HAPPY CENTURY. Hệ thống thương hiệu của chúng tôi hiện nay bao
                        gồm:
                    </p>
                    <p className='pl-4 text-sm pb-4'>
                        <span className='pr-2 text-brand-light-red'>
                            <i class="fa-solid fa-chevron-right"></i>
                        </span>
                        <span className='uppercase'>HAPPYBOX – </span>
                        Quà tặng & Quà tết Cao cấp, chuyên nghiệp
                    </p>
                    <p className='pl-4 text-sm pb-4'>
                        <span className='pr-2 text-brand-light-red'>
                            <i class="fa-solid fa-chevron-right"></i>
                        </span>
                        <span className='uppercase'>VANG TỐT – </span>
                        Rượu vang & Thức uống cho sức khỏe
                    </p>
                    <p className='pl-4 text-sm pb-4'>
                        <span className='pr-2 text-brand-light-red'>
                            <i class="fa-solid fa-chevron-right"></i>
                        </span>
                        <span className='uppercase'>ANGIFT – </span>
                        Quà tặng Sức khỏe
                    </p>
                    <p className='pl-4 text-sm pb-4'>
                        <span className='pr-2 text-brand-light-red'>
                            <i class="fa-solid fa-chevron-right"></i>
                        </span>
                        <span className='uppercase'>ANNEST – </span>
                        Yến sào thượng hạng
                    </p>
                    <p className='pl-4 text-sm pb-4'>
                        <span className='pr-2 text-brand-light-red'>
                            <i class="fa-solid fa-chevron-right"></i>
                        </span>
                        <span className='uppercase'>SUFIFOODS – </span>
                        Thực phẩm dinh dưỡng & Hữu cơ
                    </p>

                    <p className='mb-6'>
                        Hiện nay, hệ thống của chúng tôi đã trải dài trên hầu hết các tỉnh thành với hơn 50 Đại lý phân phối và 3 Chi nhánh
                        chính tại TP.HCM, Thủ đô Hà nội và TP.Cần thơ.
                    </p>
                    <img src={happyboxHistoryImg} alt="" />
                </div>
            </div>
        </>
    )
}

export default About