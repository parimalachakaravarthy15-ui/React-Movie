import react from "react";
import "./navbar.css"
function Navbar()
{
    return(
        <>
            <div className="nav">
            <h1 className="he1">LOGOBAKARY</h1>
            <ul className="list"> 
                <li><a href="#Service">Service </a></li>
                <li><a href="#Projects">Projects </a></li>
                <li><a href="#About">About</a></li>
                <li><button className="btn1">Contact</button></li>
            </ul>
        </div>
        </>
    )
}
export default Navbar