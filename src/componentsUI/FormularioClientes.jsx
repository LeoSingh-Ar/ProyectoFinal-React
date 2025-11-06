import { useState } from 'react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const initialForm = {
  firstName: '',
  lastName: '',
  age: '',
  birthDate: '',
  email: '',
  username: '',
};

const FormularioClientes = () => {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Validaciones
    if (!/^[A-Za-z]+$/.test(form.firstName)) {
       toast.error("❌ El nombre solo debe contener letras");
    return;}
    if (!/^[A-Za-z]+$/.test(form.lastName)) {
      toast.error("❌ El apellido solo debe contener letras");
    return;}
  const age = Number(form.age);
    if (!Number.isInteger(age) || age <= 0) {
      toast.error("❌ La edad debe ser un número entero positivo");
    return;}
    if (!/^\d{4}-\d{2}-\d{2}$/.test(form.birthDate)) {
      toast.error("❌ La fecha debe tener el formato aaaa-mm-dd");
    return;}
  const birth = new Date(form.birthDate);
  const today = new Date();
    if (birth > today) {
      toast.error("❌ La fecha de nacimiento no puede ser futura");
    return;}
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      toast.error("❌ Email inválido");
    return;}
    if (form.username.trim().length < 3 || /\s/.test(form.username)) {
      toast.error("❌ El nombre de usuario debe tener al menos 3 caracteres sin espacios");
    return;}
    
    const payload = {
      firstName: form.firstName,
      lastName: form.lastName,
      age: form.age,
      birthDate: form.birthDate,
      username: form.username,
    };

    try {
      setLoading(true);
      const response = await fetch('https://dummyjson.com/users/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) throw new Error('Error al crear el usuario');

      const data = await response.json();
      console.log('[POST] Usuario creado:', data);

      toast.success(`✅ Usuario creado: ${data.firstName} ${data.lastName}`);
      setTimeout(() => navigate('/'), 2000);
      setForm(initialForm);

    } catch (error) {
      console.error('[ERROR]', error.message);
      toast.error('❌ No se pudo crear el usuario');
    }finally {
      setLoading(false); 
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
      <h2>Crear nuevo usuario</h2>
      <input name="firstName" value={form.firstName} onChange={handleChange} placeholder="Nombre" required />
      <br />
      <input name="lastName" value={form.lastName} onChange={handleChange} placeholder="Apellido" required />
      <br />
      <input name="age" type="number" value={form.age} onChange={handleChange} placeholder="Edad" required />
      <br />
      <input name="birthDate" value={form.birthDate} onChange={handleChange} placeholder="Fecha de nacimiento (aaaa-mm-dd)" required />
      <br />
      <input name="email" value={form.email} onChange={handleChange} placeholder="Email" required />
      <br />
      <input name="username" value={form.username} onChange={handleChange} placeholder="Nombre de usuario" required />
      <br />
    {!loading && <button type="submit">Crear</button>}{loading && <p>Enviando producto...</p>}    
    </form>
  );
};

export default FormularioClientes;
