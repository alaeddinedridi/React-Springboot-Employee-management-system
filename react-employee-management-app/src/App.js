import './App.css';
import Home from './pages/Home'
import {Routes,Route} from 'react-router-dom'
import AddEmployee from './pages/AddEmployee';
function App() {
  
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="employee/add" element={<AddEmployee />} />
        <Route path="employee/update/:id" element={<AddEmployee />} />
      </Routes>
      
    </div>
  );
}

export default App;
