import React, { useEffect, useState } from "react";

function MangeCart({ cart, setcart }) {
  const [price, setPrice] = useState(0);
  const handleprice = () => {
    let ans = 0;
    cart.map((book) => ans+=book.amount * book.price
    );
    setPrice(ans);
  };
  const handleremove = (id) => {
    const arr = cart.filter((book) => book.id !== id);
    setcart(arr);
    
   
  };
  // const handleincrement =(id,inc)=>{
  // let arr = cart.map((item)=>{
  //   item.id === id ?{...cart,amount:item.amount+inc}:item
  // })
  // cart(arr)
  // }
  
  useEffect(()=>{
    handleprice();

  },[])
  useEffect(()=>{
    handleprice();

  },[handleremove])
  return (
    <div>
      {cart.map((Book) => (
        <div className="d-flex justify-content-evenly">
          <h4>{Book.id}</h4>
          <img src={Book.img} alt="Book img" width="" height="100" />
          <p>{Book.author}</p>
          <div>
            {/* <button onClick={()=>handleincrement(Book,1)}>+</button> */}
            <button>-</button>
          </div>
          <p>{Book.price}</p>
          <button onClick={() => handleremove(Book.id)}>Handle Remove</button>
        </div>
      ))}
      <h1>Total Price of the Cart:{price}/-</h1>
    </div>
  );
}

export default MangeCart;
