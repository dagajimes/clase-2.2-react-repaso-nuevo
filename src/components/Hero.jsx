import React from 'react'

const Hero = () => {
  return (
    <>
     <section className="bg-primary text-white py-5" style={{ minHeight: '60vh' }}>
      <div className="container">
        <div className="row align-items-center min-vh-60">
          {/* Columna principal */}
          <div className="col-lg-8 col-md-10 mx-auto text-center">
            {/* Logo o nombre de empresa */}
            <div className="mb-4">
              <h1 className="display-4 fw-bold animate__animated animate__fadeInDown">
                SERMI BOMBAS 5 C.A.
              </h1>
            </div>

            {/* Servicios principales */}
            <div className="mb-5">
              <p className="lead fs-4 mb-4 animate__animated animate__fadeInUp">
                Reparación, Fabricación, Instalación, Montaje, 
                Preservación y Arranque de Bombas Centrífugas y Equipos Rotativos
              </p>
              
              <div className="bg-dark bg-opacity-25 p-4 rounded-4 mb-5 animate__animated animate__zoomIn">
                <h3 className="h2 fw-bold mb-3">
                  Expertos en el reacondicionamiento y puesta en marcha de 
                  bombas centrífugas y equipos rotativos
                </h3>
                <div className="badge bg-warning text-dark fs-6 px-3 py-2 fw-bold">
                  Más de 25 años de experiencia
                </div>
              </div>
            </div>

            {/* Botones principales */}
            <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center animate__animated animate__fadeInUp">
              <a 
                href="https://sermibombas5ca.com/#contacto" 
                className="btn btn-warning btn-lg px-5 fw-bold shadow-lg hover-lift"
              >
                📞 Solicite una Asesoría
              </a>
              <a 
                href="https://sermibombas5ca.com/#servicios" 
                className="btn btn-outline-light btn-lg px-5 fw-bold shadow-lg hover-lift"
              >
                🔧 Conozca Nuestros Servicios
              </a>
            </div>
          </div>
        </div>

        {/* Elementos decorativos */}
        <div className="position-absolute top-50 start-0 translate-middle-y d-none d-lg-block">
          <div className="bg-warning rounded-circle p-3 opacity-25" style={{ width: '100px', height: '100px' }}></div>
        </div>
        <div className="position-absolute bottom-0 end-0 d-none d-lg-block">
          <div className="bg-light rounded-circle p-4 opacity-10" style={{ width: '150px', height: '150px' }}></div>
        </div>
      </div>

      <style jsx>{`
        .hover-lift {
          transition: all 0.3s ease;
        }
        .hover-lift:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.3) !important;
        }
        @media (max-width: 768px) {
          .min-vh-60 {
            min-height: 60vh;
          }
        }
      `}</style>
    </section>
    </>
  )
}

export default Hero