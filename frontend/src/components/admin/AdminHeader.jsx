import React from 'react'
import { Link } from 'react-router-dom'

const AdminHeader = () => {
    return (
        <div className='bg-linear-to-r from-brand-dark-red to-brand-light-red h-13 flex justify-center'>
            <div className='w-290 flex items-center'>
                <div className='flex gap-10'>
                    <Link to='/' className='uppercase text-brand-yellow font-medium hover:text-white transition-colors'>
                        <span className='pr-1.5'>
                            <i className="fa-solid fa-house"></i>
                        </span>
                        trang chủ
                    </Link>
                    <Link to='/admin' className='uppercase text-brand-yellow font-medium hover:text-white transition-colors'>
                        <span className='pr-1.5'>
                            <i className="fa-solid fa-gauge"></i>
                        </span>
                        trang quản trị
                    </Link>
                    <Link to='/admin/orders' className='uppercase text-brand-yellow font-medium hover:text-white transition-colors'>
                        <span className='pr-1.5'>
                            <i className="fa-solid fa-clipboard-list"></i>
                        </span>
                        đơn hàng
                    </Link>

                    <Link to='/admin/qua-tet-admin' className='uppercase text-brand-yellow font-medium hover:text-white transition-colors'>
                        <span className='pr-1.5'>
                            <i className="fa-solid fa-gift"></i>
                        </span>
                        quà tết
                    </Link>
                    <Link to='/admin/gio-qua-tet-admin' className='uppercase text-brand-yellow font-medium hover:text-white transition-colors'>
                        <span className='pr-1.5'>
                            <i className="fa-solid fa-box-open"></i>
                        </span>
                        giỏ quà tết
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default AdminHeader