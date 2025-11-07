import './App.css';
import { useState, useEffect } from 'react';
import axios from 'axios';


function App() {

  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState("");
  const [pais, setPais] = useState("");
  const [cargo, setCargo] = useState("");
  const [anios, setAnios] = useState("");
  const [empleados, setEmpleados] = useState([]);

  // 🔸 Nueva función de validación
  const validarCampos = () => {
    // Validar campos vacíos
    if (!nombre || !edad || !pais || !cargo || !anios) {
      alert("Por favor, complete todos los campos antes de registrar.");
      return false;
    }

    // Validar que edad y años sean números
    if (isNaN(edad) || isNaN(anios)) {
      alert("Los campos 'Edad' y 'Años' deben ser valores numéricos.");
      return false;
    }

    // Convertir a número
    const edadNum = parseInt(edad);
    const aniosNum = parseInt(anios);

    // Validar edad
    if (edadNum < 18) {
      alert("La edad debe ser mayor o igual a 18 años.");
      return false;
    }
    if (edadNum <= 0) {
      alert("La edad debe ser un número positivo.");
      return false;
    }

    // Validar años de experiencia
    if (aniosNum < 0) {
      alert("Los años deben ser un número positivo.");
      return false;
    }

    return true; // ✅ Si pasa todas las validaciones
  };

  const add = () => {
    // Llamar a la función de validación antes de registrar
    if (!validarCampos()) {
      return; // Si la validación falla, no continúa
    }

    axios.post("http://localhost:3001/create", {
      nombre,
      edad,
      pais,
      cargo,
      anios
    })
    .then(() => {
      alert("Empleado Registrado");
      listarEmpleados();
      // Limpiar campos
      setNombre("");
      setEdad("");
      setPais("");
      setCargo("");
      setAnios("");
    })
    .catch(err => console.error("Error al registrar:", err));
  };

  const listarEmpleados = () => {
    axios.get("http://localhost:3001/empleados")
      .then((response) => {
        setEmpleados(response.data);
      })
      .catch((error) => {
        console.error("Error al obtener los empleados:", error);
      });
  };

  // 🔸 Manejar que solo se ingresen números en edad y años
  const handleNumericInput = (e, setter) => {
    const value = e.target.value;
    if (/^\d*$/.test(value)) { // permite solo dígitos
      setter(value);
    } else {
      alert("Solo se permiten números en este campo.");
    }
  };

  return (
    <div class="container">
    <div className="App">
      <div className="datos">

        
      </div>
      
    
    </div>
    <div class="card text-center">
      <div class="card-header">
        GESTION DE EMPLEADOS
      </div>
      <div class="card-body">
        <label>Nombre: 
          <input
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            type="text"
          />
        </label><br/>

        <label>Edad: 
          <input
            value={edad}
            onChange={(e) => handleNumericInput(e, setEdad)}
            type="text"
          />
        </label><br/>

        <label>País: 
          <input
            value={pais}
            onChange={(e) => setPais(e.target.value)}
            type="text"
          />
        </label><br/>

        <label>Cargo: 
          <input
            value={cargo}
            onChange={(e) => setCargo(e.target.value)}
            type="text"
          />
        </label><br/>

        <label>Años: 
          <input
            value={anios}
            onChange={(e) => handleNumericInput(e, setAnios)}
            type="text"
          />
        </label><br/>

      </div>
      <div class="card-footer text-body-secondary">
        <button className="btn btn-success" onClick={add}>Registrar</button>
        <button className="btn btn-secondary" onClick={listarEmpleados}>Listar Empleados</button>
      </div>
      
    </div>
    <>
      <center>
        <h2 class="mt-5">Lista de Empleados</h2>
      </center>
      {empleados.length === 0 ? (
        <p style={{ textAlign: "center"}}>
          No hay empleados para mostrar. Haga clic en "Listar Empleados".
        </p>
      ) : (
      <table class="table" border="1" style={{ margin: "0 auto" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Edad</th>
            <th>País</th>
            <th>Cargo</th>
            <th>Años</th>
          </tr>
        </thead>
        <tbody>
          {empleados.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.nombre}</td>
              <td>{emp.edad}</td>
              <td>{emp.pais}</td>
              <td>{emp.cargos}</td>
              <td>{emp.anios}</td>
            </tr>
          ))}
        </tbody>
          </table>
        )}
      </>
    </div>
  );
}

export default App;