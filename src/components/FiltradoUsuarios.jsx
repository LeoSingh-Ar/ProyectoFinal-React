import '../EstilosUsuario.css'

function FiltradoUsuarios({ value, onChange }){
    return (
        <div className='filtradoUsuarios'>
            <h1>Listado de Usuarios</h1>
            <input type="text" placeholder="Buscar por nombre o apellido" value={value} onChange={onChange}/>
        </div>
    )
}

export default FiltradoUsuarios;