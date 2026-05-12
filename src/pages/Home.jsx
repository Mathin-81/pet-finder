import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Home.css';

function Home() {
  const navigate = useNavigate();
  const [matchStep, setMatchStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isMatching, setIsMatching] = useState(false);

  const questions = [
    {
      id: 'activity',
      question: "What's your typical weekend like?",
      options: [
        { label: "Hiking & Outdoors", value: "high" },
        { label: "Relaxing at Home", value: "low" },
        { label: "A bit of both", value: "medium" }
      ]
    },
    {
      id: 'space',
      question: "What kind of space do you live in?",
      options: [
        { label: "Apartment", value: "small" },
        { label: "House with Yard", value: "large" }
      ]
    }
  ];

  const handleAnswer = (questionId, value) => {
    setAnswers({ ...answers, [questionId]: value });
    if (questionId === 'start') {
       // just moving past start
    } else if (matchStep < questions.length - 1) {
      setMatchStep(matchStep + 1);
    } else {
      // Finished
      setIsMatching(true);
      setTimeout(() => {
        navigate('/pets');
      }, 2500);
    }
  };

  return (
    <div className="home-container">
      <section className="hero-section">
        <div className="bg-orb bg-orb-1"></div>
        <div className="bg-orb bg-orb-2"></div>
        <div className="bg-orb bg-orb-3"></div>
        
        <div className="hero-content">
          <h1>🐾 Find Your <span>Perfect Companion</span></h1>
          <p>Connect loving pets with caring families. Let our Pet Matchmaker find the right companion for your lifestyle.</p>
          
          <div className="matchmaker-widget">
            {!isMatching && !answers.start && (
              <div className="match-step">
                <h3>Ready to find your match?</h3>
                <div className="hero-buttons">
                  <button onClick={() => handleAnswer('start', true)}>Start Matchmaker</button>
                  <Link to="/pets"><button className="secondary">Just Browse</button></Link>
                </div>
              </div>
            )}
            
            {!isMatching && answers.start && matchStep < questions.length && (
              <div className="match-step" key={matchStep}>
                <h3>{questions[matchStep].question}</h3>
                <div className="match-options">
                  {questions[matchStep].options.map(opt => (
                    <button 
                      key={opt.value} 
                      className="match-btn"
                      onClick={() => handleAnswer(questions[matchStep].id, opt.value)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {isMatching && (
              <div className="match-step match-loading">
                <div className="match-spinner"></div>
                <h3>Analyzing your lifestyle...</h3>
                <p style={{color: 'var(--text-muted)'}}>Finding the perfect pets for you</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="features-container">
          <h2 className="features-title">Why Choose Pet Finder?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🔍</div>
              <h3>Smart Matching</h3>
              <p>Our unique matching system pairs you with pets that perfectly fit your lifestyle and home environment.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">❤️</div>
              <h3>Simple Adoption</h3>
              <p>Submit adoption requests instantly and connect directly with pet owners and verified shelters.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏠</div>
              <h3>Forever Homes</h3>
              <p>Help pets find loving families. Every successful adoption makes a huge difference in their lives.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="stats-grid">
          <div className="stat-item">
            <h3>500+</h3>
            <p>Pets Adopted</p>
          </div>
          <div className="stat-item">
            <h3>1000+</h3>
            <p>Happy Families</p>
          </div>
          <div className="stat-item">
            <h3>50+</h3>
            <p>Partner Shelters</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
