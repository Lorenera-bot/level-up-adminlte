import React from 'react';
import { Link } from "react-router-dom";

function NavBarPrincipal() {
    return (

        <nav className="main-header navbar navbar-expand navbar-white navbar-light">
            {/* Left navbar links */}
            <ul className="navbar-nav">
                <li className="nav-item">
                    <a className="nav-link" data-widget="pushmenu" href="#" role="button"><i className="fas fa-bars" /></a>
                </li>
                <li className="nav-item d-none d-sm-inline-block">
                    <Link to="/" className="nav-link">Home</Link>
                </li>
                <li className="nav-item d-none d-sm-inline-block">
                    <Link to="/productos" className="nav-link">Productos</Link>
                </li>
                <li className="nav-item d-none d-sm-inline-block">
                    <Link to="/nosotros" className="nav-link">Nosotros</Link>
                </li>
                <li className="nav-item d-none d-sm-inline-block">
                    <Link to="/contacto" className="nav-link">Contacto</Link>
                </li>
            </ul>
            {/* Right navbar links */}
            <ul className="navbar-nav ml-auto">
        
       
                <li className="nav-item">
                    <img
                        src="/Logo-Level_UP.png"
                        alt="Logo"
                        style={{ width: "55px", height: "auto" }}
                    />

                </li>
            </ul>
        </nav>



    );
}

export default NavBarPrincipal;