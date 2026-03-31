import '../App.css'
import GetCarList from './GetCarList';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';


function Home() {
  return (
    <div className='home-container'>
        <div className="home">
            <h1 className='home-title'>DRIVOXE</h1>
            <div className="sections">
                <BrowserRouter>
                <p className='header-section'>Service</p> 
                <p className='header-section'><Link to="/cars">Cars</Link></p>
                <p className='header-section'>Pricing</p>
                <p className='header-section'>About</p>
                <Routes>
                    <Route path="/cars" element={<GetCarList />} />
                </Routes>
                </BrowserRouter>
            </div>
            <div className="hero-content">
                <p className='header-section home-contact'>Contact</p>
                <p className='header-section home-sign'>Sign Up</p>
            </div>
        </div>
        <div className="home-hero">
            <h2 className='home-hero-title'>HOME/CARS</h2>
            <p className='home-hero-description'>Our impressive fleet</p>
        </div>
        <img className='home-hero-image' src='https://i.pinimg.com/736x/ac/ce/2e/acce2e3472f6247aca837ec7651c9903.jpg' alt="Hero Image" />
        
    </div>
    
  );
}

export default Home;