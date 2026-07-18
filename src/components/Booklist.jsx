import { Link } from "react-router-dom"
import Book from "./Book"
import "./style.css"



function Bookslist(props){
    return (
        <>
        <div className="book-list">
            {
            props.bookdetails.map((data) => (
                <Link to={`/book/${data.id}`}>
                    <Book key={data.id} showbook={data}/>
                </Link>
                
            ))
            }
        </div>
        </>
    )
}


export default Bookslist