// dialogs/MessageBox2.js
import React from "react";
import "./styles/MessageBox.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faExclamationTriangle } from "@fortawesome/free-solid-svg-icons";

const MessageBox2 = ({ message, visible, onConfirm, onCancel }) => {
    if (!visible) return null;

    return (
        <div className="message-box-overlay">
            <div className="message-box">
                <div className="message-box-titlebar">
                    <FontAwesomeIcon icon={faExclamationTriangle} className="info-icon" />
                    <span className="message-box-title">Confirmation</span>
                </div>
                <div className="message-box-content">
                    <p>{message}</p>
                </div>
                <div className="message-box-buttons">
                    <button onClick={onConfirm}>OK</button>
                    <button onClick={onCancel}>Cancel</button>
                </div>
            </div>
        </div>
    );
};
export default MessageBox2;
