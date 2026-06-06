import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const AdminShowItem = ({ title, datas, link, onDeleteSuccess, deleteApi }) => {

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const handleDelete = async (id) => {
        if (window.confirm("Chuyển sản phẩm này vào thùng rác?")) {
            try {
                await deleteApi(id);
                if (onDeleteSuccess) onDeleteSuccess(id);
            } catch (error) {
                alert("Lỗi: " + error.message);
            }
        }
    }

    if (!datas || datas.length === 0) {
        return (
            <div className='mt-6 w-full p-8 bg-white rounded-2xl shadow-sm border border-gray-100 text-center'>
                <h1 className='text-2xl font-bold text-gray-800 mb-2'>{title}</h1>
                <p className='text-gray-500'>Đang tải dữ liệu hoặc chưa có sản phẩm nào...</p>
            </div>
        )
    }

    const totalPages = Math.ceil(datas.length / itemsPerPage);

    const safeCurrentPage = Math.min(currentPage, Math.max(1, totalPages));

    const indexOfLastItem = safeCurrentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;

    const currentItems = datas.slice(indexOfFirstItem, indexOfLastItem);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    return (
        <div className='mt-6 w-full p-6 bg-white rounded-2xl shadow-sm border border-gray-100'>

            <h1 className='text-2xl font-bold text-[#a88148] mb-6'>
                {title} <span className="text-sm font-normal text-gray-500 ml-2">({datas.length} sản phẩm)</span>
            </h1>

            <div className='overflow-x-auto rounded-lg border border-gray-200'>
                <table className='w-full text-sm text-left text-gray-600'>

                    <thead className='text-xs text-gray-700 uppercase bg-gray-50 border-b border-gray-200'>
                        <tr>
                            <th scope="col" className='px-6 py-4 font-semibold'>Sản phẩm</th>
                            <th scope="col" className='px-6 py-4 font-semibold'>Giá gốc</th>
                            <th scope="col" className='px-6 py-4 font-semibold'>Giá sale</th>
                            <th scope="col" className='px-6 py-4 font-semibold text-gray-700'>Giá Nhập (Vốn)</th>
                            <th scope="col" className='px-6 py-4 font-semibold text-center'>Hình ảnh</th>
                            <th scope="col" className='px-6 py-4 font-semibold text-center' colSpan={2}>Hành động</th>
                        </tr>
                    </thead>

                    <tbody>
                        {currentItems.map((data) => (
                            <tr
                                key={data._id}
                                className='bg-white border-b hover:bg-orange-50 transition duration-150'
                            >

                                <td className='px-6 py-4'>
                                    <div className='font-semibold text-gray-900 text-base'>{data.name}</div>
                                    <div className='text-xs text-gray-500 mt-1'>Mã: <span className='font-mono bg-gray-100 px-1 py-0.5 rounded'>{data.sku}</span></div>
                                </td>

                                <td className={`px-6 py-4 font-medium ${data.salePrice ? 'text-gray-400 line-through' : 'text-gray-700'}`}>
                                    {data.originalPrice ? data.originalPrice.toLocaleString('vi-VN') + ' đ' : '-'}
                                </td>

                                <td className='px-6 py-4 font-bold text-red-500 text-base'>
                                    {data.salePrice ? data.salePrice.toLocaleString('vi-VN') + ' đ' : '-'}
                                </td>
                                <td className='px-6 py-4 font-semibold text-gray-700 text-base bg-gray-50/50'>
                                    {data.importPrice ? data.importPrice.toLocaleString('vi-VN') + ' đ' : '0 đ'}
                                </td>

                                <td className='px-6 py-4 flex justify-center'>
                                    {data.images && data.images.length > 0 ? (
                                        <img
                                            src={`http://localhost:3000${data.images[0]}`}
                                            alt={data.name}
                                            className='w-16 h-16 object-cover rounded-lg border border-gray-200 shadow-sm'
                                        />
                                    ) : (
                                        <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center text-xs text-gray-400 border border-dashed border-gray-300">
                                            Trống
                                        </div>
                                    )}
                                </td>

                                <td className='px-4 text-center'>
                                    <Link to={`${link}/update/${data._id}`} className='text-blue-500 hover:text-blue-700 font-semibold'>
                                        Sửa
                                    </Link>
                                </td>
                                <td className='px-4 text-center'>
                                    <button
                                        onClick={() => handleDelete(data._id)}
                                        className='text-red-500 hover:text-red-700 font-semibold'
                                    >
                                        Xóa
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>


            {totalPages > 1 && (
                <div className='flex flex-col sm:flex-row justify-between items-center mt-6 gap-4'>
                    <div className="text-sm text-gray-500">
                        Hiển thị <span className="font-semibold text-gray-700">{indexOfFirstItem + 1}</span> đến <span className="font-semibold text-gray-700">{Math.min(indexOfLastItem, datas.length)}</span> trong số <span className="font-semibold text-gray-700">{datas.length}</span> sản phẩm
                    </div>

                    <div className='flex space-x-1'>

                        <button
                            onClick={() => paginate(safeCurrentPage - 1)}
                            disabled={safeCurrentPage === 1}
                            className={`px-3 py-1.5 border rounded-lg text-sm font-medium transition-colors ${safeCurrentPage === 1 ? 'bg-gray-100 text-gray-400 cursor-not-allowed border-gray-200' : 'bg-white text-gray-700 hover:bg-gray-50 border-gray-300'}`}
                        >
                            Trước
                        </button>


                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(number => (
                            <button
                                key={number}
                                onClick={() => paginate(number)}
                                className={`px-3.5 py-1.5 border rounded-lg text-sm font-medium transition-colors ${safeCurrentPage === number ? 'bg-[#a88148] text-white border-[#a88148]' : 'bg-white text-gray-700 hover:bg-gray-50 border-gray-300'}`}
                            >
                                {number}
                            </button>
                        ))}


                        <button
                            onClick={() => paginate(safeCurrentPage + 1)}
                            disabled={safeCurrentPage === totalPages}
                            className={`px-3 py-1.5 border rounded-lg text-sm font-medium transition-colors ${safeCurrentPage === totalPages ? 'bg-gray-100 text-gray-400 cursor-not-allowed border-gray-200' : 'bg-white text-gray-700 hover:bg-gray-50 border-gray-300'}`}
                        >
                            Sau
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}

export default AdminShowItem