import React from 'react'
import { Link } from 'react-router-dom'

const Category = () => {
  return (
        <div className='bg-linear-to-r from-brand-dark-red to-brand-light-red h-13 flex justify-center'>
            <div className='w-290 flex justify-between items-center'>
                <div className='flex '>
                    <Link to='/' className='uppercase pr-10 text-brand-yellow font-medium'>
                        <span className='pr-1.5'>
                            <i className="fa-solid fa-house"></i>
                        </span>
                        trang chủ
                    </Link>
                    <Link to='/qua-tet' className='uppercase pr-10 text-brand-yellow font-medium'>
                        <span className='pr-1.5'>
                            <i className="fa-solid fa-gift"></i>
                        </span>
                        quà tết
                    </Link>
                    <Link to='/gio-qua-tet' className='uppercase pr-10 text-brand-yellow font-medium'>
                        <span className='pr-1.5'>
                            <i className="fa-solid fa-gift"></i>
                        </span>
                        giỏ quà tết
                    </Link>
                    <Link to='/ve-happybox' className='uppercase pr-10 text-brand-yellow font-medium'>
                        <span className='pr-1.5'>
                            <i className="fa-solid fa-circle-exclamation"></i>
                        </span>
                        giới thiệu
                    </Link>
                    <Link to='/lien-he' className='uppercase pr-10 text-brand-yellow font-medium'>
                        <span className='pr-1.5'>
                            <i className="fa-solid fa-address-card"></i>
                        </span>
                        liên hệ
                    </Link>
                </div>
                
            </div>
        </div>
  )
}

export default Category