import React from 'react';
import NavBarPrincipal from './components/navbar';
import SideMenu from './components/sidemenu';
import DetalleProducto from './components/detalle_producto';
import Footer from './components/footer';


function Producto() {
    return (

        <div>
            <NavBarPrincipal />
            <SideMenu />
            <DetalleProducto />
            <Footer />
        </div>

    );
}
export default Producto;