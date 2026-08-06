import React from 'react'
import './App.css'
import { useNavigate } from 'react-router-dom'
import { Navbar } from './Components/Navbar/navbar'
export const App = () => {
    const navigate = useNavigate()
    return (
        <>
            <Navbar />
            <section className="home">
                <div className="home-content">
                    <h1>Never Search
                        Past Papers
                        Again</h1>
                    <p>Search, preview, and download examination papers
                        shared by students from different disciplines and semesters.</p>
                    <div className="home-buttons">
                        <button className="btn-primary" onClick={() => navigate("/pastpapers")}>Browse Papers</button>
                        <button className="btn-secondary" onClick={() => navigate("/auth/register")}>Become a Contributor</button>
                    </div>
                </div>
                <div className="home-image">
                    <img src="https://images.pexels.com/photos/760721/pexels-photo-760721.jpeg" alt="Home" />
                </div>
            </section>
                <p className='copyRightPara'>2026 &copy; All Rights Reserved. PastPapers Pro</p>

        </>
    )
}