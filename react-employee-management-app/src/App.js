import './App.css';
import Employees from './components/Employees';
import Footer from './components/Footer';
import Navbar from './components/Navbar';

function App() {
  
  return (
    <div>
      <Navbar />
      <main>
        <Employees />
      </main>
      <Footer />
    </div>
  );
}

export default App;
