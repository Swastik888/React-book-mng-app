import { books } from "./assets/utils/books"
import Bookslist from "./components/Booklist"
import "./components/style.css"
import { useState } from "react"
import Header from "./components/Header"
import { Outlet } from "react-router-dom"
import userContext from "./assets/utils/userContext"
import { Provider } from "react-redux"
import appstore from "./assets/utils/appstore"



function App() {

  const [searchText , setSearchText] = useState("")
  const [allBooks , setallBooke] = useState(books)
  const [userName , setUserName] = useState("Swastik Dutta...")

  function handleEvent(){
    console.log(searchText)
    const filteredBooks = books.filter(
      (book) => book.title.toLowerCase().includes(searchText.toLowerCase()))

      console.log(filteredBooks)
      setallBooke(filteredBooks)
  }

  return(

    <>
    <Provider store={appstore}>
      <userContext.Provider value={{loggedInuser:userName , setUserName}}>
      <Header />
      <Outlet />

    <input type="text" onChange={(e) => setUserName(e.target.value)} />
      <h1 className="main-heading">Book Management App</h1>
      <div className="search">
        <input type="text" placeholder="Search books" className="search-input" onChange={(e)=>setSearchText(e.target.value)} />
        <button className="search-btn" onClick={handleEvent}>Search</button>
      </div>
      <Bookslist bookdetails={allBooks}/>
      </userContext.Provider>
      
    </Provider>
    
    </>
  )
}


export default App
