import React, { useState, useEffect } from 'react';
import Axios from 'axios';
import { Link } from 'react-router-dom';
import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';
import Button from 'react-bootstrap/Button';

function ProductosDestacados() {
    const [productos, setProductos] = useState([]);

    useEffect(() => {
        Axios.get('http://localhost:3002/api/productos')
            .then((response) => {
                const destacados = response.data.filter(p => [1, 3, 8].includes(p.id));
                setProductos(destacados);
            });
    }, []);

    return (
        <div className="content-wrapper">
            <h2 className="titulo-principal">-- Productos Destacados --</h2>
            <p className="subtitulo-principal">Revisa los productos que tenemos para ti</p>
            
            <CardGroup className="card-group-gaming">
                {productos.map((producto) => (
                    <Card key={producto.id} className="producto-gaming">
                        <Card.Img variant="top" src={producto.imagen} alt={producto.nombre} className="card-img-gaming"/>
                        <Card.Body className="card-body-gaming">
                            <Card.Title className="card-title-gaming">{producto.nombre}</Card.Title>
                            <Card.Text className="card-text-gaming">{producto.descripcion_corta}</Card.Text>
                            <h4>${producto.precio.toLocaleString('es-CL')} CLP</h4>
                            <Link to={`/productos/${producto.id}`}>
                                <Button className="btn btn-verproductos">Ver Detalles</Button>
                            </Link>
                        </Card.Body>
                    </Card>
                ))}
            </CardGroup>
        </div>
    );
}

export default ProductosDestacados;