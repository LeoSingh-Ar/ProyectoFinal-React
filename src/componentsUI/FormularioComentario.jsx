import { useState } from 'react';
import { toast } from 'react-toastify';
import './ListarComentarios.css';

const FormularioComentario = ({ onComentarioAgregado, postId = 3 }) => {
  const [comentario, setComentario] = useState('');
  const token = localStorage.getItem('accessToken');
  const userId = Number(localStorage.getItem('userId'));
  const username = localStorage.getItem('userName');

 const enviarComentario = async () => {
  if (!comentario.trim()) {
    toast.error("El comentario no puede estar vacío");
    return;
  }

  if (comentario.trim().length < 10) {
    toast.error("El comentario debe tener al menos 10 caracteres");
    return;
  }
    try {
      const res = await fetch('https://dummyjson.com/comments/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          body: comentario,
          postId,
          userId,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Error al enviar el comentario");
      }

      const data = await res.json();

      const nuevoComentario = {
        ...data,
        user: {
          username: username,
        },
      };

      toast.success("Comentario enviado con éxito");
      onComentarioAgregado(nuevoComentario);
      setComentario('');
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="formulario-comentario">
      <textarea
        value={comentario}
        onChange={(e) => setComentario(e.target.value)}
        placeholder="Escribe tu comentario aquí..."
        className="border p-2 w-full mb-2"
      />
      <button
        onClick={enviarComentario}
        className="bg-purple-600 text-white px-4 py-2 rounded"
      >
        Enviar comentario
      </button>
    </div>
  );
};

export default FormularioComentario;
