import { useEffect, useState } from 'react'
import { getAllGift, getHiddenGift, softDeleteGift, restoreGift, hardDeleteGift } from '../api/giftService' 
import AdminShowItem from '../components/admin/AdminShowItem'
import AdminCreateGift from '../components/admin/AdminCreateGift'
import AdminShowHiddenItem from '../components/admin/AdminShowHiddenItem' 

const AdminGift = () => {
    const [activeGifts, setActiveGifts] = useState([])
    const [hiddenGifts, setHiddenGifts] = useState([])
      
    const fetchAllData = async () => {
        try {
            const actives = await getAllGift();
            const hiddens = await getHiddenGift();
            setActiveGifts(actives);
            setHiddenGifts(hiddens);
        } catch (error) {
            console.log("Lỗi khi tải dữ liệu:", error);
        }
    }

    useEffect(() => {
        fetchAllData();
    }, [])

    const handleCreateSuccess = (newGift) => {
        setActiveGifts([newGift, ...activeGifts]); 
    }
 
    const handleMoveToTrash = (deletedId) => {
        const itemToMove = activeGifts.find(i => i._id === deletedId);
        
        setActiveGifts(activeGifts.filter(i => i._id !== deletedId));
        setHiddenGifts([...hiddenGifts, itemToMove]);
    }

    const handleRestoreFromTrash = (restoredId) => {
        const itemToMove = hiddenGifts.find(i => i._id === restoredId);
        setHiddenGifts(hiddenGifts.filter(i => i._id !== restoredId));
        setActiveGifts([...activeGifts, itemToMove]);
    }

    const handleHardDelete = (deletedId) => {
        setHiddenGifts(hiddenGifts.filter(i => i._id !== deletedId));
    }
    
    return (
        <>
            <div className="flex justify-center bg-[#fff8f1] pb-16">
                <div className="w-290 space-y-8"> 
                    <AdminCreateGift onCreateSuccess={handleCreateSuccess} />
                    
                    
                    <AdminShowItem 
                        title={"Tổng hợp quà tết"} 
                        datas={activeGifts} 
                        link={"/admin/qua-tet-admin"}
                        onDeleteSuccess={handleMoveToTrash}
                        deleteApi={softDeleteGift}
                    /> 

                    
                    <AdminShowHiddenItem 
                        title={"Thùng Rác"}
                        datas={hiddenGifts}
                        onRestoreSuccess={handleRestoreFromTrash}
                        onHardDeleteSuccess={handleHardDelete}
                        restoreApi={restoreGift}
                        hardDeleteApi={hardDeleteGift}
                    />
                </div>
            </div>
        </>
    )
}

export default AdminGift