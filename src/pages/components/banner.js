import React from 'react';
import Carousel from 'react-bootstrap/Carousel';

function Banner () {
    return(
        <div className="content-wrapper">
         <Carousel>
            <Carousel.Item>
                <img
                    className="d-block w-100"
                    src="/dist/img/banner2.png"
                    alt="First slide"
                    style={{ height: '400px', objectFit: 'cover' }}
                />
                <Carousel.Caption>
                    <h3>Bienvenidos a Level-UP Gamer</h3>
                    <p>En esta tienda virtual encontrarás los mejores Productos gaming.</p>
                </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
                <img
                    className="d-block w-100"
                    src="/dist/img/banner3.png"
                    alt="Second slide"
                    style={{ height: '400px', objectFit: 'cover' }}
                />
                <Carousel.Caption>
                    <h3>Ofertas gammer</h3>
                    <p>Novedades y Descuento.</p>
                </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
                <img
                    className="d-block w-100"
                    src="/dist/img/banner4.jpg"
                    alt="Third slide"
                    style={{ height: '400px', objectFit: 'cover' }}
                />
                <Carousel.Caption>
                    <h3>Level-Up Gamer</h3>
                   </Carousel.Caption>
            </Carousel.Item>
        </Carousel>
        </div>

    );
}
export default Banner;