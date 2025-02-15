import React, { useState, useEffect } from 'react';

export default function Matches() {
  const [matches, setMatches] = useState([]);

  // Load matches from localStorage
  useEffect(() => {
    const storedMatches = JSON.parse(localStorage.getItem("matches")) || [];
    setMatches(storedMatches);
  }, []);

  return (
    <div>
      <br></br>
  <br></br>
  <br></br>
  <br></br><br></br><br></br>
      <div className="container">
        <div className="row">
          {matches.length > 0 ? (
            matches.map((match, index) => (
              <div key={index} className="col-lg-12">
                <div className="d-flex team-vs">
                  <span className="score">{match.score}</span>
                  <div className="team-1 w-50">
                    <div className="team-details w-100 text-center">
                      <img alt="Image" className="img-fluid" src="images/logo_1.png" />
                      <h3>{match.firstTeam} <span>(Winner)</span></h3>
                      <ul className="list-unstyled">
                        {Array.from({ length: 4 }, (_, i) =>
                          match[`but${i + 1}`] ? <li key={i}>{match[`but${i + 1}`]}</li> : null
                        )}
                      </ul>
                    </div>
                  </div>
                  <div className="team-2 w-50">
                    <div className="team-details w-100 text-center">
                      <img alt="Image" className="img-fluid" src="images/logo_2.png" />
                      <h3>{match.secondTeam} <span>(loser)</span></h3>
                      <ul className="list-unstyled">
                        {Array.from({ length: 4 }, (_, i) =>
                          match[`but${i + 5}`] ? <li key={i}>{match[`but${i + 5}`]}</li> : null
                        )}
                      </ul>
                    </div>
                  </div>
                </div>
                <br></br>
      <br></br>
      <br></br>
      <br></br>
      <br></br>
              </div>
              
            ))
          ) : (
            <p>No matches available.</p>
          )}
          
        </div>
      
      </div>
      
    </div>
    
  );
}
