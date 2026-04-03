import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from "./assets/home"
import GetPlaneList from "./assets/GetPlaneList"


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cars" element={<GetPlaneList />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
