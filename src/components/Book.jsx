// import { books } from "../assets/utils/books"
import { useContext } from "react"
import "./style.css"
import userContext from "../assets/utils/userContext"
import { useDispatch } from "react-redux"
import { addItem } from "../assets/utils/cartSlice"

function Book(props){

    function handleAddBook(item){
        dispatch(addItem(item))
    }
    
    return (
        <>

        <div className="book-card">
            <img className="book-cover" src={props.showbook.coverImage} alt="" width="200px" height="200px"/>
            <div className="book-details">
                <h3 className="book-title">{props.showbook.title}</h3>
                <h5 className="book-author">{props.showbook.author}</h5>
                <p className="book-description">{props.showbook.description}</p>
                {/* <p className="book-author">{useContext(userContext)}</p> */}
            </div>
        </div>
        <button onClick={() => handleAddBook(item)}>Add to cart</button>
            
        
        </>
    )
}


export default Book