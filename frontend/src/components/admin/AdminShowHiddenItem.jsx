import React from 'react'
import { hardDeleteGift, restoreGift } from '../../api/giftService'

const AdminShowHiddenItem = ({ title, datas, onHardDeleteSuccess, onRestoreSuccess, restoreApi, hardDeleteApi }) => {
    if (!datas || datas.length === 0) {
        return (
            <div className='mt-6 w-full p-8 bg-gray-50 rounded-2xl shadow-sm border border-gray-200 text-center'>
                <h1 className='text-xl font-bold text-gray-500 mb-2'><i className="fa-solid fa-trash-can mr-2"></i>{title}</h1>
                <p className='text-gray-400'>Thùng rác đang trống...</p>
            </div>
        )
    }

    const handleRestore = async (id) => {
        try {
            await restoreApi(id);
            alert("Đã khôi phục sản phẩm về danh sách chính!");
            if (onRestoreSuccess) onRestoreSuccess(id);
        } catch (error) {
            alert("Lỗi khi khôi phục: " + error.message);
        }
    }

    const handleHardDelete = async (id) => {
        if (window.confirm("CẢNH BÁO: Bạn có chắc chắn muốn XÓA VĨNH VIỄN sản phẩm này không? Dữ liệu và hình ảnh sẽ bị xóa sạch!")) {
            try {
                await hardDeleteApi(id);
                alert("Đã xóa vĩnh viễn!");
                if (onHardDeleteSuccess) onHardDeleteSuccess(id);
            } catch (error) {
                alert("Lỗi khi xóa: " + error.message);
            }
        }
    }

    return (
        <div className='mt-6 w-full p-6 bg-gray-50 rounded-2xl shadow-sm border border-gray-200'>
            <h1 className='text-xl font-bold text-gray-600 mb-6'>
                <i className="fa-solid fa-trash-can mr-2"></i>{title}
            </h1>

            <div className='overflow-x-auto rounded-lg border border-gray-200 opacity-80'> 
                <table className='w-full text-sm text-left text-gray-500'>
                    <thead className='text-xs text-gray-500 uppercase bg-gray-200 border-b border-gray-300'>
                        <tr>
                            <th scope="col" className='px-6 py-4 font-semibold'>Sản phẩm đã xóa</th>
                            <th scope="col" className='px-6 py-4 font-semibold text-center'>Hình ảnh</th>
                            <th scope="col" className='px-6 py-4 font-semibold text-center'>Hành động</th>
                        </tr>
                    </thead>
                    <tbody>
                        {datas.map((data) => (
                            <tr key={data._id} className='bg-white border-b hover:bg-gray-100 transition duration-150'>
                                <td className='px-6 py-4'>
                                    <div className='font-semibold text-gray-700 text-base line-through'>{data.name}</div>
                                    <div className='text-xs text-gray-400 mt-1'>Mã: {data.sku}</div>
                                </td>
                                <td className='px-6 py-4 flex justify-center'>
                                    {data.images && data.images.length > 0 ? (
                                        <img src={`http://localhost:3000${data.images[0]}`} alt={data.name} className='w-12 h-12 object-cover rounded-lg grayscale' /> // Thêm grayscale làm ảnh xám đi
                                    ) : (
                                        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-xs text-gray-400">Trống</div>
                                    )}
                                </td>
                                <td className='px-6 py-4'>
                                    <div className='flex justify-center space-x-4'>
                                        <button onClick={() => handleRestore(data._id)} className='text-green-600 hover:text-green-800 font-semibold'>
                                            Khôi phục
                                        </button>
                                        <button onClick={() => handleHardDelete(data._id)} className='text-red-500 hover:text-red-700 font-bold'>
                                            Xóa Vĩnh Viễn
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default AdminShowHiddenItem