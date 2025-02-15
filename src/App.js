import logo from './logo.svg';
import './App.css';
import Header from './Header';
import Footer from './Footer';
import Home from './Home';
import Contact from './Contact';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Signup from './Signup';
import Matches from './Matches';
import Addmatch from './Addmatch';
const App = () => {
  return (
    <div>
      <BrowserRouter >
    <Header />
    <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="/signup" element={<Signup />} />
    <Route path="/matches" element={<Matches />} />
    <Route path="/Addmatche" element={<Addmatch />} />
    </Routes>
    
    <Footer />
    </BrowserRouter>
    </div>
   
  );
}

export default App;


