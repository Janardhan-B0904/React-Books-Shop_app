import React from 'react'

const Book = ({Book,handlecart}) => {


  return (
    <section>
        <article>
        <img src={Book.img} alt='Book image'/>
        <p>{Book.id}</p>
        <p>{Book.title}</p>

        <p>{Book. author}</p>
        <p>{Book.price}</p>
        <button onClick={()=>handlecart(Book)}>Add to cart</button>
        </article>
    </section>
  )
}

export default Book