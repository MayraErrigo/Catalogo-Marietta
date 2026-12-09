/* =====================================================
   DATOS DEL CATÁLOGO DE MARIETTA PASTAS
   -----------------------------------------------------
   Este es el ÚNICO archivo que hay que tocar para
   actualizar precios, productos, horarios o contacto.

   PRECIOS: escribí el número sin puntos ni signo $.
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
  { id: "pastas",  nombre: "Pastas frescas",    frase: "Para hervir y servir en minutos.",     foto: "img/pastas.webp" },
  { id: "salsas",  nombre: "Salsas",            frase: "La compañera de tu pasta, lista.",     foto: "img/salsas.webp" },
  { id: "listo",   nombre: "Listo para llevar", frase: "Solo calentar u hornear en casa.",     foto: "img/listo.webp" },
  { id: "picar",   nombre: "Para picar",        frase: "Empanadas, picadas y sándwiches.",     foto: "img/picar.webp" },
  { id: "postres", nombre: "Postres",           frase: "El final dulce, según el día.",        foto: "img/postres.jpg" },  // poné tu foto con este nombre
];

const PRODUCTOS = [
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
          { nombre: "Osobuco", detalle: "Osobuco de ternera cocinado lentamente, con cebolla y morrón.", precio: null },
          { nombre: "Bondiola", detalle: "Bondiola de cerdo cocinada lentamente, tierna y de sabor intenso.", precio: null },
          { nombre: "Roast beef", detalle: "", precio: null },
          { nombre: "Ricota", detalle: "Ricota fresca condimentada, suave y cremosa.", precio: null },
          { nombre: "Jamón y queso", detalle: "", precio: null },
          { nombre: "Carne y espinaca", detalle: "", precio: null },
        ],
      },
    ],
  },
  {
    id: "ravioles",
    nombre: "Ravioles",
    categoria: "pastas",
    formato: "Por kilo",
    descripcion: "El clásico de los domingos, con masa fina y bien rellenos.",
    sugerencia: "Con salsa bolognesa o tomate con pollo desmenuzado.",
    grupos: [
      {
        titulo: "Variedades",
        items: [
          { nombre: "Pollo", detalle: "Pollo desmenuzado con vegetales frescos.", precio: null },
          { nombre: "Carne y espinaca", detalle: "", precio: null },
        ],
      },
    ],
  },
  {
    id: "tortellis",
    nombre: "Tortellis",
    categoria: "pastas",
    formato: "Por kilo",
    descripcion: "Pequeños, plegados a mano y con un relleno que sorprende.",
    sugerencia: "El de ternera al Malbec va solo con manteca y queso rallado.",
    grupos: [
      {
        titulo: "Variedades",
        items: [
          { nombre: "Pollo", detalle: "", precio: null },
          { nombre: "Carne y espinaca", detalle: "", precio: null },
          { nombre: "Ternera al Malbec", detalle: "", precio: null },
        ],
      },
    ],
  },
  {
    id: "noquis",
    nombre: "Ñoquis",
    categoria: "pastas",
    formato: "Por kilo",
    descripcion: "Hechos con papas frescas, harina y huevo. Sabor delicado y textura suave.",
    sugerencia: "Con salsa de tomate, bolognesa o salsa rosa.",
    grupos: [
      {
        titulo: "Variedades",
        items: [
          { nombre: "Tradicionales", detalle: "", precio: null },
          { nombre: "De verdura", detalle: "Coloreados con alimentos naturales: espinaca, remolacha y zanahoria.", precio: null },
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
    grupos: [
      {
        titulo: "Variedades",
        items: [
          { nombre: "Cinta chica", detalle: "", precio: null },
          { nombre: "Cinta grande", detalle: "", precio: null },
        ],
      },
    ],
  },
  {
    id: "canelones",
    nombre: "Canelones",
    categoria: "pastas",
    formato: "Por media docena",
    descripcion: "Rellenos de carne vacuna y espinaca, con un toque de especias.",
    sugerencia: "Con salsa bolognesa o salsa de tomate con pollo desmenuzado.",
    grupos: [
      {
        titulo: "Variedades",
        items: [
          { nombre: "Carne y espinaca", detalle: "", precio: null },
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
        titulo: "Variedades",
        items: [
          { nombre: "Tomate", detalle: "", precio: null },
          { nombre: "Bolognesa", detalle: "", precio: null },
          { nombre: "Pollo desmenuzado", detalle: "", precio: null },
        ],
      },
      {
        titulo: "Tamaños",
        items: [
          { nombre: "Bandeja chica", detalle: "", precio: null },
          { nombre: "Bandeja grande", detalle: "", precio: null },
        ],
      },
    ],
  },
  {
    id: "lasagnas",
    nombre: "Lasañas",
    categoria: "listo",
    formato: "Lista para calentar",
    descripcion: "Capas de pasta, relleno y salsa. Solo hay que calentarla.",
    sugerencia: "",
    grupos: [
      {
        titulo: "Tamaños",
        items: [
          { nombre: "Chica", detalle: "Come uno", precio: null },
          { nombre: "Grande", detalle: "Comen dos o tres", precio: null },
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
          { nombre: "Verdura", detalle: "", precio: null },
          { nombre: "Choclo", detalle: "", precio: null },
        ],
      },
      {
        titulo: "Tamaños",
        items: [
          { nombre: "Chica", detalle: "Come uno", precio: null },
          { nombre: "Grande", detalle: "Comen dos", precio: null },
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
          { nombre: "Especial", detalle: "", precio: null },
          { nombre: "Napolitana", detalle: "", precio: null },
          { nombre: "Jamón crudo", detalle: "", precio: null },
          { nombre: "Ananá", detalle: "", precio: null },
          { nombre: "Cuatro quesos", detalle: "", precio: null },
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
          { nombre: "Saladas", detalle: "", precio: null },
          { nombre: "Dulces", detalle: "", precio: null },
          { nombre: "Árabes", detalle: "", precio: null },
          { nombre: "Jamón y queso", detalle: "", precio: null },
          { nombre: "Bondiola", detalle: "", precio: null },
        ],
      },
    ],
  },
  {
    id: "picadas",
    nombre: "Picadas",
    categoria: "picar",
    formato: "Se arma en el momento",
    descripcion: "Te la armamos en el momento. Te mostramos imágenes de cómo queda para que elijas.",
    sugerencia: "",
    precioTexto: "Precio según peso",
    grupos: [],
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
