import Banner from "../components/Banner"
import ListContent1 from "../components/ListContent1"
import ListContent2 from "../components/ListContent2"
import Title from "../components/Title"
import WhyChoose from "../components/WhyChoose"

const Home = () => {
    return (
        <>
          <Banner />
            <div className="flex justify-center bg-[#fff8f1] pb-12">
                <div className="w-290 space-y-16">

                    <div>
                        <Title data={{ sub_title: "Khuyến mãi từ happybox", title: "flash sale", after_title: "Quà tặng Lễ, Tết và Sự kiện, quà tặng ngoại nhập và đặc sản" }} />
                        <ListContent1 />
                    </div>

                    <div>
                        <Title data={{ sub_title: "Quà tết Happybox", title: "HỘP QUÀ TẾT CAO CẤP", after_title: "Hộp quà tặng Happybox được lựa chọn từ những sản phẩm cao cấp, chất lượng thượng hạng." }} />
                        
                        <ListContent2 type="gift" /> 
                    </div>

                    <div>
                        <Title data={{ sub_title: "Quà tết Happybox", title: "GIỎ QUÀ TẾT CAO CẤP", after_title: "Những giỏ quà tặng cao cấp thương hiệu Happybox luôn chứa đựng những điều đặc biệt." }} />
                        
                        <ListContent2 type="pack" /> 
                    </div>
                </div>
            </div>
            <WhyChoose />
        </>
    )
}

export default Home;