import TarjetaUsuarios from "./TarjetaUsuarios";
import '../EstilosUsuario.css'

function ListaUsuarios({usuario, onEditar, onEliminar}) {
    return (
        <div className="listaUsuario">
            <TarjetaUsuarios usuario={usuario} onEditar={onEditar} onEliminar={onEliminar}></TarjetaUsuarios>
        </div>
    );
};

export default ListaUsuarios;
