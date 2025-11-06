import { useState } from "react";
import { toast } from 'react-toastify';
import '../EstilosUsuario.css'

function EdicionUsuario({ usuario, onCancelar, onGuardar }) {

    /*Seccion estado del formulario*/

    const [formData, setFormData] = useState({
        username: usuario.username,
        firstName: usuario.firstName,
        lastName: usuario.lastName,
        email: usuario.email
    });

    /*Manejo de cambios en los inputs*/

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    /*Envio de datos a la API*/

    const handleSubmit = async (e) => {
        e.preventDefault();

        const soloLetras = /^[A-Za-z]+$/;

        if (!soloLetras.test(formData.firstName)) {
            toast.error("El nombre solo debe contener letras.");
            return;
        }

        if (!soloLetras.test(formData.lastName)) {
            toast.error("El apellido solo debe contener letras.");
            return;
        }

        const datosActualizados = {
            username: formData.username,
            firstName: formData.firstName,
            lastName: formData.lastName,
            email: formData.email,
            company: usuario.company
        };

        try {
            const res = await fetch(`https://dummyjson.com/users/${usuario.id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(datosActualizados)
            });

            if (!res.ok) throw new Error("Error al actualizar usuario");

            const data = await res.json();


            const usuarioActualizado = {
                ...usuario,
                ...data
            };

            onGuardar(usuarioActualizado);
            toast.success("Usuario actualizado correctamente");

        } catch {
            toast.success("Error al querer actulizar el usuario");
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit} className="formulario-edicion">
                <h2>Editar Usuario</h2>

                <label>Username:</label>

                <input type="text" name="username" value={formData.username} onChange={handleChange} required />

                <label>Nombre:</label>

                <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} required />

                <label>Apellido:</label>

                <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} required />

                <label>Email:</label>

                <input type="email" name="email" value={formData.email} onChange={handleChange} required />

                <div className="botones">
                    <button type="submit">Guardar</button>
                    <button type="button" onClick={onCancelar}>Cancelar</button>
                </div>
            </form>
        </div>

    );
}

export default EdicionUsuario;
