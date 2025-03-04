// components/StaffDashboard.js
import React from 'react';
import Modal from '../dialogs/Modal';
import '../dialogs/styles/Dlg.css';
import {UserContext} from "./UserContext";
import UserProfile from '../dialogs/UserProfile';
import ChangeRole from "../dialogs/ChangeRole";
import MessageInbox from '../dialogs/MessageInbox';
import ManageUsers from "../dialogs/ManageUsers";
import ViewLogs from "../dialogs/ViewLogs";

class StaffDashboard extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            showChangeRole: false,
            showProfile: false,
            showMessages: false,
            showManageUsers: false,
            showLogs: false,
        };
    }
    componentDidMount() {
    }
    render() {
        return (
            <div className="admin-page">
                <h1>Staff Dashboard</h1>
                <div className="admin-groups">
                    <div className="admin-group">
                        <h3>Tools</h3>
                        <button onClick={() => this.setState({showChangeRole: true})}>Change Role </button>
                        <button onClick={() => this.setState({showManageUsers: true})}>Manage Users </button>
                        <button onClick={() => this.setState({showLogs: true})}>View Logs </button>
                    </div>
                    <div className="admin-group">
                        <h3>My Profile</h3>
                        <button onClick={() => this.setState({showProfile: true})}>View Profile </button>
                    </div>
                    <div className="admin-group">
                        <h3>Messages</h3>
                        <button onClick={() => this.setState({showMessages: true})}>View Messages </button>
                    </div>
                </div>
                <Modal
                    show={this.state.showChangeRole}
                    onClose={() => this.setState({showChangeRole: false})}>
                    <ChangeRole/>
                </Modal>
                <Modal
                    show={this.state.showManageUsers}
                    onClose={() => this.setState({showManageUsers: false})}>
                    <ManageUsers/>
                </Modal>
                <Modal
                    show={this.state.showProfile}
                    onClose={() => this.setState({showProfile: false})}>
                    <UserProfile/>
                </Modal>
                <Modal
                    show={this.state.showMessages}
                    onClose={() => this.setState({showMessages: false})}>
                    <MessageInbox/>
                </Modal>
                <Modal
                    show={this.state.showLogs}
                    onClose={() => this.setState({ showLogs: false })}>
                    <ViewLogs />
                </Modal>
            </div>
        );
    }
}
StaffDashboard.contextType = UserContext;
export default StaffDashboard;
