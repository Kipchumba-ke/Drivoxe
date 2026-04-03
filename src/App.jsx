import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from "./assets/home"
import GetCarList from './assets/GetCarList';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cars" element={<GetCarList />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
