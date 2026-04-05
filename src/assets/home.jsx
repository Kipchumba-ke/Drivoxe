import '../App.css'
import { Link } from 'react-router-dom';
import { useState } from 'react';
import GetPlaneList from './GetPlaneList';


function Home() {
    const [selectedManufacturer, setSelectedManufacturer] = useState(null);

    const handleClick = (name) => {
        setSelectedManufacturer(name);
    };
    const planes = {
        "plane_manufacturers": [
          { "name": "Airbus", "image": "https://images.pexels.com/photos/36006607/pexels-photo-36006607.jpeg" },
          { "name": "Boeing", "image": "https://images.pexels.com/photos/431538/pexels-photo-431538.jpeg" },
          { "name": "Lockheed Martin", "image": "https://images.pexels.com/photos/17448474/pexels-photo-17448474.jpeg" },
          { "name": "Northrop Grumman", "image": "https://images.pexels.com/photos/34583491/pexels-photo-34583491.jpeg" },
          { "name": "Gulfstream Aerospace", "image": "https://images.pexels.com/photos/8063450/pexels-photo-8063450.jpeg" },
          { "name": "Embraer", "image": "https://images.pexels.com/photos/18389297/pexels-photo-18389297.jpeg" },
          { "name": "Bombardier", "image": "https://images.pexels.com/photos/11935296/pexels-photo-11935296.jpeg" },
          { "name": "Cessna", "image": "https://images.pexels.com/photos/30272218/pexels-photo-30272218.jpeg" },
          { "name": "Beechcraft", "image": "https://images.pexels.com/photos/26618086/pexels-photo-26618086.jpeg" },
          { "name": "Dassault Aviation", "image": "https://images.pexels.com/photos/17802166/pexels-photo-17802166.jpeg" },
          { "name": "Piper Aircraft", "image": "https://images.pexels.com/photos/17529826/pexels-photo-17529826.jpeg" },
          { "name": "Cirrus Aircraft", "image": "https://images.pexels.com/photos/14609253/pexels-photo-14609253.jpeg" },
          { "name": "Pilatus Aircraft", "image": "https://images.pexels.com/photos/24738435/pexels-photo-24738435.jpeg" },
          { "name": "Diamond Aircraft", "image": "https://images.pexels.com/photos/3678748/pexels-photo-3678748.jpeg" },
          { "name": "Honda Aircraft Company", "image": "https://images.pexels.com/photos/27552122/pexels-photo-27552122.jpeg" },
          { "name": "ATR", "image": "https://images.pexels.com/photos/18005207/pexels-photo-18005207.jpeg" },
          { "name": "De Havilland Canada", "image": "https://images.pexels.com/photos/10771831/pexels-photo-10771831.jpeg" },
          { "name": "COMAC", "image": "https://images.pexels.com/photos/32334126/pexels-photo-32334126.jpeg" },
          { "name": "Sukhoi", "image": "https://images.pexels.com/photos/20179535/pexels-photo-20179535.jpeg" },
          { "name": "Antonov", "image": "https://images.pexels.com/photos/16643507/pexels-photo-16643507.jpeg" },
          { "name": "Ilyushin", "image": "https://images.pexels.com/photos/32661207/pexels-photo-32661207.jpeg" },
          { "name": "Tupolev", "image": "https://images.pexels.com/photos/19390224/pexels-photo-19390224.jpeg" },
          { "name": "British Aerospace", "image": "https://images.pexels.com/photos/6504122/pexels-photo-6504122.jpeg" },
          { "name": "McDonnell Douglas", "image": "https://images.pexels.com/photos/33333496/pexels-photo-33333496.jpeg" },
          { "name": "Convair", "image": "https://images.pexels.com/photos/11678676/pexels-photo-11678676.jpeg" },
          { "name": "Learjet", "image": "https://images.pexels.com/photos/18356792/pexels-photo-18356792.jpeg" },
          { "name": "Mooney", "image": "https://images.pexels.com/photos/16091505/pexels-photo-16091505.jpeg" },
          { "name": "Bell", "image": "https://images.pexels.com/photos/5584834/pexels-photo-5584834.jpeg" },
          { "name": "Eurocopter", "image": "https://images.pexels.com/photos/36442035/pexels-photo-36442035.jpeg" },
          { "name": "Sikorsky", "image": "https://images.pexels.com/photos/31458775/pexels-photo-31458775.jpeg" }
        ]
      }
      
      
      
  return (
    <div className='home-container'>
        <div className="home">
            <h1 className='home-title'>DRIVOXE</h1>
            <div className="sections">
                <p className='header-section'>Service</p> 
                <p className='header-section'><Link to="/planes">Planes</Link></p>
                <p className='header-section'>Pricing</p>
                <p className='header-section'>About</p>
            </div>
            <div className="hero-content">
                <p className='header-section home-contact'>Contact</p>
                <p className='header-section home-sign'>Sign Up</p>
            </div>
        </div>
        <div className="home-hero">
            <h2 className='home-hero-title'>HOME/AIRCRAFT</h2>
            <p className='home-hero-desc'>Our impressive fleet</p>
        </div>
        <img className='home-hero-image' src='https://images.pexels.com/photos/19990668/pexels-photo-19990668.jpeg' alt="Plane Photo on tarmac by Jeffry Surianto" />
        <ul className='plane-list'>
        {planes.plane_manufacturers.map((manufacturer, index) => (
            <li key={index} className='plane-item' onClick={()=> handleClick(manufacturer.name)} manufacturer={manufacturer.name}>
                <img className='plane-image' src={manufacturer.image} alt={`${manufacturer.name} logo`} />  
                <span  className='plane-manufacturer'>{manufacturer.name}</span>
            </li>
        ))}
        </ul>

        <div className="plane-results-section">
            <GetPlaneList manufacturer={selectedManufacturer} />
        </div>
        <div className="home-hero-description-section">
            <h3 className='home-hero-description'>FIND YOUR PERFECT PLANE.</h3>
            <p className='home-hero-description'>Explore our extensive fleet of aircraft and book <br/>Your dream Plane with us</p>
            <p className='home-hero-description'><span className='home-hero-description-span'>Let`s Fly with Us</span></p>
        </div>
        
    </div>
    
  );
}

export default Home;