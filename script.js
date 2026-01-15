// ===============================
// BIENVENIDA Y CONTROL DE SESIÓN
// ===============================
window.addEventListener("load", () => {

    let nombre = sessionStorage.getItem("nombreUsuario");

    if (!nombre) {
        nombre = prompt("¿Cuál es tu nombre?");
        sessionStorage.setItem("nombreUsuario", nombre);

        // Crear mensaje visual de bienvenida
        const bienvenida = document.createElement("div");
        bienvenida.classList.add("bienvenida");

        bienvenida.innerHTML = `
            <h1>¡Bienvenido!</h1>
            <p>${nombre}</p>
        `;

        document.body.appendChild(bienvenida);

        // Mostrar con animación
        setTimeout(() => {
            bienvenida.classList.add("mostrar");
        }, 100);

        // Ocultar y redirigir
        setTimeout(() => {
            bienvenida.classList.remove("mostrar");
            setTimeout(() => {
                window.location.href = "home.html";
            }, 800);
        }, 3500);
    }

    // Mostrar nombre si existe
    const nombreSpan = document.getElementById("nombre");
    if (nombreSpan && nombre) {
        nombreSpan.textContent = nombre;
    }
}); 


function irGuia() {
  document.getElementById("guia").scrollIntoView({behavior: "smooth"});
}

function paso(num) {
  const textos = {
    1: "Diagnóstico: análisis del equipo para detectar síntomas.",
    2: "Identificación: se determina la causa exacta del fallo.",
    3: "Reparación: se reemplaza o corrige el componente afectado.",
    4: "Pruebas: se verifica estabilidad y correcto funcionamiento."
  };

  document.getElementById("contenidoPaso").innerText = textos[num];
  document.getElementById("barra").style.width = (num * 25) + "%";
}

function caso(tipo) {
  let texto = "";

  if (tipo === "noenciende") {
    texto = "Causa probable: fuente de poder dañada.";
  }
  if (tipo === "lenta") {
    texto = "Causa probable: virus o poca memoria RAM.";
  }
  if (tipo === "reinicia") {
    texto = "Causa probable: sobrecalentamiento del procesador.";
  }

  document.getElementById("respuestaCaso").innerText = texto;
}

function quiz(correcto) {
  const r = document.getElementById("resultadoQuiz");

  if (correcto) {
    r.innerText = "✅ Correcto. El sobrecalentamiento causa reinicios.";
    r.style.color = "green";
  } else {
    r.innerText = "❌ Incorrecto. Revisa la sección de fallas.";
    r.style.color = "red";
  }
}
function paso(num) {
    const textos = {
        1: "Diagnóstico: análisis del equipo.",
        2: "Identificación: causa del problema.",
        3: "Reparación: corrección del fallo.",
        4: "Pruebas: verificación final."
    };

    const imagenes = {
        1: "img/diagnostico.png",
        2: "img/identificacion.png",
        3: "img/reparacion.png",
        4: "img/pruebas.png"
    };

    document.getElementById("contenidoPaso").innerText = textos[num];
    document.getElementById("imgPaso").src = imagenes[num];
    document.getElementById("barra").style.width = (num * 25) + "%";
}

document.getElementById("btnRutina").addEventListener("click", function () {
    document.getElementById("rutina").scrollIntoView({
        behavior: "smooth"
    });
});


function toggleInfo(index) {
    const infos = document.querySelectorAll('.info-oculta');
    infos[index].style.display =
        infos[index].style.display === 'block' ? 'none' : 'block';
}