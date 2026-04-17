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

  listarNombres() {
    return this.usuarios.map((u) => u.name);
  }
}

const nombre = new UsuarioNombre();

document.getElementById("btn-listar-nombres").addEventListener("click", () => {
  const nombres = nombre.listarNombres();
  mostrar.innerHTML = nombres.map((n) => `<div>• ${n}</div>`).join("");
  console.table(nombres);
});

