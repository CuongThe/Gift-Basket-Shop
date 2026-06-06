import React from 'react'
import SelectBox from './SelectBox'

const ToolBar = ({ path, totalItems, visibleItems, onSortChange }) => {
    return (
        <div className='flex justify-between items-center mt-6'>
            <div className='text-sm'>
                <span className='mr-2'><i className="fa-solid fa-house"></i></span>
                Trang chủ <span className="mx-2 text-gray-400">/</span> <span className='text-[#a88148] font-medium'>{path}</span>
            </div>
            <div className='flex items-center'>
                
                {totalItems > 0 && (
                    <p className='text-sm text-gray-500 mr-6'>
                        Hiển thị 1–{visibleItems} của {totalItems} kết quả
                    </p>
                )}
                
                <SelectBox onSortChange={onSortChange} /> 
            </div>
        </div>
    )
}

export default ToolBar