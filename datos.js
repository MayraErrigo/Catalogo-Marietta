/* =====================================================
   DATOS DEL CATÁLOGO DE MARIETTA PASTAS
   -----------------------------------------------------
   Este es el ÚNICO archivo que hay que tocar para
   actualizar precios, productos, horarios o contacto.

   PRECIOS: escribí el número sin puntos ni signo $.
   (En las salsas, cada sabor tiene su precio chica y grande:
    precios: { chica: 5500, grande: 8000 } — null si no hay.)
     precio: 12500    → se muestra "$ 12.500"
     precio: null     → se muestra "Precio a consultar"

   CATEGORÍAS: cada una tiene su foto (carpeta img).
   Para cambiarla, reemplazá el archivo o el nombre.
===================================================== */

const NEGOCIO = {
  nombre: "Marietta Pastas",
  saludo: "Hola Marietta",        // así empieza el mensaje de WhatsApp
  eslogan: "Sabores que abrazan",
  direccion: "San Luis esquina León XIII",
  mapa: "https://maps.app.goo.gl/ZsMG87rURMov73cBA",
  instagram: "marietta_pastas",
  whatsapp: "5493571528213",        // con código de país, sin + ni espacios
  whatsappVisible: "3571-528213",

  // dia: 0 = domingo, 1 = lunes ... 6 = sábado
  horarios: [
    { dias: "Lunes",               nums: [1],             turnos: [["9:00", "13:00"]] },
    { dias: "Martes a sábado",     nums: [2, 3, 4, 5, 6], turnos: [["9:00", "13:00"], ["17:30", "21:30"]] },
    { dias: "Domingos y feriados", nums: [0],             turnos: [["10:00", "13:00"], ["19:00", "21:30"]] },
  ],
};

const CATEGORIAS = [
  { id: "combos",  nombre: "Combos",            frase: "Pasta, salsa, crema y queso: todo resuelto.", foto: "img/hero.webp" },
  { id: "pastas",  nombre: "Pastas frescas",    frase: "Para hervir y servir en minutos.",     foto: "img/pastas.webp" },
  { id: "salsas",  nombre: "Salsas",            frase: "La compañera de tu pasta, lista.",     foto: "img/salsas.webp" },
  { id: "listo",   nombre: "Listo para llevar", frase: "Solo calentar u hornear en casa.",     foto: "img/listo.webp" },
  { id: "picar",   nombre: "Para picar",        frase: "Empanadas, picadas y sándwiches.",     foto: "img/picar.webp" },
  { id: "postres", nombre: "Postres",           frase: "El final dulce, según el día.",        foto: "img/postres.jpg" },  // poné tu foto con este nombre
];

