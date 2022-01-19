import React from 'react'
import Employees from '../components/Employees';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
const Home = () => {
    return (
        <div>
            <Navbar />
            <main>
                <Employees />
            </main>
            <Footer />
        </div>
    )
}

export default Home
