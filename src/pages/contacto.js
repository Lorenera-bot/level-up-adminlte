import React from 'react';
import NavBarPrincipal from './components/navbar';
import Footer from './components/footer';
import ContactoUS from './components/contact_us';
import SideMenu from './components/sidemenu';


function Contacto() {
    return (

        <div>
            <NavBarPrincipal />
            <SideMenu />
            <ContactoUS />
            <Footer />

        </div>


    );
}

export default Contacto;