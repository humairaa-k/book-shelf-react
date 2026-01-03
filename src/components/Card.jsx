import React from 'react'

function Card({title, author ,imgSrc}) {
  return (
    <div className="border border-gray-200 rounded-lg bg-white shadow-sm overflow-hidden w-56">
      
      <img
        src={imgSrc}
        alt={`book cover of ${title}`}
        className="w-full h-48 object-cover"
      />

      <div className="p-4">
        <h4 className="text-gray-900 font-semibold text-base">
         {title}
        </h4>
        <p className="text-gray-500 text-sm mt-1">
         {author}
        </p>
      </div>

    </div>
  );
}

export default Card;





