import React from 'react'
import Card from './Card.jsx'

function CategorySection({categoryName, books}) {
  return (
    <div className="mb-8">
      <h2 className="text-xl text-white font-semibold mb-4 text-center">
            {categoryName}
      </h2>
      <div className="flex gap-4 justify-center">
       {books.map((book, index) => (
        <Card
        key={index}
        title={book.title}
        author={book.author}
        imgSrc={book.imgSrc}
         />
    ))}


      </div>
   </div>
  )
}

export default CategorySection