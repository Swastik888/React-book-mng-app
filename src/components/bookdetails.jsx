import { useParams } from "react-router-dom"
import { books } from "../assets/utils/books"

function Bookdetails(){
    const params = useParams()
    // console.log(book)
    const details = books.filter(book => books.id == params.id) 
    return(
        <>
            <h1>book details with id : {book.id}</h1>
            {details.map(book =>{
                return (
                <>
                    <h3>{details.id}</h3>
                    <h3>{details.author}</h3>
                    <h3>{details.title}</h3>
                    <img src={details.coverImage} alt="" />
                </>
                )
                
            })}
            

        </>
    )
}

export default Bookdetails