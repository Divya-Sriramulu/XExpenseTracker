import { IoIosArrowRoundBack, IoIosArrowRoundForward } from "react-icons/io";

function Pagination({ updatePage, currentPage, totalPages }) {

    const handlePrev = () => {
        if(currentPage > 1){
            updatePage(prev => prev - 1)
        }
    }

    const handleNext = () => {
        if(totalPages != currentPage){
            updatePage(prev => prev + 1)
        }
    }

    return (
        <div className="flex gap-3 justify-center">
            <button
                onClick={handlePrev}
                disabled={currentPage == 1}
                className="bg-[#F1F1F1] text-black flex items-center justify-center rounded-[15px] shadow-md border-0 text-xl cursor-pointer disabled:opacity-50 transition-all duration-150 w-[42px] h-[42px] md:w-12 md:h-12 md:text-2xl"
            >
                <IoIosArrowRoundBack />
            </button>

            <p className="bg-[#43967B] flex items-center justify-center rounded-[5px] shadow-md text-white text-xl w-[42px] h-[42px] md:w-12 md:h-12 md:text-2xl">
                {currentPage}
            </p>

            <button
                onClick={handleNext}
                disabled={totalPages == currentPage}
                className="bg-[#F1F1F1] text-black flex items-center justify-center rounded-[15px] shadow-md border-0 text-xl cursor-pointer disabled:opacity-50 transition-all duration-150 w-[42px] h-[42px] md:w-12 md:h-12 md:text-2xl"
            >
                <IoIosArrowRoundForward />
            </button>
        </div>
    )
}
export default  Pagination;