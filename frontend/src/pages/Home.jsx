
import { useState } from "react";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Offers from "../components/Offers";
import FoodMenu from "../components/FoodMenu";
import About from "../components/About";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

function Home() {
  const [cart, setCart] = useState([]);

  const handleAddToCart = (item) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (cartItem) => cartItem.id === item.id
      );

      if (existingItem) {
        return prevCart.map((cartItem) =>
          cartItem.id === item.id
            ? {
                ...cartItem,
                quantity: cartItem.quantity + 1,
              }
            : cartItem
        );
      }

      return [...prevCart, { ...item, quantity: 1 }];
    });
  };

  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Offers />

        <FoodMenu onAddToCart={handleAddToCart} />

        <About />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default Home;
