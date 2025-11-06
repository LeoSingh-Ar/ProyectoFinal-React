import './Carrousel.css';

const Carrousel = () => {
  return (
    <section className="carrusel-section">
      <div id="miCarousel" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img
              src="https://thumbs.dreamstime.com/b/ofertas-especiales-descuentos-y-promociones-que-hacen-compras-carro-de-la-compra-67947584.jpg"
              className="d-block w-100 imageC"
              alt="Imagen 1"
            />
          </div>
          <div className="carousel-item">
            <img
              src="https://img.freepik.com/foto-gratis/mujer-joven-banner-ventas-chaqueta-cuero-amarillo_23-2148674149.jpg?semt=ais_hybrid&w=740"
              className="d-block w-100 imageC"
              alt="Imagen 2"
            />
          </div>
          <div className="carousel-item">
            <img
              src="https://media.a24.com/p/761c905af2eeba0519e436b9ea85a577/adjuntos/296/imagenes/009/335/0009335067/1200x675/smart/ecommerce-comercio-electronico-foto-snowing-freepikjpg.jpg"
              className="d-block w-100 imageC"
              alt="Imagen 3"
            />
          </div>
        </div>

        {/* Botones de control */}
        <button className="carousel-control-prev" type="button" data-bs-target="#miCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Anterior</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#miCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Siguiente</span>
        </button>
      </div>
    </section>
  );
};

export default Carrousel;
