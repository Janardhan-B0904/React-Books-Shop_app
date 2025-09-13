
import React, { useState } from 'react'
import Navbar from './components1/ShoppingBookRevision/MangeBooks/Navbar';
import Bookstrore from './components1/ShoppingBookRevision/MangeBooks/Bookstrore';
import MangeCart from './components1/ShoppingBookRevision/MangeBooks/MangeCart';

// const App = () => {
//   return (
//     <div>App</div>
//   )
// }

// export default App
// import { useState } from "react";
// import Amozon from "./components/Amozon";
// import Cart from "./components/Cart";
// import Navbar from "./components/navbar/Navbar";

// function App() {
//   const [active, setActive] = useState(true);
//   const [cart, setCart] = useState([]);
//   const handlecart = (item) => {
    
//     setCart([...cart, item]); 
//   };
//   const handlechange =(item)=>{
//     setCart([item])
//   }
//   console.log(cart);
//   console.log(cart.length);
//   return (
//     <div className="App">
//       <Navbar setShow={setActive} size={cart.length} />
//       {active ? <Amozon handleclick={handlecart} /> : <Cart cartitem={cart} setcart={setCart} handlecahge={handlechange} />}
//     </div>
//   );
// }

// export default App;
// import React, { useState } from 'react'
// import Navbar from './components/ShoppingBookRevision/MangeBooks/Navbar'
// import Bookstrore from './components/ShoppingBookRevision/MangeBooks/Bookstrore'
// import MangeCart from './components/ShoppingBookRevision/MangeBooks/MangeCart'

function App() {
    const [show ,setShow]=useState(true);
    const [cart,setCart]= useState([]);

    const handlecart =(book)=>{
        setCart([...cart,book])
    }
console.log(cart);
  return (
    <div>
        <Navbar handleshow={()=>setShow(!show)} length={cart.length}/>
        {
            show ? <Bookstrore handlecart={handlecart}/> :<MangeCart cart={cart} setcart={setCart}/>
        }

    </div>
  )
}

export default App