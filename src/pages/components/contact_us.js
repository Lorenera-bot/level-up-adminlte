import React from 'react';

function Contacto() {
    return (

        <div className="content-wrapper">
            {/* Content Header (Page header) */}
            <section className="content-header">
                <div className="container-fluid">
                    <div className="row mb-2">
                        <div className="col-sm-6">
                            <h1 className="m-0">Contacto</h1>
                        </div>
                        <div className="col-sm-6">

                        </div>
                    </div>
                </div>{/* /.container-fluid */}
            </section>
            {/* Main content */}
            <section className="content">
                {/* Default box */}
                <div className="card">
                    <div className="card-body row">
                        <div className="col-5 text-center d-flex align-items-center justify-content-center">
                            <div className>
                                <img
                                    src="/LogoNuevo.png"
                                    alt="Level-Up Logo"
                                    className="brand-image img-circle elevation-3"
                                    style={{ width: '200px' }}
                                />
                                <h2><strong>Level-Up</strong></h2>
                                
                                <p className="lead mb-5">123 Testing Ave, Testtown, 9876 NA<br />
                                    Telefono : +1 234 56789012
                                </p>
                            </div>
                        </div>
                        <div className="col-7">
                            <div className="form-group">
                                <label htmlFor="inputName">Nombre</label>
                                <input type="text" id="inputName" className="form-control" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="inputEmail">E-Mail</label>
                                <input type="email" id="inputEmail" className="form-control" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="inputSubject">Asunto</label>
                                <input type="text" id="inputSubject" className="form-control" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="inputMessage">Mensaje</label>
                                <textarea id="inputMessage" className="form-control" rows={4} defaultValue={""} />
                            </div>
                            <div className="form-group">
                                <input type="submit" className="btn btn-verproductos" defaultValue="Enviar" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* /.content */}
        </div>




    );
}

export default Contacto;