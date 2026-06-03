import { useState } from "react"
import { Modal } from "./components/Modal/Modal";
import './App.css'


export default function App() {

  const [ isModalOpen, setIsModalOpen ] = useState(false);
  const [ modalType, setModalType ] = useState<'uncontrolled' | 'rhf'>('uncontrolled');

  const openUncontrolledForm = () => {
    setModalType('uncontrolled');
    setIsModalOpen(true);
  };

  const openRHFForm = () => {
    setModalType('rhf');
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
      <div className="app">
      <h1>React Forms Task</h1>
      
      <div className="button-group">
        <button onClick={openUncontrolledForm} className="open-button">
          Open Uncontrolled Form
        </button>
        <button onClick={openRHFForm} className="open-button">
          Open React Hook Form
        </button>
      </div>

      <Modal isOpen={isModalOpen} onClose={closeModal} title="Fill the Form">
        <div>
          <p>Form type: {modalType === 'uncontrolled' ? 'Uncontrolled' : 'React Hook Form'}</p>
          {/* тут будут мои формы */}
          <button onClick={closeModal} className="close-button">
            Close (Temporary)
          </button>
        </div>
      </Modal>

      <div className="submissions-container">
        <h2>Form Submissions History</h2>
        <p className="placeholder">Submissions will appear here after implementing forms</p>
      </div>
    </div>
  )
}