const PRODUCTOS = [
  /* ---------- COMBOS ----------
     Cada opción tiene: nombre, para cuántos, qué incluye y precio. */
  {
    id: "combo-ravioles",
    nombre: "Combo ravioles",
    categoria: "combos",
    formato: "Pasta + salsa + crema + queso",
    descripcion: "Todo lo que necesitás para un almuerzo de ravioles, listo para cocinar.",
    sugerencia: "",
    opciones: [
      { nombre: "Para 2", incluye: ["500 g de ravioles", "Salsa de tomate chica", "100 g de crema", "Queso rallado"], precio: 15500 },
      { nombre: "Para 4", incluye: ["1 kg de ravioles", "Salsa de tomate grande", "100 g de crema", "Queso rallado"], precio: 24500 },
    ],
    grupos: [],
  },
  {
    id: "combo-noquis",
    nombre: "Combo ñoquis",
    categoria: "combos",
    formato: "Pasta + salsa + crema + queso",
    descripcion: "Ñoquis con bolognesa, crema y queso rallado: el clásico resuelto.",
    sugerencia: "",
    opciones: [
      { nombre: "Para 2", incluye: ["500 g de ñoquis", "Salsa bolognesa chica", "100 g de crema", "Queso rallado"], precio: 13000 },
      { nombre: "Para 4", incluye: ["1 kg de ñoquis", "Salsa bolognesa grande", "200 g de crema", "Queso rallado"], precio: 22000 },
    ],
    grupos: [],
  },
  {
    id: "combo-tallarines",
    nombre: "Combo tallarines",
    categoria: "combos",
    formato: "Pasta + salsa + crema + queso",
    descripcion: "Tallarines con bolognesa para toda la familia.",
    sugerencia: "",
    opciones: [
      { nombre: "Para 4", incluye: ["400 g de tallarines", "Salsa bolognesa grande", "100 g de crema", "Queso rallado"], precio: 20000 },
    ],
    grupos: [],
  },
  /* ---------- PROMOS / COMBOS ----------
     incluye: lo que trae el combo (una línea por cosa)
     precio: el precio del combo
     rinde: opcional, ej. "Comen 4"                        */
  {
    id: "sorrentinos",
    nombre: "Sorrentinos",
    categoria: "pastas",
    formato: "Plancha de 16 unidades",
    descripcion: "Grandes, abundantes y pensados para que el relleno sea protagonista.",
    sugerencia: "Con crema de hongos, salsa parmesano o una buena salsa de tomate.",
    grupos: [
      {
        titulo: "Variedades",
        items: [
          { nombre: "Carne y verdura", detalle: "", precio: 13000 },
          { nombre: "Osobuco", detalle: "Osobuco de ternera cocinado lentamente, con cebolla y morrón.", precio: 17000 },
          { nombre: "Jamón y queso", detalle: "", precio: 12000 },
          { nombre: "Bondiola", detalle: "Bondiola de cerdo cocinada lentamente, tierna y de sabor intenso.", precio: 16000 },
          { nombre: "Roast beef", detalle: "", precio: 18000 },
          { nombre: "Ricota", detalle: "Ricota fresca condimentada, suave y cremosa.", precio: 12000 },
        ],
      },
    ],
  },
  {
    id: "raviolines",
    nombre: "Raviolines",
    categoria: "pastas",
    formato: "Por kilo",
    descripcion: "El clásico de los domingos, con masa fina y bien rellenos.",
    sugerencia: "Con salsa bolognesa o tomate con pollo desmenuzado.",
    grupos: [
      {
        titulo: "Variedades",
        items: [
          { nombre: "Carne y verdura", detalle: "", precio: 16000 },
          { nombre: "Pollo y queso", detalle: "", precio: 15000 },
        ],
      },
    ],
  },
  {
    id: "panzottis",
    nombre: "Panzottis",
    categoria: "pastas",
    formato: "Por kilo",
    descripcion: "Pasta rellena de masa fina, con rellenos bien sabrosos.",
    sugerencia: "El de ternera al Malbec va solo con manteca y queso rallado.",
    grupos: [
      {
        titulo: "Variedades",
        items: [
          { nombre: "Carne y verdura", detalle: "", precio: 17500 },
          { nombre: "Pollo y verdura", detalle: "", precio: 16500 },
          { nombre: "Ternera al Malbec", detalle: "", precio: 18500 },
        ],
      },
    ],
  },
  {
    id: "noquis",
    nombre: "Ñoquis",
    categoria: "pastas",
    formato: "Por kilo o en bandeja",
    descripcion: "Hechos con papas frescas, harina y huevo. Sabor delicado y textura suave.",
    sugerencia: "Con salsa de tomate, bolognesa o salsa rosa.",
    aviso: "Hay combo de ñoquis con salsa, crema y queso",
    avisoIr: "combos",
    grupos: [
      {
        titulo: "Variedades",
        items: [
          { nombre: "Tradicionales", detalle: "", precio: 10000 },
          { nombre: "Tricolor (verdura)", detalle: "Bandeja de 700 g", precio: 10000 },
        ],
      },
    ],
  },
  {
    id: "tallarines",
    nombre: "Tallarines",
    categoria: "pastas",
    formato: "Paquete · comen 4",
    descripcion: "Pasta larga al huevo, lista para hervir y servir en familia.",
    sugerencia: "Combinan con cualquiera de nuestras salsas.",
    aviso: "Hay combo de tallarines con salsa, crema y queso",
    avisoIr: "combos",
    grupos: [
      {
        titulo: "Variedades",
        items: [
          { nombre: "Cinta chica", detalle: "", precio: 6000 },
          { nombre: "Cinta grande", detalle: "", precio: 6000 },
        ],
      },
    ],
  },
  {
    id: "canelones",
    nombre: "Canelones",
    categoria: "pastas",
    formato: "Por docena o media docena",
    descripcion: "Canelones de verdura, listos para cocinar con tu salsa preferida.",
    sugerencia: "Con salsa bolognesa o salsa de tomate con pollo desmenuzado.",
    grupos: [
      {
        titulo: "Variedades",
        items: [
          { nombre: "Verdura", detalle: "", precio: null },
        ],
      },
      {
        titulo: "Presentación",
        items: [
          { nombre: "1 docena", detalle: "", precio: 26000 },
          { nombre: "1/2 docena", detalle: "", precio: 14000 },
        ],
      },
    ],
  },
  {
    id: "salsas",
    nombre: "Salsas",
    categoria: "salsas",
    formato: "Bandeja chica o grande",
    descripcion: "Las salsas de la casa, listas para calentar y servir sobre tu pasta.",
    sugerencia: "",
    grupos: [
      {
        titulo: "Sabores",
        items: [
          { nombre: "Bolognesa", detalle: "", precio: null, precios: { chica: 5500, grande: 8000 } },
          { nombre: "Tomate", detalle: "", precio: null, precios: { chica: 4000, grande: 5500 } },
          { nombre: "Pollo desmenuzado", detalle: "", precio: null, precios: { chica: 4500, grande: 8500 } },
          { nombre: "Tomate con carne", detalle: "", precio: null, precios: { chica: null, grande: 10000 } },
        ],
      },
      {
        titulo: "Tamaños",
        items: [
          { nombre: "Chica", detalle: "", precio: null },
          { nombre: "Grande", detalle: "", precio: null },
        ],
      },
    ],
  },
  {
    id: "lasagnas",
    nombre: "Lasañas",
    categoria: "listo",
    formato: "Bandeja lista para calentar",
    descripcion: "Rellena de carne y verdura con jamón y queso. Solo hay que calentarla.",
    sugerencia: "",
    grupos: [
      {
        titulo: "Tamaños",
        items: [
          { nombre: "Chica", detalle: "Come uno", precio: 15000 },
          { nombre: "Grande", detalle: "Comen dos o tres", precio: 24000 },
        ],
      },
    ],
  },
  {
    id: "tartas",
    nombre: "Tartas caseras",
    categoria: "listo",
    formato: "Lista para calentar",
    descripcion: "Masa casera y rellenos generosos, lista para calentar y servir.",
    sugerencia: "",
    grupos: [
      {
        titulo: "Sabores",
        items: [
          { nombre: "Pollo", detalle: "", precio: null },
          { nombre: "Choclo", detalle: "", precio: null },
          { nombre: "Verdura", detalle: "", precio: null },
        ],
      },
      {
        titulo: "Tamaños",
        items: [
          { nombre: "Chica", detalle: "Come uno", precio: 9500 },
          { nombre: "Grande", detalle: "Comen dos", precio: 17500 },
        ],
      },
    ],
  },
  {
    id: "pizzas",
    nombre: "Pizzas",
    categoria: "listo",
    formato: "Lista para hornear en casa",
    descripcion: "Te la llevás armada y la terminás en tu horno, para comerla recién hecha.",
    sugerencia: "",
    grupos: [
      {
        titulo: "Variedades",
        items: [
          { nombre: "Muzzarella", detalle: "", precio: 10500 },
          { nombre: "Especial", detalle: "", precio: 11500 },
          { nombre: "Calabresa", detalle: "", precio: 12000 },
          { nombre: "Cuatro quesos", detalle: "", precio: 12500 },
          { nombre: "Roquefort", detalle: "", precio: 13000 },
          { nombre: "Jamón crudo", detalle: "", precio: 13000 },
          { nombre: "Ananá", detalle: "", precio: 14000 },
        ],
      },
    ],
  },
  {
    id: "empanadas",
    nombre: "Empanadas",
    categoria: "picar",
    formato: "Por media docena",
    descripcion: "Repulgue a mano y rellenos bien jugosos.",
    sugerencia: "",
    grupos: [
      {
        titulo: "Variedades",
        items: [
          { nombre: "Árabes", detalle: "", precio: 9000 },
          { nombre: "Dulces", detalle: "", precio: 7500 },
          { nombre: "Acelga", detalle: "", precio: 7000 },
          { nombre: "Jamón y queso XL", detalle: "", precio: 7000 },
          { nombre: "Saladas", detalle: "", precio: 7500 },
          { nombre: "Pollo", detalle: "", precio: 7000 },
        ],
      },
    ],
  },
  {
    id: "picadas",
    nombre: "Picadas",
    categoria: "picar",
    formato: "Se cobra según el peso",
    descripcion: "Te la armamos en el momento con fiambres, quesos y acompañamientos. Mirá los modelos de referencia y contanos cuál querés.",
    sugerencia: "",
    nota: "Se pesa la bandeja y pagás solo lo que lleva. No hace falta que sea un kilo.",
    precioKilo: 40000,          // precio por kilo
    // Modelos de referencia: cada uno con su foto y un nombre corto
    fotos: [
      { foto: "img/picada1.webp", nombre: "En caja" },
      { foto: "img/picada2.webp", nombre: "En bandeja" },
      { foto: "img/picada3.webp", nombre: "Tabla redonda" },
    ],
    grupos: [
    ],
  },
  {
    id: "sandwiches",
    nombre: "Sándwiches de miga",
    categoria: "picar",
    formato: "Docena, media docena o unidad",
    descripcion: "Hechos en el día con pan de miga fresco. También armamos cajas surtidas.",
    sugerencia: "Pedí una caja surtida para cumpleaños y reuniones.",
    grupos: [
      {
        titulo: "Variedades",
        items: [
          { nombre: "Jamón y queso", detalle: "", precio: null },
          { nombre: "Jamón crudo y queso", detalle: "", precio: null },
          { nombre: "Vitel toné", detalle: "", precio: null },
          { nombre: "Verdura", detalle: "Lechuga y tomate", precio: null },
          { nombre: "Tomate y huevo", detalle: "", precio: null },
          { nombre: "Milán y queso", detalle: "", precio: null },
          { nombre: "Roquefort y nuez", detalle: "", precio: null },
          { nombre: "Choclo", detalle: "", precio: null },
        ],
      },
      {
        titulo: "Presentación",
        items: [
          { nombre: "Por docena", detalle: "", precio: null },
          { nombre: "Media docena", detalle: "", precio: null },
          { nombre: "Por unidad", detalle: "", precio: null },
          { nombre: "Caja surtida", detalle: "", precio: null },
        ],
      },
    ],
  },
  {
    id: "postres",
    nombre: "Postres",
    categoria: "postres",
    formato: "Según el día",
    descripcion: "Lo dulce cambia cada día. Preguntanos qué hay hoy.",
    sugerencia: "",
    precioTexto: "Consultá en el día",
    grupos: [
      {
        titulo: "Lo que suele haber",
        items: [
          { nombre: "Imperial ruso chico", detalle: "", precio: null },
          { nombre: "Chocotorta", detalle: "", precio: null },
        ],
      },
    ],
  },
];

