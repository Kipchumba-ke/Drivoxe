import { useState, useEffect } from 'react';
import '../App.css';

function GetPlaneList({ manufacturer }) {
    const [planeList, setPlaneList] = useState([]);
    const [loading, setLoading] = useState(false); // Track loading state
    const apiKey = import.meta.env.VITE_API_KEY;

    useEffect(() => {
        if (!manufacturer) return;

        setLoading(true);
        fetch(`https://api.api-ninjas.com/v1/aircraft?manufacturer=${manufacturer}`, { 
            headers: { 'X-Api-Key': apiKey }
        })
            .then(response => response.json())
            .then(data => {
                setPlaneList(data);
                setLoading(false);
            })
            .catch(error => {
                console.error('Error fetching plane list:', error);
                setLoading(false);
            });
    }, [manufacturer, apiKey]);

    if (loading) return <p>Loading plane list...</p>;
    if (!manufacturer) return <p>Select a manufacturer to see planes.</p>;

    return (
        <div>
            {planeList.length > 0 ? (
                planeList.map((plane, index) => (
                    <div key={index} className='plane-card'>
                        <p><strong>Manufacturer:</strong> {plane.manufacturer}</p>
                        <p><strong>Model:</strong> {plane.model}</p>
                        <p><strong>Engine Type:</strong> {plane.engine_type}</p>
                        <p><strong>Engine Thrust (lbs/ft):</strong> {plane.engine_thrust_lb_ft}</p>
                        <p><strong>Max Speed (knots):</strong> {plane.max_speed_knots}</p>
                        <p><strong>Cruise Speed (knots):</strong> {plane.cruise_speed_knots}</p>
                        <p><strong>Ceiling (ft):</strong> {plane.ceiling_ft}</p>
                        <p><strong>Range (nm):</strong> {plane.range_nautical_miles}</p>
                    </div>
                ))
            ) : (
                <p>No planes found for this manufacturer.</p>
            )}
        </div>
    );
}

export default GetPlaneList;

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