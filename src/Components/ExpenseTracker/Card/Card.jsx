import Button from "../Button/Button";
function Card({
  title,
  money,
  buttonText,
  buttonType,
  handleClick,
  success = true,
}) {
  return (
    <div className="bg-[var(--secondary-bg-color)] flex flex-col items-center justify-center text-center rounded-[15px] shadow-md p-[35px_10px] md:p-[45px_20px]">
      <h3 className="text-white font-normal mb-3 text-[24px] md:text-[30px] ">
        {`${title}: `}
        <span
          className={
            success ? "text-[#9DFF5B] font-bold" : "text-[#F4BB4A] font-bold"
          }
        >
          {`₹${money}`}
        </span>
      </h3>
      <Button handleClick={handleClick} style={buttonType}>
        {buttonText}
      </Button>
    </div>
  );
}

export default Card;