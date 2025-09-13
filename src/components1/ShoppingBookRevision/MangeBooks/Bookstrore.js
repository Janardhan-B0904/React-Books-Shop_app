import React from 'react'
import { list } from '../../Data'
import Book from './Book'
import "../BookStyles/Bookstore.css"


const Bookstrore = ({handlecart}) => {

  return (
    <div className='section'>
        {
            list.map((book)=>(
                <Book  Book={book} handlecart={handlecart}/>
            ))
        }
    </div>
  )
}

export default Bookstrore