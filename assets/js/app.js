const mostrar = document.getElementById("divBusqueda");
const busqueda = document.getElementById("inpBuscar");
const btnAvanzado = document.getElementById("btnAvanzado");
let modoAvanzadoActivo = false;

class UsuarioNombre {
  constructor(url = "https://jsonplaceholder.typicode.com/users") {
    this.usuarios = [];
    this.obtenerDatos(url);
  }

  obtenerDatos(url) {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", url, true);
    xhr.onreadystatechange = () => {
      if (xhr.readyState === 4 && xhr.status === 200) {
        this.usuarios = JSON.parse(xhr.responseText);
      }
    };
    xhr.send();
  }

  filtrarUsuarios(texto) {
    if (!texto) return [];
    return this.usuarios.filter(u => u.name.toLowerCase().includes(texto.toLowerCase()));
  }
}

const nombre = new UsuarioNombre();

btnAvanzado.addEventListener("click", () => {
  modoAvanzadoActivo = !modoAvanzadoActivo;

  if (modoAvanzadoActivo) {
    busqueda.readOnly = false;
    busqueda.placeholder = "Escriba para buscar...";
    busqueda.className = "form-control form-control-sm bg-white text-dark border-0";
    btnAvanzado.textContent = "Modo Avanzado: ON";
    btnAvanzado.className = "btn btn-success";
    mostrar.innerHTML = "Modo Avanzado Activado. Use el buscador arriba.";
    busqueda.focus();
  } else {
    busqueda.readOnly = true;
    busqueda.value = "";
    busqueda.placeholder = "Búsqueda bloqueada...";
    busqueda.className = "form-control form-control-sm bg-secondary text-white border-0";
    btnAvanzado.textContent = "Modo Avanzado: OFF";
    btnAvanzado.className = "btn btn-warning";
    mostrar.innerHTML = "Modo Avanzado Desactivado.";
  }
});

// --- Buscador ---
busqueda.addEventListener("input", (e) => {
  if (!modoAvanzadoActivo) return;
  const texto = e.target.value.trim();
  const resultados = nombre.filtrarUsuarios(texto);

  if (texto === "") {
    mostrar.innerHTML = "Esperando búsqueda...";
    return;
  }

  if (resultados.length > 0) {
    mostrar.innerHTML = resultados.map(user => `
      <div class="mb-4 border-bottom border-secondary pb-3">
          <div class="text-info fw-bold fs-5">${user.name} (@${user.username})</div>
          <div class="small text-white opacity-75 mb-1">${user.email} | ${user.phone} | ${user.website}</div>
          <div class="small text-white"><span class="text-warning">Dirección: </span>${user.address.street}, ${user.address.suite} - ${user.address.city} (${user.address.zipcode})</div>
          <div class="small text-white"><span class="text-warning">Empresa: </span>${user.company.name} — <span class="fst-italic opacity-75">"${user.company.catchPhrase}"</span></div>
      </div>
    `).join("");
  } else {
    mostrar.innerHTML = "<div class='text-danger'>No existen coincidencias.</div>";
  }
});

// Listar Usuarios
document.getElementById("btnUsuarios").addEventListener("click", () => {
  const lista = nombre.usuarios.map(user => `<div>• ${user.name}</div>`).join("");
  mostrar.innerHTML = lista || "Cargando datos...";
});
// Mostrar Informacion Basica
document.getElementById("btnBasica").addEventListener("click", () => {
  mostrar.innerHTML = nombre.usuarios.map(user => `<div>${user.name}, (${user.email})</div>`).join("");
});
// Mostrar Usuarios y Direccion
document.getElementById("btnDireccion").addEventListener("click", () => {
  mostrar.innerHTML = nombre.usuarios.map(user => `<div>${user.name}: ${user.address.street}, ${user.address.city}</div>`).join("");
});
// Mostrar companias y Frases
document.getElementById("btnCompanias").addEventListener("click", () => {
  mostrar.innerHTML = nombre.usuarios.map(user => `<div><strong>${user.company.name}</strong>: ${user.company.catchPhrase}</div>`).join("");
});
// Ordenar alfabeticamente
document.getElementById("btnOrdenar").addEventListener("click", () => {
  const ordenados = [...nombre.usuarios].sort((a,b) => a.name.localeCompare(b.name));
  mostrar.innerHTML = ordenados.map(user => `<div>AZ: ${user.name}</div>`).join("");
});