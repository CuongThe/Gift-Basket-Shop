import Bgbanner from "../assets/bg-banner.png"
import Bgbanner1 from "../assets/bg-banner1.png"
import Den from "../assets/den.png"
import En from "../assets/en.png"
import Mai from "../assets/mai.png"
import Banner1 from "../assets/banner-qua-1.png"
import Banner2 from "../assets/banner-qua-2.png"
import Banner3 from "../assets/banner-qua-3.png"
import Text from "../assets/banner-text.png"

const Banner = () => {
  return (
        
        <div className="flex justify-center w-full h-135 animate-fade-in" style={{backgroundImage: `url(${Bgbanner})`}}>
          <div className='w-290 h-full flex bg-cover bg-no-repeat relative' style={{backgroundImage: `url(${Bgbanner1})`}}>
            
            
            <img className="absolute top-10 left-1/2 -translate-x-1/2 animate-zoom-in" src={Text} alt="" />

            
            <img className="w-1/6 absolute top-0 -left-15 animate-fade-in" style={{animationDelay: '0.3s'}} src={Den} alt="" />
            <img className="absolute -left-60 top-1/5 animate-zoom-in" style={{animationDelay: '0.5s'}} src={En} alt="" />
            <img className="absolute left-60 top-1/9 animate-fade-in" style={{animationDelay: '0.7s'}} src={Mai} alt="" />

            <img className="w-1/6 absolute top-0 -right-15 -scale-x-100 animate-fade-in" style={{animationDelay: '0.3s'}} src={Den} alt="" />
            <img className="absolute -right-60 top-1/2 -scale-x-100 animate-zoom-in" style={{animationDelay: '0.5s'}} src={En} alt="" />
            <img className="absolute right-60 top-1/9 -scale-x-100 animate-fade-in" style={{animationDelay: '0.7s'}} src={Mai} alt="" />

            
            <img className="w-1/2 bottom-0 -left-20 absolute animate-zoom-in" style={{animationDelay: '0.4s'}} src={Banner1} alt="" />
            <img className="w-1/2 bottom-0 absolute left-1/2 -translate-x-1/2 animate-zoom-in" style={{animationDelay: '0.2s'}} src={Banner2} alt="" />
            <img className="w-1/2 bottom-0 -right-20 absolute animate-zoom-in" style={{animationDelay: '0.4s'}} src={Banner3} alt="" />
          </div>
        </div>
  )
}

export default Banner;