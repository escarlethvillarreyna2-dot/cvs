import { useState } from "react";

function Formulario() {
  const [email, setEmail] = useState("");
  const [nombre, setNombre] = useState("");
  const [errores, setErrores] = useState({});

  const validar = () => {
    let erroresTemp = {};
    if (!nombre.trim()) erroresTemp.nombre = "El nombre es obligatorio";
    if (!email.trim()) {
      erroresTemp.email = "El email es obligatorio";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      erroresTemp.email = "El email no es válido";
    }
    setErrores(erroresTemp);
    return Object.keys(erroresTemp).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validar()) {
      alert("Formulario enviado correctamente ✅");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Nombre:</label>
        <input 
          type="text" 
          value={nombre} 
          onChange={(e) => setNombre(e.target.value)} 
        />
        {errores.nombre && <p style={{ color: "red" }}>{errores.nombre}</p>}
      </div>

      <div>
        <label>Email:</label>
        <input 
          type="email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
        />
        {errores.email && <p style={{ color: "red" }}>{errores.email}</p>}
      </div>

      <button type="submit">Enviar</button>
    </form>
  );
}

export default Formulario;
