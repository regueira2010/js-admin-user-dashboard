const mostrar = document.getElementById("salida-consola");

// Primer paso mostrar los nombres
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
        console.log("Usuarios cargados exitosamente.");
      }
    };
    xhr.send();
  }

  listarNombres() { // Metodo buscar nombre en JSON
    return this.usuarios.map((u) => u.name);
  }

  filtrarUsuarios(texto) { // Metodo buscar en el input
    if (!texto) return [];
    return this.usuarios.filter((u) => u.name.toLowerCase().includes(texto.toLowerCase()),
    );
  }
  getDireccion(usuario) { // Metodo buscar direccion
    const { street, suite, city, zipcode } = usuario.address;
    return `${street}, ${suite} - ${city} (CP: ${zipcode})`;
  }

  getEmpresa(usuario) { // Metodo buscar empresa
    const { name, catchPhrase, bs } = usuario.company;
    return `**${name}**\n*"${catchPhrase}"*\nServicios: ${bs}`;
  }
  getContacto(usuario) {
    return {
        tel: `${usuario.phone}`,
        web: `${usuario.website}`
    };
  }
}

const nombre = new UsuarioNombre();

document.getElementById("btn-listar-nombres").addEventListener("click", () => {
  const nombres = nombre.listarNombres();
  mostrar.innerHTML = nombres.map((n) => `<div>• ${n}</div>`).join("");
  console.table(nombres);
});

/*------------------------------------------------------------------------*/
/*-------------------------------FIN PRIMER PASO--------------------------*/
/*------------------------------------------------------------------------*/

// Segundo paso buscar dinamicamente
const busqueda = document.getElementById("input-busqueda");

busqueda.addEventListener("input", (e) => {
  const texto = e.target.value.trim();
  const resultados = nombre.filtrarUsuarios(texto);

  if (texto === "") {
    mostrar.innerHTML = "Esperando búsqueda...";
    return;
  }

  if (resultados.length > 0) {
    mostrar.innerHTML = resultados.map((u) => {
        const contacto = nombre.getContacto(u); // Obtenemos tel y web
        
        return `
        <div class="card bg-secondary text-white border-0 mb-3 shadow-sm">
            <div class="card-body p-3">
                <div class="d-flex justify-content-between align-items-center border-bottom border-dark pb-2 mb-2">
                    <div>
                        <h6 class="mb-0 fw-bold text-info">${u.name}</h6>
                        <small class="opacity-75">${u.email}</small>
                    </div>
                    <span class="badge bg-dark">ID: ${u.id}</span>
                </div>

                <div class="d-flex gap-3 mb-2 small">
                    <span>${contacto.tel}</span>
                    <a href="http://${u.website}" target="_blank" class="text-info text-decoration-none">
                        ${contacto.web}
                    </a>
                </div>

                <div class="p-2 bg-dark bg-opacity-25 rounded mt-2">
                    <div class="small mb-1">
                        <span class="text-warning">Dirección:</span> ${nombre.getDireccion(u)}
                    </div>
                    <div class="small">
                        <span class="text-warning">Empresa:</span> ${u.company.name}
                    </div>
                </div>
            </div>
        </div>
        `;
    }).join("");

    // Consola avanzada (Requerimiento del examen)
    console.clear();
    console.log("%c INFO AVANZADA GENERADA", "color: #0dcaf0; font-weight: bold;");
    console.table(resultados.map(u => ({
        Nombre: u.name,
        Telefono: u.phone,
        Web: u.website,
        Compañia: u.company.name
    })));

} else {
    mostrar.innerHTML = `<div class="alert alert-dark text-danger border-danger">No existen coincidencias</div>`;
}
});

/*------------------------------------------------------------------------*/
/*-------------------------------FIN SEGUNDO PASO-------------------------*/
/*------------------------------------------------------------------------*/

