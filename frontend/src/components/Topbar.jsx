
import Hotline from "../assets/hotline_head.png";

const Topbar = () => {
  return (
    <div className='bg-brand-dark-red h-10 flex justify-center'>
      <div className='w-290 flex justify-between items-center'>
        <p className='text-[14px] text-brand-yellow'>Giao hàng 4h trong nội thành Tp HCM</p>
        <img src={Hotline} alt="" className='h-full' />
      </div>
    </div>
  )
}

export default Topbar