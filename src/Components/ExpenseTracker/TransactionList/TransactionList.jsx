import TransactionCard from '../TransactionCard/TransactionCard'

import Modal from "../../Utils/Modal/Modal"; 
import ExpenseForm from '../Forms/ExpenseForm/ExpenseForm'
import { useEffect, useState } from 'react'
import Pagination from '../Pagination/Pagination'

function TransactionList({ transactions, title, editTransactions, balance, setBalance }) {

    const [editId, setEditId] = useState(0)
    const [isDisplayEditor, setIsDisplayEditor] = useState(false)
    const [currentTransactions, setCurrentTransactions] = useState([])
    const [currentPage, setCurrentPage] = useState(1)
    const maxRecords = 3;
    const [totalPages, setTotalPages] = useState(0)

    const handleDelete = (id) => {

        const item = transactions.find(i => i.id == id)
        const price = Number(item.price)
        setBalance(prev => prev + price)

        editTransactions(prev => (
            prev.filter(item => item.id != id)
        ))
    }

    const handleEdit = (id) => {
        setEditId(id)
        setIsDisplayEditor(true)
    }

    useEffect(() => {

        const startIndex = (currentPage - 1) * maxRecords
        const endIndex = Math.min(currentPage * maxRecords, transactions.length)

        setCurrentTransactions([...transactions].slice(startIndex, endIndex))
        setTotalPages(Math.ceil(transactions.length / maxRecords))

    }, [currentPage, transactions])

    // update page if all items on current page have been deleted
    useEffect(() => {

        if(totalPages < currentPage && currentPage > 1){
            setCurrentPage(prev => prev - 1)
        }

    }, [totalPages, currentPage])

    return (
        <div>
            {title && (
                <h2 className="text-[28px] text-white italic mb-2 md:mb-2 text-center md:text-left">{title}</h2>
            )}

            {transactions.length > 0 ? (
                <div className="bg-white rounded-[10px] p-6">
                    <div>
                        {currentTransactions.map(transaction => (
                            <TransactionCard
                                details={transaction}
                                key={transaction.id}
                                handleDelete={() => handleDelete(transaction.id)}
                                handleEdit={() => handleEdit(transaction.id)}
                            />
                        ))}
                    </div>
                    {totalPages > 1 && (
                        <Pagination updatePage={setCurrentPage} currentPage={currentPage} totalPages={totalPages} />
                    )}
                </div>
            ) : (
                <div className="bg-white rounded-[10px] p-6">
                    <p>No transactions!</p>
                </div>
            )}

            <Modal isOpen={isDisplayEditor} setIsOpen={setIsDisplayEditor}>
                <ExpenseForm
                    editId={editId}
                    expenseList={transactions}
                    setExpenseList={editTransactions}
                    setIsOpen={setIsDisplayEditor}
                    balance={balance}
                    setBalance={setBalance}
                />
            </Modal>
        </div>
    )
}
export default  TransactionList;