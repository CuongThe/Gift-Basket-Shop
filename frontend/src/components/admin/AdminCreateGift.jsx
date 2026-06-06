import React, { useEffect, useState } from 'react'
import { createGift } from '../../api/giftService'

const AdminCreateGift = ({ onCreateSuccess }) => {
    const [dataForm, setDataForm] = useState({
        name: "",
        importPrice: "",
        originalPrice: "",
        salePrice: "",
        components: [""],
        images: "",
        stock: 1,
    })

    const handleAddComponent = () => setDataForm({ ...dataForm, components: [...dataForm.components, ""] })
    const handleRemoveComponent = (indexToRemove) => setDataForm({ ...dataForm, components: dataForm.components.filter((_, index) => index !== indexToRemove) })
    const handleChange = (e) => setDataForm({ ...dataForm, [e.target.name]: e.target.value })
    const handleComponentChange = (index, e) => {
        const newComponents = [...dataForm.components]
        newComponents[index] = e.target.value
        setDataForm({ ...dataForm, components: newComponents })
    }
    const handleImageChange = (e) => {
        const img = e.target.files[0]
        if (img) {
            img.preview = URL.createObjectURL(img)
            setDataForm({ ...dataForm, images: img })
        }
    }
    useEffect(() => {
        return () => dataForm.images && URL.revokeObjectURL(dataForm.images.preview)
    }, [dataForm.images])

    const handleSubmit = async (e) => {
        e.preventDefault()
        const formDataToSend = new FormData();
        formDataToSend.append("name", dataForm.name);
        formDataToSend.append("originalPrice", dataForm.originalPrice);
        if (dataForm.salePrice) formDataToSend.append("salePrice", dataForm.salePrice);
        dataForm.components.forEach(comp => { if (comp.trim() !== '') formDataToSend.append("components", comp); });
        formDataToSend.append("stock", dataForm.stock);
        formDataToSend.append("importPrice", dataForm.importPrice);
        if (dataForm.images && dataForm.images.name) formDataToSend.append("images", dataForm.images);

        try {
            const newlyCreatedGift = await createGift(formDataToSend)
            alert("Thêm sản phẩm thành công!");
            setDataForm({
                name: "", importPrice: "", originalPrice: "", salePrice: "",
                components: [""], images: null, stock: 1
            });
            document.getElementById("file-input-gift").value = "";
            if (onCreateSuccess) {
                onCreateSuccess(newlyCreatedGift);
            }
        } catch (error) {
            alert(`Thêm thất bại: ${error.response?.data?.message || "Lỗi không xác định"}`);
        }
    }

    return (
        <div className='mt-6 w-full p-8 bg-white rounded-2xl shadow-sm border border-gray-100'>
            <div className='mb-8 border-b pb-4'>
                <h1 className='text-3xl font-bold text-gray-800'>Thêm Quà Tết Mới</h1>
                <p className='text-gray-500 mt-1 text-sm'>Vui lòng điền đầy đủ thông tin bên dưới để tạo sản phẩm.</p>
            </div>

            <form onSubmit={handleSubmit} className='space-y-8'>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
                    <div className='space-y-5'>
                        <div>
                            <label className='block text-sm font-semibold text-gray-700 mb-1.5'>Tên quà tết <span className='text-red-500'>*</span></label>
                            <input
                                value={dataForm.name}
                                name='name'
                                onChange={handleChange}
                                type="text"
                                placeholder='VD: Hộp quà An Khang...'
                                required
                                className='w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#a88148]/30 focus:border-[#a88148] outline-none transition-all'
                            />
                        </div>

                        <div className='grid grid-cols-2 gap-4'>
                            <div>
                                <label className='block text-sm font-semibold text-gray-700 mb-1.5'>Giá gốc (VNĐ) <span className='text-red-500'>*</span></label>
                                <input
                                    value={dataForm.originalPrice}
                                    name='originalPrice'
                                    onChange={handleChange}
                                    type="number"
                                    placeholder='0'
                                    required
                                    className='w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#a88148]/30 focus:border-[#a88148] outline-none transition-all'
                                />
                            </div>
                            <div>
                                <label className='block text-sm font-semibold text-gray-700 mb-1.5'>Giá sale (VNĐ)</label>
                                <input
                                    value={dataForm.salePrice}
                                    name='salePrice'
                                    onChange={handleChange}
                                    type="number"
                                    placeholder='0 (Tùy chọn)'
                                    className='w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#a88148]/30 focus:border-[#a88148] outline-none transition-all'
                                />
                            </div>
                            <div>
                                <label className='block text-sm font-semibold text-gray-700 mb-1.5'>Giá Nhập (Vốn) <span className='text-red-500'>*</span></label>
                                <input value={dataForm.importPrice} name='importPrice' onChange={handleChange} type="number" required placeholder="Giá vốn nhập kho" className='w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#a88148]/30 focus:border-[#a88148] outline-none transition-all' />
                            </div>
                            <div>
                                <label className='block text-sm font-semibold text-gray-700 mb-1.5'>Số lượng kho <span className='text-red-500'>*</span></label>
                                <input
                                    value={dataForm.stock}
                                    name='stock'
                                    onChange={handleChange}
                                    type="number"
                                    required
                                    className='w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#a88148]/30 focus:border-[#a88148] outline-none transition-all'
                                />
                            </div>
                        </div>
                    </div>

                    <div className='space-y-5'>
                        <div>
                            <label className='block text-sm font-semibold text-gray-700 mb-1.5'>Hình ảnh sản phẩm</label>
                            <input
                                id="file-input-gift"
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                                className='w-full text-sm text-gray-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-[#a88148]/10 file:text-[#a88148] hover:file:bg-[#a88148]/20 cursor-pointer border border-gray-200 rounded-xl bg-gray-50'
                            />
                            <div className='mt-4'>
                                {dataForm.images?.preview ? (
                                    <img alt='Preview' src={dataForm.images.preview} className='w-32 h-32 object-cover rounded-xl border border-gray-200 shadow-sm' />
                                ) : (
                                    <div className='w-32 h-32 border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center bg-gray-50 text-gray-400 text-sm'>
                                        Chưa có ảnh
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                <div className='border-t pt-6'>
                    <label className='block text-sm font-semibold text-gray-700 mb-3'>Thành phần bên trong hộp quà</label>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-3'>
                        {dataForm.components.map((component, index) => (
                            <div key={index} className='flex items-center gap-2'>
                                <input
                                    value={component}
                                    name='component'
                                    onChange={(e) => handleComponentChange(index, e)}
                                    type="text"
                                    placeholder={`Thành phần thứ ${index + 1}...`}
                                    className='w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-[#a88148]/30 focus:border-[#a88148] outline-none transition-all'
                                />
                                <button
                                    type='button'
                                    onClick={() => handleRemoveComponent(index)}
                                    title="Xóa thành phần này"
                                    className='p-2.5 bg-red-50 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-colors'>
                                    <i className="fa-solid fa-trash-can"></i>
                                </button>
                            </div>
                        ))}
                    </div>
                    <button
                        type='button'
                        onClick={handleAddComponent}
                        className='mt-4 inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#a88148] bg-[#a88148]/10 rounded-lg hover:bg-[#a88148]/20 transition-colors'>
                        <i className="fa-solid fa-plus"></i> Thêm dòng mới
                    </button>
                </div>

                <div className='flex justify-end border-t pt-6'>
                    <button type="submit" className='px-8 py-3 bg-[#a88148] hover:bg-[#8e6c3a] text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-2'>
                        <i className="fa-solid fa-floppy-disk"></i> Lưu Sản Phẩm
                    </button>
                </div>
            </form>
        </div>
    )
}

export default AdminCreateGift