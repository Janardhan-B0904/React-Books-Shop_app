// import React, { useEffect, useState } from "react";
// import "./styles/Cart.css";

// const Cart = ({ cartitem, handlecahge, setcart }) => {
//   const [price, setPrice] = useState(0);
//     const handleprice = (cartitem) => {
//     let ans = 0;
//     cartitem.map((item) => (ans += item.amount * item.price));
//     setPrice(ans);
//   };
//   const handleremove = (id) => {
//     let arr = cartitem.filter((item) => item.id !== id);
//     setcart(arr);
//     handleprice();
//   };
//   useEffect(() => {
//     handleprice(cartitem);
//   }, [handleremove]);
//   return (
//     <article>
//       {cartitem.map((cart) => (
//         <div className="cart-box" key={cart.id}>
//           <div className="cart-img">
//             <img src={cart.img} alt="img"></img>
//             <p>{cart.title}</p>
//             <p>{cart.amount}</p>
//           </div>

//           <div>
//             <button onClick={()=>handlecahge(cart)}>+</button>

//             <button onClick={()=>handlecahge(cart)}>-</button>
//           </div>
//           <div>
//             <span>{cart.price}</span>
//             <button onClick={()=>handleremove(cart.id)}>Remove</button>
//           </div>
//         </div>
//       ))}
//       <div className="total">
//         <span>Total price of your cart</span>
//         <span> Rs-{price}</span>
//       </div>
//     </article>
//   );
// };

// export default Cart;
