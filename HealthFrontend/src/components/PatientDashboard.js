// components/PatientDashboard.js
import React from 'react';
import Modal from '../dialogs/Modal';
import '../dialogs/styles/Dlg.css';
import {UserContext} from "./UserContext";
import UserProfile from '../dialogs/UserProfile';
import HealthMetrics from '../dialogs/HealthMetrics';
import MessageInbox from '../dialogs/MessageInbox';

class PatientDashboard extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            showProfile: false,
            showMetrics: false,
            showMessages: false,
        };
    }
    componentDidMount() {
    }
    render() {
        return (
            <div className="admin-page">
                <h1>Patient Dashboard</h1>
                <div className="admin-groups">
                    <div className="admin-group">
                        <h3>My Profile</h3>
                        <button onClick={() => this.setState({ showProfile: true })}> View Profile </button>
                    </div>
                    <div className="admin-group">
                        <h3>Health Metrics</h3>
                        <button onClick={() => this.setState({ showMetrics: true })}> View & Manage Metrics </button>
                    </div>
                    <div className="admin-group">
                        <h3>Messages</h3>
                        <button onClick={() => this.setState({ showMessages: true })}> View Messages </button>
                    </div>
                </div>
                {/* Modals */}
                <Modal show={this.state.showProfile} onClose={() => this.setState({ showProfile: false })}>
                    <UserProfile />
                </Modal>
                <Modal show={this.state.showMetrics} onClose={() => this.setState({ showMetrics: false })}>
                    <HealthMetrics />
                </Modal>
                <Modal show={this.state.showMessages} onClose={() => this.setState({ showMessages: false })}>
                    <MessageInbox />
                </Modal>
            </div>
        );
    }
}
PatientDashboard.contextType = UserContext;
export default PatientDashboard;