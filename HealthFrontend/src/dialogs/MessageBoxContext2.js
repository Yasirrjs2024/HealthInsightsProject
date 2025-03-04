// dialogs/MessageBoxContext2.js
import React, { createContext, useState } from "react";
import MessageBox2 from "./MessageBox2";

const MessageBoxContext2 = createContext();
export const MessageBoxProvider2 = ({ children }) => {
    const [message, setMessage] = useState("");
    const [visible, setVisible] = useState(false);
    const [onConfirm, setOnConfirm] = useState(() => () => {});
    const [onCancel, setOnCancel] = useState(() => () => {});

    const showConfirmDialog = (msg, confirmCallback) => {
        setMessage(msg);
        setVisible(true);
        setOnConfirm(() => () => {
            confirmCallback();
            setVisible(false);
        });
        setOnCancel(() => () => setVisible(false));
    };
    return (
        <MessageBoxContext2.Provider value={{ showConfirmDialog }}>
            {children}
            <MessageBox2 message={message} visible={visible} onConfirm={onConfirm} onCancel={onCancel} />
        </MessageBoxContext2.Provider>
    );
};
export default MessageBoxContext2;
