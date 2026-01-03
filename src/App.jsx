import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card.jsx'
import CategorySection from './components/CategorySection.jsx'

function App() {

  const techBooks = [
         { 
          title: "Clean Code",
          author: "Robert C. Martin",
          imgSrc: "https://m.media-amazon.com/images/I/41nUxzDHD-L._SY445_SX342_FMwebp_.jpg"
        },
  
       {
          title: "You Don't Know JS",
          author: "Kyle Simpson",
          imgSrc: "https://s3.eu-west-1.amazonaws.com/images.tutorialedge.net/books/you-dont-know-js.jpg"
         }
  ];

  const financeBooks = [
     {
      title: "Rich Dad Poor Dad",
      author: "Robert T. Kiyosaki",
      imgSrc: "https://m.media-amazon.com/images/I/81bsw6fnUiL.jpg"
    },

    {
      title: "The pyschology of money",
      author: "Morgan Housel",
      imgSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFKg5C8s6Mz6aU4mUP9NcLDIRaEfhyQz6jzQ&s"
    }
  ];

   const selfDevelopmentBooks = [
  {
    title: "Ikigai",
    author: "Héctor García & Francesc Miralles",
    imgSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4WtCOxaRVzyLtJ-iC00ykehFg8LOQypmTMQ&s"
  },
  {
    title: "The 7 Habits of Highly Effective People",
    author: "Stephen R. Covey",
    imgSrc: "https://m.media-amazon.com/images/I/71Koyhv2bML.jpg"
  }
];


  return (
  <>
       <div className="bg-gray-900 min-h-screen w-full p-8">
         <CategorySection
       categoryName="Technology"
       books={techBooks}
   />

     <CategorySection
       categoryName="Personal Finance"
       books={financeBooks}
    />

    <CategorySection
     categoryName="Self-Development"
     books={selfDevelopmentBooks}
   />
    </div>
 </>

  )
}

export default App
