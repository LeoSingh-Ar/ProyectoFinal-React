import { useEffect, useState } from 'react'
import { toast } from 'react-toastify';
import '../EstilosUsuario.css'
import carga from '../assets/180-ring.svg'
import ListaUsuarios from '../components/ListaUsuarios';
import FiltradoUsuarios from '../components/FiltradoUsuarios';
import EdicionUsuario from '../components/EdicionUsuario'

function PrincipalUsuarios() {

    /*Seccion estados y gestion de datos*/ 

    const [users, setUsers] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [usuarioEditando, setUsuarioEditando] = useState(null);

    /*Carga de datos y manejo de errores desde la API*/ 

    useEffect(() => {
        fetch('https://dummyjson.com/users')
            .then(res => {
                if (!res.ok) throw new Error('Error al obtener los usuarios');
                return res.json()
            }).then(data => {
                setUsers(data.users);
                setFiltered(data.users);
                setLoading(false);
            }).catch(err => {
                setError(err.message);
                setLoading(false);
            });

    }, []);

    /*Manejo de busqueda de usuarios filtrados segun su nombre y apellido*/ 

    const handleSearchChange = (e) => {
        const term = e.target.value.toLowerCase();
        setSearch(term);
        const resultados = users.filter((u) =>
            `${u.firstName} ${u.lastName}`.toLowerCase().includes(term)
        );
        setFiltered(resultados);
    };

    /*Gestion de edicion de usuarios*/ 
    /*------------------------------------------------------------*/ 

    const handleEditarUsuario = (usuario) => {
        setUsuarioEditando(usuario);
    };

    const handleGuardarCambios = (usuarioActualizado) => {
        const nuevosUsuarios = users.map(u => u.id === usuarioActualizado.id ? {...u, ...usuarioActualizado} : u);
        setUsers(nuevosUsuarios);
        setFiltered(nuevosUsuarios.filter((u) =>
            `${u.firstName} ${u.lastName}`.toLowerCase().includes(search)
        ));
        setUsuarioEditando(null); // volver a la tabla
    };

    const handleCancelarEdicion = () => {
        setUsuarioEditando(null);
    };

    const handleEliminar = async (id) => {
        const confirmacion = confirm("¿Estás seguro de eliminar este usuario?");
        if (!confirmacion) return;

        try {
            const res = await fetch(`https://dummyjson.com/users/${id}`, {
                method: 'DELETE'
            });
            if (!res.ok) throw new Error('Error al eliminar usuario');

            // Eliminamos el usuario de la lista local
            const nuevosUsuarios = users.filter(u => u.id !== id);
            setUsers(nuevosUsuarios);
            setFiltered(nuevosUsuarios.filter((u) =>
                `${u.firstName} ${u.lastName}`.toLowerCase().includes(search)
            ));

            toast.success("Usuario eliminado correctamente");

        } catch (err) {
            toast.error("Error al eliminar usuario");
        }
    };

    /*------------------------------------------------------------*/ 

    /*Manejo de errores*/

    if (loading) {
        return (
            <div className='iconoCarga'>
                <img src={carga} alt="Cargando..." />
            </div>
        );
    }


    if (error) return <p>Error: {error}</p>;

    return (
        <div className='principalUsuarios'>
            {usuarioEditando ? (
                <EdicionUsuario
                    usuario={usuarioEditando}
                    onGuardar={handleGuardarCambios}
                    onCancelar={handleCancelarEdicion}
                />
            ) : (
                <>
                    <FiltradoUsuarios value={search} onChange={handleSearchChange} />
                    <ListaUsuarios
                        usuario={filtered}
                        onEditar={handleEditarUsuario}
                        onEliminar={handleEliminar}
                    />
                </>
            )}
        </div>
    )
}

export default PrincipalUsuarios;
