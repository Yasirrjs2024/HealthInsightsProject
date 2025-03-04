// dialogs/Modal.js
import React from 'react';
import './styles/Modal.css';
const Modal = ({ children, show, onClose }) => {
    if (!show) {
        return null;
    }
    return (
        <div className="modal">
            <div className="modal-content">
                {children}
                <button className="modal-close" onClick={onClose}>Close</button>
            </div>
        </div>
    );
};
export default Modal;
