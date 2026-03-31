import dotenv from 'dotenv';
import { useState, useEffect } from 'react';
import '../App.css';
function GetCarList() {
    const [carList, setCarList] = useState([]);

    const handleClick = useEffect(() => {
        fetch('https://api.api-ninjas.com/v1/carmakes')
            .then(response => response.json())
            .then(data => console.log(data))
            .catch(error => console.error('Error fetching car list:', error));
    }, []);
  return (
    <div>
        <button onClick={handleClick} className='btn'>Get Car List</button>
        
    </div>
  );
}

export default GetCarList;