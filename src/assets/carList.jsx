import dotenv from 'dotenv';
import { useState, useEffect } from 'react';
function getCarList() {
    const [carList, setCarList] = useState([]);

    useEffect(() => {
        const cars = dotenv.config().parsed.CAR_LIST.split(',').map(car => car.trim());
        setCarList(cars);
    }, []);
  return dotenv.config().parsed.CAR_LIST.split(',').map(car => car.trim());
}

export default getCarList;