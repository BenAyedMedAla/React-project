import React from 'react'

export default function Addmatch() {
  
  const handleSubmit = (e) => {
    e.preventDefault();

    // Get form data
    const formData = {
      firstTeam: e.target.firstTeam.value,
      secondTeam: e.target.secondTeam.value,
      score: e.target.score.value,
      but1: e.target.but1.value,
      but2: e.target.but2.value,
      but3: e.target.but3.value,
      but4: e.target.but4.value,
      but5: e.target.but5.value,
      but6: e.target.but6.value,
      but7: e.target.but7.value,
      but8: e.target.but8.value,
    };

    // Store in local storage
    let matches = JSON.parse(localStorage.getItem('matches')) || [];
    matches.push(formData);
    localStorage.setItem('matches', JSON.stringify(matches));

    // Clear form
    e.target.reset();
  };

  
  return (
    <div className="site-section">
      <br></br>
    <div className="container">
      <div className="row">
        <div className="col-lg-7">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <input type="text" className="form-control" name='firstTeam' id='firstTeam' placeholder="Team One (winner)" />
            </div>
            <div className="form-group">
              <input type="text" className="form-control" name='secondTeam' id='SecondTeam' placeholder="Team Two" />
            </div>
            <div className="form-group">
              <input type="text" className="form-control" name='score' id='score' placeholder="score" />
            </div>
            {[...Array(8)].map((_, i) => (
            <div className="form-group">
              <input key={i} type="text" name={`but${i + 1}`} className="form-control" id={`but${i + 1}`} placeholder={`But ${i + 1}`} />
            </div>
            ))}
            <div className="form-group">
              <button type="submit" className="btn btn-primary py-3 px-5" > Submit</button>
            </div>
          </form>  
        </div>
      </div>
    </div>
  </div>
  
  )
}
