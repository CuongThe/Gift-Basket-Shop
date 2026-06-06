import { useEffect, useState } from 'react'
import { getAllGiftPack, getHiddenGiftPack, softDeleteGiftPack, restoreGiftPack, hardDeleteGiftPack } from '../api/giftPackService' 
import AdminShowItem from '../components/admin/AdminShowItem' 
import AdminShowHiddenItem from '../components/admin/AdminShowHiddenItem' 
import AdminCreateGiftPack from '../components/admin/AdminCreateGiftPack'

const AdminGiftPack = () => {
    const [activeGiftPacks, setActiveGiftPacks] = useState([])
    const [hiddenGiftPacks, setHiddenGiftPacks] = useState([])
      
    const fetchAllData = async () => {
        try {
            const actives = await getAllGiftPack();
            const hiddens = await getHiddenGiftPack();
            setActiveGiftPacks(actives);
            setHiddenGiftPacks(hiddens);
        } catch (error) {
            console.log("Lỗi khi tải dữ liệu:", error);
        }
    }

    useEffect(() => {
        fetchAllData();
    }, [])

    const handleCreateSuccess = (newGiftPack) => {
        setActiveGiftPacks([newGiftPack, ...activeGiftPacks]); 
    }
 
    const handleMoveToTrash = (deletedId) => {
        const itemToMove = activeGiftPacks.find(i => i._id === deletedId);
        setActiveGiftPacks(activeGiftPacks.filter(i => i._id !== deletedId));
        setHiddenGiftPacks([...hiddenGiftPacks, itemToMove]);
    }

    const handleRestoreFromTrash = (restoredId) => {
        const itemToMove = hiddenGiftPacks.find(i => i._id === restoredId);
        setHiddenGiftPacks(hiddenGiftPacks.filter(i => i._id !== restoredId));
        setActiveGiftPacks([...activeGiftPacks, itemToMove]);
    }

    const handleHardDelete = (deletedId) => {
        setHiddenGiftPacks(hiddenGiftPacks.filter(i => i._id !== deletedId));
    }
    
    return (
        <>
            <div className="flex justify-center bg-[#fff8f1] pb-16">
                <div className="w-290 space-y-8">
                    <AdminCreateGiftPack onCreateSuccess={handleCreateSuccess} />
                    
                    
                    <AdminShowItem 
                        title={"Tổng hợp giỏ quà tết"} 
                        datas={activeGiftPacks} 
                        link={"/admin/gio-qua-tet-admin"}
                        onDeleteSuccess={handleMoveToTrash}
                        deleteApi={softDeleteGiftPack}
                    /> 

                    <AdminShowHiddenItem 
                        title={"Thùng Rác Giỏ Quà"}
                        datas={hiddenGiftPacks}
                        onRestoreSuccess={handleRestoreFromTrash}
                        onHardDeleteSuccess={handleHardDelete}
                        restoreApi={restoreGiftPack}
                        hardDeleteApi={hardDeleteGiftPack}
                    />
                </div>
            </div>
        </>
    )
}

export default AdminGiftPack;