
function Button({ children, handleClick, style = 'primary', shadow = false, type = 'button' }) {
    const base =
        "rounded-[15px] px-[30px] py-3 text-base font-bold cursor-pointer border-0 transition-all duration-150";
    const shadowClass = shadow ? "shadow-md" : "";
    const styleMap = {
        primary: "bg-[#F4BB4A] text-white",
        secondary: "bg-[#E3E3E3] text-black font-normal w-fit",
        success: "bg-gradient-to-r from-[#B5DC52] to-[#89E148] text-white",
        failure: "bg-gradient-to-r from-[#FF9595] via-[#FF4747] to-[#FF3838] text-white",
    };

    return (
        <button
            type={type}
            onClick={handleClick}
            className={`${base} ${styleMap[style]} ${shadowClass}`}
        >
            {children}
        </button>
    );
}
export default Button;