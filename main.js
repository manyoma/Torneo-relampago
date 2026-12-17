const { nombresEquipos, partidos, goleadores } = require("./datos");

const {
    describirPartido,
    validarPartido
} = require("./src/resultados");

const {
    crearTabla,
    registrarPartido
} = require("./src/equipos");

const {
    ordenarTabla,
    formatearTabla,
    nombresInvictos,
    totalGoles,
    goleadorDelTorneo,
    goleadoresDeEquipo
} = require("./src/reportes");

const tabla = crearTabla(nombresEquipos);

console.log("========== RESULTADOS DEL TORNEO ==========");
for (const partido of partidos) {
    try {
        validarPartido(partido);
        registrarPartido(tabla, partido);
        console.log(describirPartido(partido));
    } catch (error) {
        console.log(`Partido descartado: ${error.message}`);
    }
}

console.log("\n========== TABLA DE POSICIONES ==========");
const tablaOrdenada = ordenarTabla(tabla);
const filas = formatearTabla(tablaOrdenada);
for (const fila of filas) {
    console.log(fila);
}

console.log("\n========== EQUIPOS INVICTOS ==========");
const invictos = nombresInvictos(tabla);
console.log(invictos.length > 0 ? invictos.join(", ") : "Ningún equipo está invicto.");

console.log("\n========== GOLES DEL TORNEO ==========");
const goles = totalGoles(tabla);
console.log(`Total de goles: ${goles}`);

console.log("\n========== GOLEADOR DEL TORNEO ==========");
const goleador = goleadorDelTorneo(goleadores);
console.log(`${goleador.nombre} (${goleador.equipo}) - ${goleador.goles} goles`);

console.log("\n========== GOLEADORES POR EQUIPO ==========");

for (const nombreEquipo of nombresEquipos) {
    const jugadores = goleadoresDeEquipo(goleadores, nombreEquipo);
    console.log(`${nombreEquipo}: ${jugadores.length > 0 ? jugadores.join(", ") : "Sin goleadores"}`);
}
