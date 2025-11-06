import React from 'react';
import './SeccionOfertas.css';

function SeccionOfertas() {
  const ofertas = [
    {
      imgSrc: "https://tiendadiggit.com.ar/web/image/product.image/9064/image_1024/Samsung%20Galaxy%20A35?unique=c7f1ab6",
      altText: "celular",
      titulo: "Samsung A35",
      precio: "735.000"
    },
    {
      imgSrc: "https://philco.com.ar/media/wysiwyg/pld32hs21ch.jpg",
      altText: "televisor",
      titulo: "Televisor philco 32'",
      precio: "358.000"
    },
    {
      imgSrc: "https://www.megga.com.ar/img_fotos_productos/02141633_RojaFrente.jpg",
      altText: "sillaGamer",
      titulo: "Silla Gamer",
      precio: "162.999"
    },
    {
      imgSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgFQjBVOObB2WTalTskL40dGrHYxq0bFr-aA&s",
      altText: "colchon",
      titulo: "Coclhon Canon",
      precio: "189.900"
    },
    {
      imgSrc: "https://resizer.glanacion.com/resizer/v2/la-freidora-de-aire-se-popularizo-en-todas-las-X2Q3H3ZAQZGUBF74WTGYJLOHW4.png?auth=8cac1d78a1c078524d539cea31d1a85fc52b39f676fb47c0a2b4b94fea6021bf&width=1280&height=854&quality=70&smart=true",
      altText: "Freidora",
      titulo: "Freidora de aire",
      precio: "84.999"
    },
  ];

  return (
    <div className="containerOfertas">
      <div className="rowSO">
        {ofertas.map(({ imgSrc, altText, titulo, precio }, index) => (
          <div className="tarjeta-itemSO" key={index}>
            <div className="cardSO">
              <img src={imgSrc} className="card-imgSO" alt={altText} />
              <div className="card-bodySO">
                <h5 className="card-titleSO">{titulo}</h5>
                <p className="card-precioSO">${precio}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SeccionOfertas;
