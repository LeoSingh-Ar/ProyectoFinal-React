import { useEffect, useState } from 'react';
import './UsuarioLogueado.css';

function UsuarioLogueado() {
  const [nombre, setNombre] = useState(null);
  const [apellido, setApellido] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    const nombreGuardado = localStorage.getItem('userName');
    const apellidoGuardado = localStorage.getItem('userLastName');
    const tokenGuardado = localStorage.getItem('accessToken');

    if (nombreGuardado && apellidoGuardado && tokenGuardado) {
      setNombre(nombreGuardado);
      setApellido(apellidoGuardado);
      setToken(tokenGuardado);
    }
  }, []);

  return (
    <div className="usuario-logueado">
      {nombre && apellido && token ? (
        <>Bienvenido/a <strong>{nombre} {apellido}</strong></>
      ) : (
        <>Iniciar sesión</>
      )}
    </div>
  );
}

export default UsuarioLogueado;
