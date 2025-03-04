// dialogs/MessageBox.js
import React from "react";
import "./styles/MessageBox.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInfoCircle } from "@fortawesome/free-solid-svg-icons";
const MessageBox = ({ message, visible, onClose }) => {
    if (!visible) return null;
    return (
        <div className="message-box-overlay">
            <div className="message-box">
                <div className="message-box-titlebar">
                    <FontAwesomeIcon icon={faInfoCircle} className="info-icon" />
                    <span className="message-box-title">Information</span>
                </div>
                <div className="message-box-content">
                    <p>{message}</p>
                </div>
                <button onClick={onClose}>OK</button>
            </div>
        </div>
    );
};
export default MessageBox;
