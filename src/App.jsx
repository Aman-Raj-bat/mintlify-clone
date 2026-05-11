import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Customers from './components/Customers';
import Features from './components/Features';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main>
        <Hero />
        <Customers />
        <Features />
      </main>
      <Footer />
    </div>
  );
}

export default App;
