import React from 'react';
import NavBarPrincipal from './components/navbar';
import SideMenu from './components/sidemenu';
import Footer from './components/footer';
import Banner from './components/banner';
import ProductosDestacados from './components/productos_destacados';


function Home() {
    return (
        <div>
            <NavBarPrincipal />
            <SideMenu />
            <Banner />
            <ProductosDestacados />
            <Footer />
        </div>


    );
}

export default Home;