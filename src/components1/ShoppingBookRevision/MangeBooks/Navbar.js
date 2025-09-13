import React from 'react'
import "../BookStyles/Navbar.css"
import { Cart } from 'react-bootstrap-icons';

const Navbar = ({handleshow,length}) => {
  return (
    <nav>
<h1 onClick={handleshow}>My Shoping Books Cart</h1>
<span className="d-flex" onClick={handleshow}>
<i class="bi bi-cart-plus"></i>
<p  >+{length}</p>
</span>
    </nav>
  )
}

export default Navbar;