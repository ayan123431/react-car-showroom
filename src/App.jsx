import './App.css';
import Navbar from './components/Navbar';
import CarCard from './components/CarCard';
import Profile from './components/Profile';
import Contact from './components/Contact';
import About from './components/About';

function App() {

  const cars = [
    { id: 1, name: "Toyota", model: "Corolla", color: "White", price: "$20,000" },
    { id: 2, name: "Honda", model: "Civic", color: "Black", price: "$22,000" },
    { id: 3, name: "BMW", model: "X5", color: "Blue", price: "$50,000" },
    { id: 4, name: "Audi", model: "A6", color: "Gray", price: "$45,000" },
    { id: 5, name: "Kia", model: "Sportage", color: "Red", price: "$28,000" },
    { id: 6, name: "Hyundai", model: "Elantra", color: "Silver", price: "$24,000" },
    { id: 7, name: "Mercedes", model: "C-Class", color: "White", price: "$55,000" },
    { id: 8, name: "Tesla", model: "Model 3", color: "Black", price: "$60,000" },
    { id: 9, name: "Suzuki", model: "Swift", color: "Blue", price: "$15,000" },
    { id: 10, name: "Ford", model: "Mustang", color: "Yellow", price: "$70,000" }
  ];

  return (
    <div>

      <Navbar />

      <section className="home">
        <h1>Car Collection</h1>

        <div className="card-container">
          {
            cars.map((car) => (
              <CarCard
                key={car.id}
                name={car.name}
                model={car.model}
                color={car.color}
                price={car.price}
              />
            ))
          }
        </div>
      </section>

      <Profile />

      <Contact />

      <About />

    </div>
  );
}

export default App;