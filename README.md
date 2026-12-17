Alejandro Manyoma-Alejandro Bedoya-Santiago Saldarriaga- Laura Melisa Ramirez

# Torneo Relámpago del Barrio

## Descripción

Este proyecto consiste en un programa desarrollado en JavaScript con Node.js para administrar los resultados de un torneo de fútbol llamado "Torneo Relámpago del Barrio".

El programa permite registrar partidos, validar resultados, calcular estadísticas de los equipos y generar diferentes reportes del torneo.

## Objetivo

Aplicar los conocimientos de programación en JavaScript mediante el uso de funciones, variables, condicionales, ciclos, arreglos, métodos de arreglos, módulos y manejo de errores.

## Tecnologías utilizadas

- JavaScript.
- Node.js.
- Git y GitHub.

## Estructura del proyecto

```text
torneo-relampago/
│
├── README.md
├── datos.js
├── main.js
│
├── src/
│   ├── resultados.js
│   ├── equipos.js
│   └── reportes.js
│
└── pruebas/
    ├── pruebaA.js
    ├── pruebaB.js
    └── pruebaC.js
```

## Funcionalidades

### 1. Gestión de resultados
- Determinar el resultado de un partido.
- Describir los resultados de los encuentros.
- Validar los datos de los partidos.
- Representar los goles mediante símbolos.

### 2. Gestión de equipos
- Crear equipos con sus estadísticas iniciales.
- Crear la tabla de posiciones.
- Buscar equipos.
- Registrar los partidos.
- Actualizar los puntos y la diferencia de goles.

### 3. Generación de reportes
- Ordenar la tabla de posiciones.
- Formatear la información de los equipos.
- Identificar los equipos invictos.
- Calcular el total de goles.
- Identificar al goleador del torneo.
- Consultar los goleadores por equipo.

## Requisitos

- Tener instalado Node.js.
- Tener el proyecto descargado o clonado en el equipo.

## Cómo ejecutar el proyecto

1. Abrir una terminal en la carpeta principal del proyecto.
2. Ejecutar el siguiente comando:

```bash
node main.js
```

El programa mostrará los resultados de los partidos y los diferentes reportes del torneo.

## Ejecución de las pruebas

Para ejecutar las pruebas de cada módulo, utilizar los siguientes comandos desde la carpeta principal:

```bash
node pruebas/pruebaA.js
node pruebas/pruebaB.js
node pruebas/pruebaC.js
```

Cada archivo permite comprobar el funcionamiento de las funciones correspondientes a su módulo.