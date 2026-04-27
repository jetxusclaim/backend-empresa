const API = "http://localhost:3000";

function getModulo() {
  return document.getElementById("modulo").value;
}


function mostrarMensaje(texto, tipo = "success") {
  const msg = document.getElementById("mensaje");
  msg.className = tipo;
  msg.textContent = texto;
  msg.style.display = "block";

  setTimeout(() => {
    msg.style.display = "none";
  }, 2500);
}


async function obtenerEmpleados() {
  const res = await fetch(`${API}/empleados`);
  return await res.json();
}

async function obtenerProyectos() {
  const res = await fetch(`${API}/proyectos`);
  return await res.json();
}


async function cargar() {
  const modulo = getModulo();
  const res = await fetch(`${API}/${modulo}`);
  const data = await res.json();

  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  data.forEach(item => {
    const div = document.createElement("div");
    div.className = "card";

    const id =
      item.id_empleado ||
      item.id_cargo ||
      item.id_departamento ||
      item.id_proyecto ||
      item.id_asignacion;

    div.innerHTML = `
      <strong>ID:</strong> ${id} <br>
      ${item.nombre ? `<strong>Nombre:</strong> ${item.nombre}<br>` : ""}
      ${item.apellido ? `<strong>Apellido:</strong> ${item.apellido}<br>` : ""}
      ${item.departamento ? `<strong>Departamento:</strong> ${item.departamento}<br>` : ""}
      ${item.cargo ? `<strong>Cargo:</strong> ${item.cargo}<br>` : ""}
      ${item.proyecto ? `<strong>Proyecto:</strong> ${item.proyecto}<br>` : ""}
      ${item.rol ? `<strong>Rol:</strong> ${item.rol}<br>` : ""}
    `;

    const actions = document.createElement("div");
    actions.className = "actions";

    
    const btnEdit = document.createElement("button");
    btnEdit.textContent = "Editar";

    btnEdit.onclick = () => {
      div.innerHTML += `
        <div class="card">
          <input id="editNombre" placeholder="Nombre" value="${item.nombre || ""}">
          <input id="editDescripcion" placeholder="Descripción" value="${item.descripcion || ""}">
          <button onclick="guardarEdit(${id})">Guardar</button>
        </div>
      `;
    };

    
    const btnDelete = document.createElement("button");
    btnDelete.textContent = "Eliminar";
    btnDelete.className = "delete";

    btnDelete.onclick = async () => {
      await fetch(`${API}/${modulo}/${id}`, {
        method: "DELETE"
      });
      mostrarMensaje("Eliminado correctamente");
      cargar();
    };

    actions.appendChild(btnEdit);
    actions.appendChild(btnDelete);
    div.appendChild(actions);

    lista.appendChild(div);
  });

  crearFormulario(modulo);
}


async function guardarEdit(id) {
  const modulo = getModulo();

  const nombre = document.getElementById("editNombre").value;
  const descripcion = document.getElementById("editDescripcion").value;

  if (!nombre) {
    mostrarMensaje("El nombre es obligatorio", "error");
    return;
  }

  await fetch(`${API}/${modulo}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nombre, descripcion })
  });

  mostrarMensaje("Actualizado correctamente");
  cargar();
}


function crearFormulario(modulo) {
  const form = document.getElementById("form");
  form.innerHTML = "";

  if (modulo === "cargos") {
    form.innerHTML = `
      <input id="nombre" placeholder="Nombre">
      <input id="descripcion" placeholder="Descripción">
      <button onclick="crearCargo()">Crear</button>
    `;
  }

  if (modulo === "departamentos") {
    form.innerHTML = `
      <input id="nombre" placeholder="Nombre">
      <button onclick="crearDepartamento()">Crear</button>
    `;
  }

  if (modulo === "proyectos") {
    form.innerHTML = `
      <input id="nombre" placeholder="Nombre">
      <input id="descripcion" placeholder="Descripción">
      <button onclick="crearProyecto()">Crear</button>
    `;
  }

  
  if (modulo === "asignaciones") {

    Promise.all([obtenerEmpleados(), obtenerProyectos()])
      .then(([empleados, proyectos]) => {

        let opcionesEmpleados = empleados.map(e =>
          `<option value="${e.id_empleado}">${e.nombre} ${e.apellido}</option>`
        ).join("");

        let opcionesProyectos = proyectos.map(p =>
          `<option value="${p.id_proyecto}">${p.nombre}</option>`
        ).join("");

        form.innerHTML = `
          <select id="id_empleado">
            <option value="">Seleccione empleado</option>
            ${opcionesEmpleados}
          </select>

          <select id="id_proyecto">
            <option value="">Seleccione proyecto</option>
            ${opcionesProyectos}
          </select>

          <input id="rol" placeholder="Rol">

          <button onclick="crearAsignacion()">Crear</button>
        `;
      });
  }
}



async function crearCargo() {
  if (!nombre.value) {
    mostrarMensaje("Nombre obligatorio", "error");
    return;
  }

  await fetch(`${API}/cargos`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      nombre: nombre.value,
      descripcion: descripcion.value
    })
  });

  mostrarMensaje("Cargo creado");
  cargar();
}

async function crearDepartamento() {
  if (!nombre.value) {
    mostrarMensaje("Nombre obligatorio", "error");
    return;
  }

  await fetch(`${API}/departamentos`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      nombre: nombre.value
    })
  });

  mostrarMensaje("Departamento creado");
  cargar();
}

async function crearProyecto() {
  if (!nombre.value) {
    mostrarMensaje("Nombre obligatorio", "error");
    return;
  }

  await fetch(`${API}/proyectos`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      nombre: nombre.value,
      descripcion: descripcion.value,
      fecha_inicio: "2026-01-01",
      fecha_fin: "2026-12-31"
    })
  });

  mostrarMensaje("Proyecto creado");
  cargar();
}

async function crearAsignacion() {

  if (!id_empleado.value || !id_proyecto.value) {
    mostrarMensaje("Debes seleccionar empleado y proyecto", "error");
    return;
  }

  await fetch(`${API}/asignaciones`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      id_empleado: id_empleado.value,
      id_proyecto: id_proyecto.value,
      rol: rol.value || "Dev"
    })
  });

  mostrarMensaje("Asignación creada");
  cargar();
}