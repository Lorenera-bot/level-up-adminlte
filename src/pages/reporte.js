import React from 'react';
import NavBarPrincipal from './components/navbar';
import SideMenu from './components/sidemenu';
import Dashboard from './components/dashboard';
import Footer from './components/footer';

function Reporte() {
    return (

        <div>
            <NavBarPrincipal />
            <SideMenu />
            <Dashboard />
            <Footer />
        </div>

    );
}
export default Reporte;