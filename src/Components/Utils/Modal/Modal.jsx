import Modal from 'react-modal'

Modal.setAppElement('#root');

function ModalWrapper({ isOpen, setIsOpen, children }) {

    const handleClose = () => {
        setIsOpen(false)
    }

    return (
        <Modal
            isOpen={isOpen}
            onRequestClose={handleClose}
            shouldCloseOnOverlayClick={true}
            overlayClassName="fixed inset-0 bg-black/40 z-50 flex items-center justify-center"
            className="w-[95%] max-w-[572px] max-h-[90vh] bg-[rgba(239,239,239,0.85)] border-0 rounded-[15px] p-8 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 outline-none"
        >
            {children}
        </Modal>
    )
}
export default  ModalWrapper;