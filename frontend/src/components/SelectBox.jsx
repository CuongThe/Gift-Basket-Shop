import React from 'react'

const SelectBox = ({ onSortChange }) => {
  return (
    <>
        <select 
            onChange={(e) => onSortChange(e.target.value)} 
            className='px-3 py-2 text-sm border border-gray-200 rounded-md text-gray-600 focus:outline-none focus:border-[#a88148]'
        >
            <option value="default">Sắp xếp mặc định</option>
            <option value="latest">Sắp xếp theo mới nhất</option>
            <option value="price_asc">Sắp xếp theo giá: thấp đến cao</option>
            <option value="price_desc">Sắp xếp theo giá: cao đến thấp</option>
        </select>
    </>
  )
}

export default SelectBox