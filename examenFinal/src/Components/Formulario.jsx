// Importamos el hook useState de React para manejar el estado del componente
import { useState } from 'react'; 

function Formulario() {

  // Estado que almacena los datos del formulario
  // Cada campo del formulario tiene una propiedad correspondiente
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    password: "",
    confirmarPassword: "",
    moduloFavorito: "",
  });

  // Estado que almacena los mensajes de error de validación para cada campo
  const [errores, setErrores] = useState({});

  // Estado que indica si el formulario se ha enviado correctamente
  const [enviado, setEnviado] = useState(false);

  // Función que se ejecuta cada vez que el usuario escribe en un campo del formulario
  // Actualiza el estado formData con el nuevo valor del campo modificado
  const handleChange = (e) => {
    const { name, value } = e.target; // Extrae el nombre y valor del campo
    setFormData({ ...formData, [name]: value }); // Actualiza solo el campo modificado manteniendo el resto
  };

  // Función que valida todos los campos del formulario
  // Retorna un objeto con los errores encontrados
  const validarFormulario = () => {

    const nuevosErrores = {}; // Objeto para almacenar los errores

    // Validación del campo nombre
    if (!formData.nombre.trim()) {
      nuevosErrores.nombre = 'El nombre es requerido';
    } else if (formData.nombre.length < 3) {
      nuevosErrores.nombre = 'El nombre debe tener al menos 3 caracteres';
    } 

    // Validación del campo contraseña
    if (!formData.password) {
      nuevosErrores.password = 'La contraseña es requerida';
    } else if (formData.password.length < 6) {
      nuevosErrores.password = 'La contraseña debe contener un mínimo de 6 caracteres';
    }

    // Validación del campo confirmar contraseña
    if (!formData.confirmarPassword) {
      nuevosErrores.confirmarPassword = 'Debes confirmar la contraseña';
    } else if (formData.password != formData.confirmarPassword) {
      nuevosErrores.confirmarPassword = 'Las contraseñas no coinciden';
    }

    // Expresión regular para validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Validación del campo email
    if (!formData.email) {
      nuevosErrores.email = 'El correo es requerido';
    } else if (!emailRegex.test(formData.email)) {
      nuevosErrores.email = 'formato de correo electrónico invalido';
    }

    // Validación del campo módulo favorito
    if (!formData.moduloFavorito) {
      nuevosErrores.moduloFavorito = 'Debe seleccionar un modulo favorito';
    }

    return nuevosErrores; // Retorna todos los errores encontrados
  };


  // Función que se ejecuta al enviar el formulario
  // Es asíncrona porque hace una petición HTTP al servidor
  const handleSubmit = async (e) => {

    e.preventDefault(); // Previene el comportamiento por defecto del formulario (recargar la página)

    const nuevosErrores = validarFormulario(); // Valida todos los campos

    // Si hay errores, los muestra y no envía el formulario
    if (Object.keys(nuevosErrores).length > 0) {
      setErrores(nuevosErrores);
      return;
    }

    // Bloque try-catch para manejar posibles errores en la petición HTTP
    try {
      // Realiza una petición POST al servidor backend con los datos del formulario
      const response = await fetch('http://localhost:3000/api/registro', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json' // Indica que enviamos datos en formato JSON
        },
        body: JSON.stringify(formData) // Convierte el objeto formData a JSON
      });

      // Si la respuesta es exitosa (código 200-299)
      if (response.ok) {

        setEnviado(true); // Muestra mensaje de éxito

        // Después de 2 segundos, limpia el formulario y oculta el mensaje
        setTimeout(() => {
          setFormData({
            nombre: "",
            email: "",
            password: "",
            confirmarPassword: "",
            moduloFavorito: "",
          });

          setEnviado(false);
        }, 2000);

      } else {
        alert('Error al enviar el formulario');
      }

    } catch (error) {
      // Captura errores de red o del servidor
      console.error('Error:', error);
      alert('Error al conectar con el servidor');
    }
  };


  // Función que limpia todos los campos del formulario
  // Resetea el formulario a su estado inicial
  const handleReset = () => {

    // Reinicia todos los campos del formulario
    setFormData({
      nombre: "",
      email: "",
      password: "",
      confirmarPassword: "",
      moduloFavorito: "",
    });

    setErrores({}); // Limpia todos los errores
    setEnviado(false); // Oculta el mensaje de éxito si estuviera visible
  };



  // Renderizado del componente
  return (
    <div className="parte2">

      {/* Encabezado con navegación */}
      <header>
        <nav>
          <a>Formulario Registro</a>
        </nav>
      </header>

      <main>

        {/* Mensaje de éxito que se muestra solo cuando enviado es true */}
        {enviado && (
          <div className="mensaje-exito">
            Registro realizado correctamente
          </div>
        )}

        {/* Formulario de registro */}
        <form onSubmit={handleSubmit}>

          {/* Campo de texto para el nombre */}
          <div className="form-group">
            <label htmlFor="nombre">Nombre:</label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              placeholder="Ingresa su nombre"
              value={formData.nombre}
              onChange={handleChange}
            />
            {/* Muestra el mensaje de error si existe */}
            {errores.nombre && <span className="error">{errores.nombre}</span>}
          </div>

          {/* Campo de texto para el email */}
          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input
              type="text"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
            {errores.email && <span className="error">{errores.email}</span>}
          </div>

          {/* Campo de texto para la contraseña */}
          <div className="form-group">
            <label htmlFor="password">Contraseña:</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
            />
            {errores.password && <span className="error">{errores.password}</span>}
          </div>

          {/* Campo de texto para confirmar la contraseña */}
          <div className="form-group">
            <label htmlFor="confirmarPassword">Confirmar contraseña:</label>
            <input
              type="password"
              id="confirmarPassword"
              name="confirmarPassword"
              value={formData.confirmarPassword}
              onChange={handleChange}
            />
            {errores.confirmarPassword && <span className="error">{errores.confirmarPassword}</span>}
          </div>

          {/* Campo select para el módulo favorito */}
          <div className="form-group">
            <label htmlFor="moduloFavorito">Modulo preferido:</label>
            <select
              id="moduloFavorito"
              name="moduloFavorito"
              value={formData.moduloFavorito}
              onChange={handleChange}
            >
              <option value="">-- Selecciona una clase --</option>
              <option value="DWCS">DWCS</option>
              <option value="DWCC">DWCC</option>
              <option value="Interfaces">Interfaces</option>
              <option value="Despregamento">Despregamento</option>
              <option value="Inglés">Inglés</option>
            </select>
            {errores.moduloFavorito && <span className="error">{errores.moduloFavorito}</span>}
          </div>

          {/* Contenedor de botones */}
          <div className="botones-container">
            {/* Botón para enviar el formulario */}
            <button type="submit">Enviar Formulario</button>
            {/* Botón para limpiar el formulario (no envía) */}
            <button type="button" onClick={handleReset}>
              Limpiar formulario
            </button>
          </div>

        </form>
      </main>
    </div>
  );
}

// Exporta el componente para que pueda ser importado y utilizado en otros archivos
export default Formulario;
