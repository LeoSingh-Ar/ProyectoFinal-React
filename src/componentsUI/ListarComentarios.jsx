import { useEffect, useState } from 'react';
import FormularioComentario from './FormularioComentario';
import './ListarComentarios.css';

const ListarComentarios = () => {
  const [comentarios, setComentarios] = useState([]);
  const [filtro, setFiltro] = useState('');
  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  const token = localStorage.getItem('accessToken');

  useEffect(() => {
    fetch('https://dummyjson.com/comments')
      .then(res => res.json())
      .then(data => setComentarios(data.comments));
  }, []);

  const comentariosFiltrados = comentarios.filter(com =>
    com.body.toLowerCase().includes(filtro.toLowerCase())
  );

  const agregarComentarioALista = (nuevoComentario) => {
    setComentarios([nuevoComentario, ...comentarios]);
    setMostrarFormulario(false);
  };

  return (
    <div className="p-4">
      
      <h2 className="text-xl font-bold mb-4">Comentarios</h2>

      <div className="flex items-center gap-2 mb-4">
  <input
    type="text"
    placeholder="Buscar por comentario..."
    value={filtro}
    onChange={(e) => setFiltro(e.target.value)}
    className="border p-2 w-full"
  />
  {token && (
    <button
      onClick={() => setMostrarFormulario(!mostrarFormulario)}
      className="boton-agregar"
      title={mostrarFormulario ? 'Cancelar' : 'Nuevo comentario'}
    >
      <i className={`bi ${mostrarFormulario ? 'bi-x-circle-fill' : 'bi-pencil-fill'} text-2xl`}></i>
    </button>
  )}
</div>


      {mostrarFormulario && (
        <FormularioComentario onComentarioAgregado={agregarComentarioALista} />
      )}
      <div className="lista-comentarios">
        {comentariosFiltrados.map(com => (
          <div key={com.id} className="tarjeta-comentario">
            <p><strong>Usuario:</strong> {com.user.username}</p>
            <p><strong>Comentario:</strong> {com.body}</p>
          </div>
        ))}
      </div>

      
    </div>
  );
};

export default ListarComentarios;
