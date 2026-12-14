/* ==========================================================================
   AJUSTES DEL GENERADOR DE DILIGENCIAS
   --------------------------------------------------------------------------
   Este es el ÚNICO archivo que necesitas tocar para cambiar los datos que
   pide la aplicación. No hace falta saber programar: cada dato es UNA línea.

   CÓMO AÑADIR UN DATO NUEVO
   Copia una línea de "campos", cambia la clave y la etiqueta, y listo.
   La CLAVE se escribe en MAYÚSCULAS, sin espacios ni acentos (usa _ para
   separar palabras). En tus plantillas Word la escribirás entre dobles
   llaves:  {{CLAVE}}

   TIPOS DISPONIBLES
     texto  -> una línea de texto
     area   -> varias líneas (para descripciones largas)
     fecha  -> selector de fecha (se escribe 14/12/2026)
              Además crea sola la versión larga: {{CLAVE_LARGA}}
              que sale como "14 de diciembre de 2026".
     lista  -> desplegable; indica las opciones en "opciones"

   OTROS AJUSTES DE CADA DATO
     valor        -> valor que aparece ya escrito al abrir la aplicación
     hoy: true    -> (solo fechas) se rellena con la fecha de hoy
     ejemplo      -> texto gris de ayuda dentro de la casilla
     obligatorio  -> true = no deja generar si está vacío
     ancho        -> 2 para que la casilla ocupe el doble de ancho

   VALORES PERSONALES (unidad, juzgado…)
   No los escribas aquí: este archivo puede acabar publicado. Ponlos en
   «ajustes_local.js», que solo existe en tu equipo y no se sube a GitHub.
   ========================================================================== */

window.AJUSTES = {

  titulo: 'Generador de diligencias',
  subtitulo: 'Preparación de documentos · Funciona sin conexión',

  /* Texto que se escribe en el documento cuando un dato se deja vacío
     (si la opción está activada en pantalla). Sirve para localizar a
     simple vista lo que falta por completar al revisar el Word. */
  textoParaVacios: '__________',

  /* ----------------------------------------------------------------------
     DATOS GENERALES DEL EXPEDIENTE (se piden una sola vez)
     ---------------------------------------------------------------------- */
  campos: [
    { clave: 'NUMERO',          etiqueta: 'Número de diligencias / atestado', tipo: 'texto', ejemplo: 'Ej. 2026-000123', obligatorio: true },
    { clave: 'ASUNTO',          etiqueta: 'Asunto / delito',                  tipo: 'texto', ejemplo: 'Asunto del atestado' },
    { clave: 'FECHA',           etiqueta: 'Fecha',                            tipo: 'fecha', hoy: true },
    { clave: 'UNIDAD',          etiqueta: 'Unidad / Puesto',                  tipo: 'texto', ejemplo: 'Unidad instructora', ancho: 2 },
    { clave: 'ORGANO_JUDICIAL', etiqueta: 'Órgano judicial',                  tipo: 'texto', ejemplo: 'Órgano judicial', ancho: 2 },
    { clave: 'INSTRUCTOR',      etiqueta: 'Instructor (nombre / TIP)',        tipo: 'texto' },
    { clave: 'SECRETARIO',      etiqueta: 'Secretario (nombre / TIP)',        tipo: 'texto' },
    { clave: 'LUGAR',           etiqueta: 'Lugar de los hechos',              tipo: 'texto' },
    { clave: 'FECHA_HECHOS',    etiqueta: 'Fecha de los hechos',              tipo: 'fecha' },
    { clave: 'HECHOS',          etiqueta: 'Descripción / resumen de los hechos', tipo: 'area', ancho: 'completo', ejemplo: 'Descripción de los hechos…' }
  ],

  /* ----------------------------------------------------------------------
     INTERVINIENTES (denunciantes, testigos, investigados…)
     Cada dato crea un marcador con el prefijo PERSONA_ :
        NOMBRE -> {{PERSONA_NOMBRE}}     DOCUMENTO -> {{PERSONA_DOCUMENTO}}
     ---------------------------------------------------------------------- */
  intervinientes: {
    campos: [
      { clave: 'ROL',       etiqueta: 'Condición',         tipo: 'lista',
        opciones: ['Denunciante', 'Denunciado', 'Investigado', 'Testigo', 'Perjudicado', 'Víctima', 'Otro'] },
      { clave: 'NOMBRE',    etiqueta: 'Nombre y apellidos', tipo: 'texto' },
      { clave: 'DOCUMENTO', etiqueta: 'DNI / NIE',          tipo: 'texto' },
      { clave: 'DOMICILIO', etiqueta: 'Domicilio',          tipo: 'texto' },
      { clave: 'TELEFONO',  etiqueta: 'Teléfono',           tipo: 'texto' }
    ]
  }
};
