
import './index.css'
import Home from './Components/Home/Home'
import Register from './Components/Register/Register';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DoctorDashboard from './Components/Doctor/DoctorDashboard/DoctorDashboard';
import DoctorLogin from './Components/Doctor/DoctorLogin/DoctorLogin';
import LaboratoryDashboard from './Components/LaboratoryDashboard/LaboratoryDashboard';
function App() {
  return (
   <>
    <Router>
      <Routes>
 <Route path="/" element={<Home />} />
  <Route path="/register" element={<Register />} />
        
        <Route path="/doctor/login" element={<DoctorLogin />} />
        <Route path="/doctor/dashboard" element={<DoctorDashboard />} />
          <Route path='/laboratory/dashboard'element={<LaboratoryDashboard/>}/>

      </Routes>
      </Router>
  
  
   </>
  );
}

export default App
