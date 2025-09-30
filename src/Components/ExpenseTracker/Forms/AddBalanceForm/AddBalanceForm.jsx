import Button from '../../Button/Button'
import { useState } from 'react'
import { useSnackbar } from 'notistack';

function AddBalanceForm({ setIsOpen, setBalance }) {

    const [amount, setAmount] = useState('');
    const { enqueueSnackbar } = useSnackbar();

    const handleFormSubmit = (e) => {
        e.preventDefault();
        console.log("Amount to add:", amount);

        if (Number(amount) < 0) {
            enqueueSnackbar("Income should be greater than 0", { variant: "warning" });
            setIsOpen(false);
            return;
        }

        setBalance(prevBalance => {
            const prev = Number(prevBalance);
            const amt = Number(amount);
            const newBalance = (!isNaN(prev) && !isNaN(amt)) ? prev + amt : 0;
            console.log("New balance:", newBalance);
            return newBalance;
        });
        setIsOpen(false);
    }

    return (

        <div className="w-full max-w-md mx-auto">
            <h3 className="text-[30px] mb-2 font-bold">Add Balance</h3>
            <form onSubmit={handleFormSubmit} className="flex flex-wrap gap-4 md:gap-[18px] md:flex-row flex-col">
                <input
                    type="number"
                    placeholder='Income Amount'
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                    className="bg-[#FBFBFB] border-0 outline-0 text-[#333] text-base shadow-md p-3 rounded-[15px] font-sans box-border w-full md:w-auto"
                    style={{ fontFamily: 'var(--font-body)' }}
                />

                <Button type="submit" style="primary" shadow>Add Balance</Button>

                <Button
                    style='secondary'
                    shadow
                    handleClick={() => setIsOpen(false)}
                >
                    Cancel
                </Button>
            </form>
        </div>

    )
}
export default AddBalanceForm;