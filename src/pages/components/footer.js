import React from 'react';

function Footer(){

    return(
        <footer className="bg-primary text-white mt-5">
            {/* Contenido principal del footer */}
            <div className="container">
                <div className="row py-4 align-items-center footer-content">
                    {/* Información de la empresa */}
                    <div className="col-lg-6 footer-info">
                        <h5 className="fw-bold">Level-Up Gamer S.A.</h5>
                        <p className="mb-2">Trabajando con la mejor tecnología para gamers</p>
                    </div>
                    
                    {/* Botones de descarga */}
                    <div className="col-lg-6 footer-downloads">
                        <div className="download-buttons">
                            {/* App Store */}
                            <a 
                                href="https://apps.apple.com/app/id[TU-ID-DE-APP]"
                                target="_blank" 
                                rel="noopener noreferrer"
                                aria-label="Descargar en la App Store"
                            >
                                <img 
                                    style={{width: '150px', height: 'auto'}}
                                    src="https://tools.applemediaservices.com/api/badges/download-on-the-app-store/black/es-es?size=250x83"
                                    alt="Descargar en la App Store"
                                    className="img-fluid"
                                />
                            </a>

                            {/* Google Play */}
                            <a 
                                href="https://play.google.com/store/apps/details?id=[TU-ID-DE-APP]"
                                target="_blank" 
                                rel="noopener noreferrer"
                                aria-label="Descargar en Google Play"
                            >
                                <img 
                                    style={{width: '150px', height: 'auto'}}
                                    src="https://play.google.com/intl/es-419/badges/static/images/badges/es-419_badge_web_generic.png"
                                    alt="Disponible en Google Play"
                                    className="img-fluid"
                                />
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Línea separadora */}
            <div className="border-top border-white border-opacity-25"></div>

            {/* Copyright */}
            <div className="container">
                <div className="row py-3">
                    <div className="col-12 text-center">
                        <p className="mb-1 copyright">©2025 Level-Up Gamer. Todos los derechos reservados.</p>
                    </div>
                </div>
            </div>

            {/* Botón flotante de WhatsApp */}
            <div className="whatsapp-fixed">
                <a 
                    href="https://wa.me/+56950930673?text=Hola, Quisiera inscribirme en la plataforma de Level-Up Gamer"
                    target="_blank" 
                    rel="noopener noreferrer"
                >
                    <i className="bi bi-whatsapp"></i> Chatear por WhatsApp
                </a>
            </div>
        </footer>
    );
}

export default Footer;