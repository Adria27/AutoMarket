let vehiculos = JSON.parse(localStorage.getItem("vehiculos")) || [];

// LOGIN
function login() {
    let user = document.getElementById("usuario").value;
    let pass = document.getElementById("password").value;

    if (user === "admin" && pass === "1234") {
        document.getElementById("login").style.display = "none";
        document.getElementById("app").style.display = "block";
        mostrarVehiculos();
    } else {
        document.getElementById("errorLogin").innerText = "Datos incorrectos";
    }
}

// GUARDAR
function guardarDatos() {
    localStorage.setItem("vehiculos", JSON.stringify(vehiculos));
}

// AGREGAR
function agregarVehiculo() {
    let marca = document.getElementById("marca").value;
    let modelo = document.getElementById("modelo").value;
    let precio = document.getElementById("precio").value;

    if (!marca || !modelo || !precio) {
        alert("Completa todos los campos");
        return;
    }

    vehiculos.push({ marca, modelo, precio });
    guardarDatos();
    mostrarVehiculos();
}

// MOSTRAR
function mostrarVehiculos() {
    let lista = document.getElementById("listaVehiculos");
    lista.innerHTML = "";

    vehiculos.forEach((v, i) => {
        lista.innerHTML += `
            <div class="card">
                <h3>${v.marca}</h3>
                <p>${v.modelo}</p>
                <p>$${v.precio}</p>
                <button onclick="eliminarVehiculo(${i})">Eliminar</button>
            </div>
        `;
    });
}

// ELIMINAR
function eliminarVehiculo(i) {
    vehiculos.splice(i, 1);
    guardarDatos();
    mostrarVehiculos();
}

