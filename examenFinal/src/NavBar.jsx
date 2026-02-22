import { Link } from "react-router-dom"
import './NavBar.css'

export default function NavBar(){
    return (
        <nav className="navbar">
            <Link to="ejercicio1" className="linkNavBar">
            <h3>Ejercicio 1</h3>
            </Link>

            <Link to="ejercicio2" className="linkNavBar">
            <h3>Ejercicio 2</h3>
            </Link>
        </nav>
    )
}