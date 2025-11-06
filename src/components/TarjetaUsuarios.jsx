function TarjetaUsuarios({ usuario, onEditar, onEliminar }) {
  const token = localStorage.getItem("accessToken");

  return usuario.length === 0 ? (
    <div className="no-result">
      <p>El nombre ingresado no está disponible.</p>
    </div>
  ) : (
    <div className="lista-usuarios">
      {usuario.map((u) => (
        <div key={u.id} className="card-usuario">
          <img src={u.image} alt="" className="usuario-imagen" />
          <h3>{u.username}</h3>

          <div className="usuario-detalles">
            <p>
              <strong>ID:</strong> {u.id}
            </p>
            <p>
              <strong>Nombre:</strong> {u.firstName} {u.lastName}
            </p>
            <p>
              <strong>Email:</strong> {u.email}
            </p>
            <p>
              <strong>Rol:</strong> {u.company?.title || "Sin Rol"}
            </p>
          

          {token && (
            <div className="botones-acciones-usuario">
              <button
                className="btn-icono1 editar1"
                onClick={() => onEditar(u)}
              >
                <i className="fa-solid fa-user-pen"></i>
              </button>
              <button
                className="btn-icono1 eliminar1"
                onClick={() => onEliminar(u.id)}
              >
                <i className="fa-solid fa-trash"></i>
              </button>
            </div>
          )}
        </div>
        </div>
      ))}
    </div>
  );
}

export default TarjetaUsuarios;