/* ---------- OCASIONES ESPECIALES ----------
   Aparecen en la sección "Para ocasiones especiales".
   mensaje: así empieza la consulta de WhatsApp. */
const OCASIONES = [
  {
    nombre: "Cumpleaños",
    texto: "Picadas, sándwiches de miga, empanadas y postres para festejar sin cocinar.",
    foto: "img/postres.jpg",
    mensaje: "Quería consultar por un pedido para un cumpleaños.",
  },
  {
    nombre: "Regalos empresariales",
    texto: "Cajas de picadas para regalar a clientes y equipos de trabajo.",
    foto: "img/regalo-empresarial.webp",
    mensaje: "Quería consultar por cajas de picadas como regalo empresarial.",
  },
];

/* ---------- ESPECIAL FIESTAS ----------
   activo: true para mostrarlo, false para ocultarlo.
   hasta: después de esta fecha se oculta solo (año-mes-día).
   encuadre (opcional): qué parte de la foto se ve si se recorta.
     "center" (medio), "center top" (arriba), "center bottom" (abajo),
     "left center" (izquierda), "right center" (derecha). */
const FIESTAS = {
  activo: true,
  hasta: "2027-01-01",
  aviso: "Especial Fiestas · Torres de panqueques y sanguchones por encargue",
  titulo: "Torres y sanguchones para la mesa de fin de año",
  bajada: "Solo por encargue. Encargalos con anticipación y llegá a la mesa con todo resuelto.",
  productos: [
    {
      nombre: "Torre de panqueques",
      texto: "Capas y capas de panqueques con fiambres, verduras, huevo y mayonesa. Un clásico de las fiestas.",
      foto: "img/torre.webp",
      mensaje: "Quería encargar una torre de panqueques para las fiestas. ¿Qué tamaños y precios tienen?",
    },
    {
      nombre: "Sanguchón",
      texto: "Sándwich gigante de miga, decorado y listo para cortar. Ideal para Navidad, Año Nuevo y las juntadas de fin de año.",
      foto: "img/sanguchon.webp",
      mensaje: "Quería encargar un sanguchón para las fiestas. ¿Qué tamaños y precios tienen?",
    },
  ],
};