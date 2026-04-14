import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { useState, useEffect } from 'react';
import Alert from './components/Alert';
import Home from './components/Home';
import Helpline from './components/Helpline';
import Support from './components/Support';
import PetProfile from './components/PetProfile';
// import Recommendation from './components/Recommendation';
import RegisterPage from './components/RegisterPage';
import "bootstrap-icons/font/bootstrap-icons.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";
import Dogs from './components/Dogs';
import Pets from './components/Pets';
import Cats from './components/Cats';

function App() {
  const [mode, setMode] = useState(() => {
    const savedMode = localStorage.getItem("theme");
    return savedMode ? savedMode : "light";
  });

  const [alert, setAlert] = useState(null);

  useEffect(() => {
    if (mode === "dark") {
      document.body.style.backgroundColor = '#1C1C1E';
      localStorage.setItem("theme", "dark");
    } else {
      document.body.style.backgroundColor = '#F4EEEE';
      localStorage.setItem("theme", "light");
    }
  }, [mode]);

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type
    });
    setTimeout(() => {
      setAlert(null);
    }, 1700);
  };

  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      showAlert("Dark Mode enabled !!!", "success");
    } else {
      setMode('light');
      showAlert("Light Mode enabled !!!", "success");
    }
  };

  return (
    <Router>
      <div className="app-layout">
        <Navbar title="E&S Pet Adoption" mode={mode} toggleMode={toggleMode} />
        <Alert alert={alert} />

        <main className="app-content">
          <Routes>
            <Route exact path="/" element={<Home mode={mode} />} />
            <Route exact path="/Pets" element={<Pets mode={mode} pageSize={8} />} />
            <Route exact path="/Cats" element={<Cats mode={mode} pageSize={8} />} />
            <Route exact path="/Dogs" element={<Dogs mode={mode} pageSize={8} />} />
            <Route exact path="/PetProfile/:id" element={<PetProfile mode={mode} />} />
            <Route exact path="/Helpline" element={<Helpline />} />
            <Route exact path="/Support" element={<Support />} />
            <Route exact path="/RegisterPage" element={<RegisterPage mode={mode} />} />
          </Routes>
        </main>
      <Footer title="E&S Pet Adoption" mode={mode} />
      </div>
    </Router>
  );
}

export default App;