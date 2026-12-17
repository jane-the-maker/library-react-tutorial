import "./index.css";
import Nav from "./components/nav";
import Footer from "./components/footer";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/home";

function App() {
  return (
    <Router>
      <div className='App'>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
        
        <Nav />
        <Home />
        <Footer />
      </div>
    </Router>
  );
}

export default App;
