import { Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import './App.css';
import Interfaz from './componentsUI/Interfaz';
import Header from './componentsUI/Header';
import Footer from './componentsUI/Footer';
import FormularioClientes from './componentsUI/FormularioClientes';
import PrincipalUsuarios from './pages/PrincipalUsuarios';
import Login from './components/Login'
import ListarComentarios from './componentsUI/ListarComentarios';
import 'react-toastify/dist/ReactToastify.css'
import Dashboard from './componentsDashboard/Dashboard';


function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<Interfaz />} />
        <Route path="/crearUsuario" element={<FormularioClientes />} />
        <Route path="/buscarUsuario" element={<PrincipalUsuarios />} />
        <Route path="/listarComentarios" element={<ListarComentarios />} />
        <Route path="/Dashboard" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
      </Routes>
      <Footer />
      <ToastContainer />
    </div>
  );
}
export default App;
