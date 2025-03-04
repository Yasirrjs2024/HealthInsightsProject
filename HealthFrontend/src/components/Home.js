// components/Home.js
import React from 'react';
import homeBackground from '../home.jpg';
import './styles.css';
function Home() {
    return (
        <div>
            <div className="home">
                <img src={homeBackground} alt="Home background" className="home-image"/>
            </div>
            <footer className="footer" >
                &copy; {new Date().getFullYear()} Yasir Riyadh Jabbar / KTH
            </footer>
        </div>
    );
}
export default Home;
