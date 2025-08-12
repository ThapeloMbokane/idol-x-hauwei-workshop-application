import React from 'react';
import logo from './../assets/icon.svg';
import lekwaLogo from './../assets/lekwa-logo.png';
import huaweiLogo from './../assets/huawei.png';
import '../styles/welcome.css'

export default function Welcome() {
    return (
        <div className="landing-page">
            <div className="header">
                <div className="logo-title">
                    <img src={logo} alt="Logo" className="logo" />
                    <h1 className="site-title">Idol x Huawei Workshop</h1>
                </div>
            </div>
            
            <section className="hero">
                <div className="hero-text">
                    <h1 className="hero-title">Shaping the Future of Lekwa Municipality Together</h1>
                    <p className="hero-subtext">
                        Your insights help us build better services and training programs for our community.
                    </p>

                    {/* Survey Introduction Card */}
                    <div className="survey-card">
                        <div className="survey-header">
                            <div className="survey-icon">📋</div>
                            <h2>Share Your Workshop Experience</h2>
                        </div>
                        
                        <div className="survey-content">
                            <p className="survey-text">
                                We'd love to hear about your experience at the <strong>Idol x Huawei Workshop</strong>! 
                                Your valuable feedback helps us:
                            </p>
                            
                            <div className="survey-benefits">
                                <div className="benefit-item">
                                    <div className="benefit-icon">✓</div>
                                    <span>Improve future training programs</span>
                                </div>
                                <div className="benefit-item">
                                    <div className="benefit-icon">✓</div>
                                    <span>Tailor content to community needs</span>
                                </div>
                                <div className="benefit-item">
                                    <div className="benefit-icon">✓</div>
                                    <span>Enhance our digital skills initiatives</span>
                                </div>
                                <div className="benefit-item">
                                    <div className="benefit-icon">✓</div>
                                    <span>Create better opportunities for residents</span>
                                </div>
                            </div>
                            
                            <p className="survey-cta">
                                <span className="highlight">Take just 5 minutes</span> to help us serve you better!
                            </p>
                        </div>
                        
                        <a
                            href="https://docs.google.com/forms/d/e/1FAIpQLScowXx9Ds6EUu0SeUiNPbY3vW4LLY5eXi491aZlEzY_Pu-W5A/viewform?embedded=true"
                            className="btn report survey-btn"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <span className="btn-icon">✏️</span>
                            Complete the Survey
                        </a>
                    </div>
                </div>
            </section>
            {/* Footer Section */}
            <footer className="footer">
                <div className="footer-content">
                    <p className="footer-text">In partnership with</p>
                    <div className="company-logos">
                        <img src={lekwaLogo} alt="Lekwa Municipality" className="company-logo" />
                        <img src={logo} alt="Idol" className="company-logo" />
                        <img src={huaweiLogo} alt="Huawei" className="company-logo" />
                    </div>
                    <p className="copyright">© {new Date().getFullYear()} Idol x Huawei Workshop. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}