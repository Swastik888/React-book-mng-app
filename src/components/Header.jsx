import { Link } from "react-router-dom";
import "./navbar.css";
import { useContext } from "react";
import userContext from "../assets/utils/userContext";
import { useSelector } from "react-redux";

function Header(){

    const user = useContext(userContext)

    const cartItems = useSelector ((store) => store.cart.items)
    console.log(cartItems)

    return (
        <>

        <div className="nav">
            <ul className="list">
                <Link to="/">
                <li className="home">HOME</li>
                </Link>

                <Link to="/About">
                <li className="about">ABOUT</li>
                </Link>

                <Link to="/Contact">
                <li className="contact">CONTACT</li>
                </Link>

                <Link to="/Demo">
                <li className="demo">DEMO</li>
                </Link>

                <Link to="/Memo">
                <li className="demo">MEMO</li>
                </Link>

                <li className="user">{user.loggedInuser}</li>

                <li>{cartItems.length} Items in the cart</li>

            </ul>
            </div>
        </>
    )
}

export default Header