// components/DoctorDashboard.js
import React from 'react';
import Modal from '../dialogs/Modal';
import '../dialogs/styles/Dlg.css';
import {UserContext} from "./UserContext";
import UserProfile from '../dialogs/UserProfile';
import MessageInbox from '../dialogs/MessageInbox';
import MLPatientMetrics from '../dialogs/MLPatientMetrics';

class DoctorDashboard extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            showProfile: false,
            showMLPatientMetrics: false,
            showMessages: false,
        };
    }
    componentDidMount() {
    }
    render() {
        return (
            <div className="admin-page">
                <h1>Doctor Dashboard</h1>
                <div className="admin-groups">
                    <div className="admin-group">
                        <h3>My Profile</h3>
                        <button onClick={() => this.setState({showProfile: true})}> View Profile
                        </button>
                    </div>
                    <div className="admin-group">
                        <h3>Analyze Metrics (ML)</h3>
                        <button onClick={() => this.setState({showMLPatientMetrics: true})}> Analyze Metrics</button>
                    </div>
                    <div className="admin-group">
                        <h3>Messages</h3>
                        <button onClick={() => this.setState({showMessages: true})}> View Messages
                        </button>
                    </div>
                </div>
                <Modal
                    show={this.state.showProfile}
                    onClose={() => this.setState({showProfile: false})}>
                    <UserProfile/>
                </Modal>
                <Modal
                    show={this.state.showMLPatientMetrics}
                    onClose={() => this.setState({ showMLPatientMetrics: false })}>
                    <MLPatientMetrics />
                </Modal>
                <Modal
                    show={this.state.showMessages}
                    onClose={() => this.setState({ showMessages: false })}>
                    <MessageInbox />
                </Modal>
            </div>
        );
    }
}
DoctorDashboard.contextType = UserContext;
export default DoctorDashboard;
