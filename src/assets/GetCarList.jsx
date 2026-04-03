import { useState, useEffect } from 'react';
import '../App.css';

function GetCarList() {
    const [carList, setCarList] = useState([]);
    const apiKey = import.meta.env.VITE_API_KEY; 

    const handleClick = useEffect(() => {
        fetch('https://api.api-ninjas.com/v1/aircraft?manufacturer=Gulfstream', { headers: {'X-Api-Key': apiKey}})
            .then(response => response.json())
            .then(data => setCarList(data))
            .catch(error => console.error('Error fetching car list:', error));
    }, []);
  return (
    <div>
        {carList.length > 0 ? (
            
                carList.map((car, index) => (
                    <div key={index} className='car-card'>
                     <p>Manufacturer: {car.manufacturer}</p> 
                     <p>Model: {car.model}</p>
                     <p>Engine Type: {car.engine_type}</p>
                     <p>Engine Thrust Pouns/Feet: {car.engine_thrust_lb_ft}</p>
                     <p>Maximum Speed(Knots): {car.max_speed_knots}</p>
                    <p>Cruise Speed(knots): {car.cruise_speed_knots}</p>
                    <p>Ceiling(ft): {car.ceiling_ft}</p>
                    <p>Takeoff Ground Run(ft): {car.takeoff_ground_run_ft}</p>
                    <p>Landing Ground Roll(ft): {car.landing_ground_roll_ft}</p>
                    <p>Gross Weight(lbs): {car.gross_weight_lbs}</p>
                    <p>Empty Weight(lbs): {car.empty_weight_lbs}</p>
                    <p>Length(ft): {car.length_ft}</p>
                    <p>Height(ft): {car.height_ft}</p>
                    <p>Wing Span(ft): {car.wing_span_ft}</p>
                    <p>Range(nautical miles): {car.range_nautical_miles}</p>
                      
                      </div>
                ))
            
        ) : (
            <p>Loading car list...</p>
        )}
        
    </div>
  );
}

export default GetCarList;

// [1 item
//   0:{15 items
//   "manufacturer":"Gulfstream Aerospace"
//   "model":"G550"
//   "engine_type":"Jet"
//   "engine_thrust_lb_ft":"15385"
//   "max_speed_knots":"590"
//   "cruise_speed_knots":"566"
//   "ceiling_ft":"51000"
//   "takeoff_ground_run_ft":"5910"
//   "landing_ground_roll_ft":"2770"
//   "gross_weight_lbs":"91000"
//   "empty_weight_lbs":"47900"
//   "length_ft":"96.417"
//   "height_ft":"25.833"
//   "wing_span_ft":"93.5"
//   "range_nautical_miles":"6750"
//   }