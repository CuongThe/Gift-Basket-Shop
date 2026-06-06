import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getGiftById, updateGift } from '../api/giftService';

const AdminGiftUpdate = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [dataForm, setDataForm] = useState({
        name: "",
        importPrice: "",
        originalPrice: "",
        salePrice: "",
        components: [""],
        images: null,
        stock: 1,
    });
    const [imagePreview, setImagePreview] = useState("");

    useEffect(() => {
        const fetchGiftDetail = async () => {
            try {
                const data = await getGiftById(id);
                setDataForm({
                    name: data.name,
                    importPrice: data.importPrice || 0,
                    stock: data.stock || 0,
                    originalPrice: data.originalPrice,
                    salePrice: data.salePrice || "",
                    components: data.components && data.components.length > 0 ? data.components : [""],
                    images: null,
                });
                if (data.images && data.images.length > 0) setImagePreview(`http://localhost:3000${data.images[0]}`);
            } catch (error) {
                alert("Không thể tải thông tin sản phẩm!");
            }
        };
        fetchGiftDetail();
    }, [id]);

    useEffect(() => {
        return () => { if (dataForm.images) URL.revokeObjectURL(imagePreview); };
    }, [dataForm.images, imagePreview]);

    const handleAddComponent = () => setDataForm(
        {
            ...dataForm,
            components: [...dataForm.components, ""]
        });
    const handleRemoveComponent = (indexToRemove) => setDataForm(
        {
            ...dataForm,
            components: dataForm.components.filter((_, index) => index !== indexToRemove)
        });
    const handleChange = (e) => setDataForm({ ...dataForm, [e.target.name]: e.target.value });
    const handleComponentChange = (index, e) => {
        const newComponents = [...dataForm.components];
        newComponents[index] = e.target.value;
        setDataForm({ ...dataForm, components: newComponents });
    }
    const handleImageChange = (e) => {
        const img = e.target.files[0];
        if (img) {
            setDataForm({ ...dataForm, images: img });
            setImagePreview(URL.createObjectURL(img));
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formDataToSend = new FormData();
        formDataToSend.append("name", dataForm.name);
        formDataToSend.append("originalPrice", dataForm.originalPrice);
        if (dataForm.salePrice) formDataToSend.append("salePrice", dataForm.salePrice);
        dataForm.components.forEach(comp => {
            if (comp.trim() !== '') formDataToSend.append("components", comp);
        });
        formDataToSend.append("stock", dataForm.stock);
        formDataToSend.append('importPrice', dataForm.importPrice);
        if (dataForm.images) formDataToSend.append("images", dataForm.images);

        try {
            await updateGift(id, formDataToSend);
            alert("Cập nhật sản phẩm thành công!");
            navigate(-1);
        } catch (error) {
            alert(`Cập nhật thất bại: ${error.response?.data?.message || "Lỗi không xác định"}`);
        }
    }

    return (
        <div className="flex justify-center bg-[#fff8f1] pb-16">
            <div className="w-290">
                <div className='mt-6 w-full p-8 bg-white rounded-2xl shadow-sm border border-gray-100'>
                    <div className='mb-8 border-b pb-4 flex justify-between items-end'>
                        <div>
                            <h1 className='text-3xl font-bold text-gray-800'>Cập Nhật Quà Tết</h1>
                            <p className='text-gray-500 mt-1 text-sm'>Sửa đổi thông tin cho sản phẩm mang mã ID: <span className='font-mono font-bold text-[#a88148]'>{id.slice(-5)}</span></p>
                        </div>
                        <button onClick={() => navigate(-1)} type="button" className="text-gray-500 hover:text-gray-800 transition-colors">
                            <i className="fa-solid fa-arrow-left mr-2"></i>Quay lại
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className='space-y-8'>
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>

                            <div className='space-y-5'>
                                <div>
                                    <label className='block text-sm font-semibold text-gray-700 mb-1.5'>Tên quà tết <span className='text-red-500'>*</span></label>
                                    <input
                                        value={dataForm.name} name='name' onChange={handleChange} type="text" required
                                        className='w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#a88148]/30 focus:border-[#a88148] outline-none transition-all'
                                    />
                                </div>

                                <div className='grid grid-cols-2 gap-4'>
                                    <div>
                                        <label className='block text-sm font-semibold text-gray-700 mb-1.5'>Giá gốc (VNĐ) <span className='text-red-500'>*</span></label>
                                        <input
                                            value={dataForm.originalPrice} name='originalPrice' onChange={handleChange} type="number" required
                                            className='w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#a88148]/30 focus:border-[#a88148] outline-none transition-all'
                                        />
                                    </div>
                                    <div>
                                        <label className='block text-sm font-semibold text-gray-700 mb-1.5'>Giá sale (VNĐ)</label>
                                        <input
                                            value={dataForm.salePrice} name='salePrice' onChange={handleChange} type="number"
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
                                    <label className='block text-sm font-semibold text-gray-700 mb-1.5'>Thay đổi hình ảnh</label>
                                    <input
                                        type="file" accept="image/*" onChange={handleImageChange}
                                        className='w-full text-sm text-gray-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-[#a88148]/10 file:text-[#a88148] hover:file:bg-[#a88148]/20 cursor-pointer border border-gray-200 rounded-xl bg-gray-50'
                                    />
                                    <p className='text-xs text-gray-400 mt-2 italic'>* Bỏ trống nếu bạn muốn giữ nguyên ảnh cũ</p>

                                    <div className='mt-4'>
                                        {imagePreview ? (
                                            <img alt='Preview' src={imagePreview} className='w-32 h-32 object-cover rounded-xl border border-gray-200 shadow-sm' />
                                        ) : (
                                            <div className='w-32 h-32 border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center bg-gray-50 text-gray-400 text-sm'>
                                                Đang tải...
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
                                            value={component} name='component' onChange={(e) => handleComponentChange(index, e)} type="text" placeholder={`Thành phần thứ ${index + 1}...`}
                                            className='w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-[#a88148]/30 focus:border-[#a88148] outline-none transition-all'
                                        />
                                        <button type='button' onClick={() => handleRemoveComponent(index)} className='p-2.5 bg-red-50 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-colors'>
                                            <i className="fa-solid fa-trash-can"></i>
                                        </button>
                                    </div>
                                ))}
                            </div>
                            <button type='button' onClick={handleAddComponent} className='mt-4 inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#a88148] bg-[#a88148]/10 rounded-lg hover:bg-[#a88148]/20 transition-colors'>
                                <i className="fa-solid fa-plus"></i> Thêm dòng mới
                            </button>
                        </div>

                        <div className='flex justify-end border-t pt-6 gap-4'>
                            <button onClick={() => navigate(-1)} type="button" className='px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl transition-all'>
                                Hủy
                            </button>
                            <button type="submit" className='px-8 py-3 bg-[#a88148] hover:bg-[#8e6c3a] text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-2'>
                                <i className="fa-solid fa-check"></i> Cập Nhật
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>

    )
}

export default AdminGiftUpdate;