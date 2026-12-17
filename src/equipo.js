
// 1. Crear un equipo
function crearEquipo(nombre) {
    return {
        nombre: nombre,
        pj: 0,
        pg: 0,
        pe: 0,
        pp: 0,
        gf: 0,
        gc: 0,
        dg: 0,
        pts: 0
    };
}

// 2. Crear la tabla de equipos
function crearTabla(nombres) {
    const tabla = [];

    for (const nombre of nombres) {
        tabla.push(crearEquipo(nombre));
    }

    return tabla;
}

// 3. Buscar un equipo
function buscarEquipo(tabla, nombre) {

    for (let i = 0; i < tabla.length; i++) {

        if (tabla[i].nombre === nombre) {
            return tabla[i];
        }
    }

    return null;
}

// 4. Actualizar puntos y diferencia de goles
function actualizarPuntos(equipo) {
    equipo.pts = equipo.pg * 3 + equipo.pe;
    equipo.dg = equipo.gf - equipo.gc;
}

// 5. Registrar un partido
function registrarPartido(tabla, partido) {

    const local = buscarEquipo(tabla, partido.local);
    const visitante = buscarEquipo(tabla, partido.visitante);

    // Sumar partidos jugados
    local.pj++;
    visitante.pj++;

    // Actualizar goles
    local.gf += partido.golesLocal;
    local.gc += partido.golesVisitante;

    visitante.gf += partido.golesVisitante;
    visitante.gc += partido.golesLocal;

    // Determinar el resultado
    if (partido.golesLocal > partido.golesVisitante) {
        local.pg++;
        visitante.pp++;

    } else if (partido.golesVisitante > partido.golesLocal) {
        visitante.pg++;
        local.pp++;

    } else {
        local.pe++;
        visitante.pe++;
    }

    // Actualizar puntos de ambos equipos
    actualizarPuntos(local);
    actualizarPuntos(visitante);
}

module.exports = {
    crearEquipo,
    crearTabla,
    buscarEquipo,
    actualizarPuntos,
    registrarPartido
};