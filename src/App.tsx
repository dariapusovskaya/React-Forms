// src/App.tsx
import { useState } from 'react';
import { Modal } from './components/Modal/Modal';
import { UncontrolledForm } from './components/UncontrolledForm/UncontrolledForm';
import { RHFForm } from './components/RHFForm/RHFForm';  // ← добавить
import './App.css';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'uncontrolled' | 'rhf'>('uncontrolled');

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
        {modalType === 'uncontrolled' ? (
          <UncontrolledForm onClose={closeModal} />
        ) : (
          <RHFForm onClose={closeModal} />
        )}
      </Modal>

      <div className="submissions-container">
        <h2>Form Submissions History</h2>
        <p className="placeholder">Submissions will appear here after implementing Day 4</p>
      </div>
    </div>
  );
}

export default App;