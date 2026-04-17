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

  filtrarUsuarios(texto) { //Metodo buscar en el input
    if (!texto) return [];
    return this.usuarios.filter((u) => u.name.toLowerCase().includes(texto.toLowerCase()),
    );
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
    mostrar.innerHTML = resultados.map((u) => `
            <div class="mb-3 border-bottom border-secondary pb-2">
                <div class="text-white fw-bold">${u.name}</div>
                <div class="small">Username: <span class="text-warning">${u.username}</span></div>
                <div class="small">Email: <span class="text-warning">${u.email}</span></div>
            </div>
        `,
      ).join("");
    
    console.log("Coincidencias encontradas:");
    console.table(resultados.map((u) => ({ username: u.username, email: u.email })));
  } else {
    mostrar.innerHTML = `<span class="text-danger">No existen coincidencias en la búsqueda</span>`;
  }
});

/*------------------------------------------------------------------------*/
/*-------------------------------FIN SEGUNDO PASO-------------------------*/
/*------------------------------------------------------------------------*/

