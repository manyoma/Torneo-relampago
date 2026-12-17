// Parte del Coder 1: resultados de los partidos

// 1. Dice quién ganó según los goles
function tipoResultado(golesLocal, golesVisitante) {
  if (golesLocal > golesVisitante) {
    return "local";
  } else if (golesVisitante > golesLocal) {
    return "visitante";
  } else {
    return "empate";
  }
}

// 2. Devuelve un texto que describe el partido
function describirPartido(partido) {
  const resultado = tipoResultado(partido.golesLocal, partido.golesVisitante);
  let final;

  if (resultado === "local") {
    final = `ganó ${partido.local}`;
  } else if (resultado === "visitante") {
    final = `ganó ${partido.visitante}`;
  } else {
    final = "empate";
  }

  return `${partido.local} ${partido.golesLocal} - ${partido.golesVisitante} ${partido.visitante} → ${final}`;
}

// 3. Lanza un error si el partido no es válido
function validarPartido(partido) {
  if (partido.local === partido.visitante) {
    throw new Error(`Un equipo no puede jugar contra sí mismo (${partido.local})`);
  }

  if (!Number.isInteger(partido.golesLocal) || !Number.isInteger(partido.golesVisitante)) {
    throw new Error("Los goles deben ser números enteros");
  }

  if (partido.golesLocal < 0 || partido.golesVisitante < 0) {
    throw new Error("Los goles no pueden ser negativos");
  }
}

// 4. Dibuja una barra con un ● por cada gol
function barraDeGoles(goles) {
  let barra = "";
  for (let i = 0; i < goles; i++) {
    barra += "●";
  }
  return barra;
}

module.exports = { tipoResultado, describirPartido, validarPartido, barraDeGoles };
