import imagen1 from '../assets/blackfriday.jpg'
import imagen2 from '../assets/cibermonday.jpg'
import videoPrueba from '../assets/hotsale.mp4'
import { useState } from 'react';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';
import './Login.css'

function Login() {

    const navigate = useNavigate();

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);

    const login = async () => {
        try {
            const res = await fetch('https://dummyjson.com/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    username,
                    password,
                }),
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.message || 'Usuario o contraseña incorrecto');
            }

            const data = await res.json();

            console.log("Respuesta login:", data);

            setToken(data.accessToken);
            toast.success('Inicio de sesion exitoso');
            localStorage.setItem('accessToken', data.accessToken);

            const userRes = await fetch('https://dummyjson.com/auth/me', {
                method: 'GET',
                headers: {
                    Authorization: `Bearer ${data.accessToken}`,
                },
            });


            const userData = await userRes.json();
            setUser({ name: userData.firstName, lastName: userData.lastName });


            localStorage.setItem('userName', userData.firstName);
            localStorage.setItem('userLastName', userData.lastName);
            localStorage.setItem('userId', userData.id);

            console.log(userData);

            setTimeout(() => {
                navigate('/');
            }, 700)

        } catch (err) {
            toast.error(err.message);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        login();
    };

    return (
        <div className='contenedor-principal'>
            <div className='contenedor-login'>
                <h2>Iniciar sesion</h2>
                <form onSubmit={handleSubmit}>
                    <div className='input-field'>
                        <div className="input-group">
                            <input
                                type="text"
                                className="user"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                            <label>Usuario</label>
                        </div>

                        <div className="input-group">
                            <input
                                type="password"
                                className="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            <label>Contraseña</label>
                        </div>
                    </div>

                    <button type="submit">Iniciar sesión</button>
                </form>

            </div>
            <div className='contenedor-imagen'>
                <div className="carrusel-bootstrap carousel-fade" data-bs-ride="carousel" >
                    <div className="contenido-carousel carousel-inner">
                        <div className="imagen-carousel carousel-item active">
                            <video src={videoPrueba} autoPlay muted playsInline></video>
                        </div>
                        <div className="imagen-carousel carousel-item">
                            <img src={imagen1} />
                        </div>
                        <div className="imagen-carousel carousel-item">
                            <img src={imagen2} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login;
