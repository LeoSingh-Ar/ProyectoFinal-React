import React from 'react';
import './Tarjetas.css';

function Tarjetas() {
  const tarjetas = [
    {
      imgSrc: "https://i.pinimg.com/736x/de/96/93/de9693ce36da709d6a05fc9face18184.jpg",
      altText: "Electrodomésticos",
      titulo: "Hogar",
    },
    {
      imgSrc: "https://previews.123rf.com/images/designofire/designofire1811/designofire181100027/127621137-tel%C3%A9fono-celular-icono-de-signo-ilustraci%C3%B3n-vectorial-para-uso-personal-y-comercial-icono-de-moda-mi.jpg",
      altText: "Dispositivos",
      titulo: "Celular",
    },
    {
      imgSrc: "https://cdn4.vectorstock.com/i/1000x1000/97/48/living-room-cleaning-line-icon-concept-sign-vector-29769748.jpg",
      altText: "Hogar",
      titulo: "Hogar",
    },
    {
      imgSrc: "https://static.vecteezy.com/system/resources/previews/014/487/696/non_2x/car-pictogram-minimal-line-icon-transportation-illustration-vector.jpg",
      altText: "Automoviles",
      titulo: "Autos",
    },
  ];

  return (
   <div className="containerT">
      <div className="rowT">
        {tarjetas.map(({ imgSrc, altText, titulo }, index) => (
          <div className="tarjeta-itemT" key={index}>
            <div className="cardT">
              <img src={imgSrc} className="card-imgT" alt={altText} />
              <div className="card-bodyT">
                <h5 className="card-titleT">{titulo}</h5>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Tarjetas;
