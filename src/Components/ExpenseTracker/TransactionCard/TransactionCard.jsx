import { IoMdCloseCircleOutline } from "react-icons/io";
import { PiPizza, PiGift } from "react-icons/pi";
import { MdOutlineModeEdit } from "react-icons/md";
import { BsSuitcase2 } from "react-icons/bs";

 function TransactionCard({ details, handleDelete, handleEdit }) {

    return (
        <div
            className="border-b border-[#9B9B9B] pb-2 flex items-center justify-between flex-wrap mb-6 md:flex-row md:items-center md:mb-6 flex-col md:flex-nowrap"
        >
            <div className="flex items-center gap-5 md:gap-5">
                <div className="bg-[#D9D9D9] rounded-full p-2.5 text-[1.2rem] flex items-center justify-center">
                    {details.category == 'food' && <PiPizza />}
                    {details.category == 'entertainment' && <PiGift />}
                    {details.category == 'travel' && <BsSuitcase2 />}
                </div>
                <div>
                    <h5 className="font-normal text-base text-black" style={{ fontFamily: 'var(--font-body)' }}>{details.title}</h5>
                    <p className="text-[#9B9B9B] md:text-base text-xs">{details.date}</p>
                </div>
            </div>

            <div className="flex items-center gap-5 md:gap-5 w-full md:w-auto md:pl-0 pl-14 justify-between md:justify-end">
                <p className="text-[#F4BB4A] font-bold">{`₹${details.price}`}</p>
                <div className="flex gap-2">
                    <button
                        className="p-3 rounded-[15px] border-0 shadow-md text-xl cursor-pointer text-white bg-[#FF3E3E] md:text-xl md:p-3 md:rounded-[15px]"
                        onClick={handleDelete}
                    >
                        <IoMdCloseCircleOutline />
                    </button>
                    <button
                        className="p-3 rounded-[15px] border-0 shadow-md text-xl cursor-pointer text-white bg-[#F4BB4A] md:text-xl md:p-3 md:rounded-[15px]"
                        onClick={handleEdit}
                    >
                        <MdOutlineModeEdit />
                    </button>
                </div>
            </div>
        </div>
    )
}
export default TransactionCard;