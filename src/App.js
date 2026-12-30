import "./index.css";
import React, { useState, useEffect } from "react";
import Nav from "./components/nav";
import Footer from "./components/footer";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Books from "./pages/books";
import { books } from "./data";
import BookInfo from "./pages/bookInfo";
import Cart from "./pages/cart";

function App() {
  const [cart, setCart] = useState([]);

  function addToCart(book) {
    setCart([...cart, book])
  }

  useEffect(() => {
    console.log(cart);
  }, [cart]);

  return (
    <Router>
      <div className='App'>
        <Nav />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/books' element={<Books books={books} />} />
          <Route
            path='/books/:id'
            element={<BookInfo books={books} addToCart={addToCart} />}
          />
          <Route path='/cart' element={<Cart books={books} />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}
export default App;




// first round of code, more clunky
// function addToCart(book) {
//   const dupeItem = cart.find((item) => +item.id === +book.id);
//   if (dupeItem) {
//     // dupeItem.quantity += 1;
//     setCart(
//       cart.map((item) => {
//         if (item.id === dupeItem.id) {
//           return {
//             ...item,
//             quantity: item.quantity + 1,
//           };
//         } else {
//           return item;
//         }
//       }),
//     );
//   } else {
//     setCart([...cart, { ...book, quantity: 1 }]);
//   }
// }
