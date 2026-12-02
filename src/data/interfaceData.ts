import { WindowHotspot, RibbonTabInfo } from '../types';

export const ENTRY_STEPS = [
  {
    step: '01',
    title: 'Menú Inicio o Búsqueda',
    command: 'Tecla Windows → escribir "Word" → Enter',
    detail:
      'Es la vía más rápida en Windows 10 y Windows 11. Verás el ícono azul con la letra W blanca.',
  },
  {
    step: '02',
    title: 'Comando Ejecutar (Atajo técnico)',
    command: 'Windows + R → escribir "winword" → Enter',
    detail:
      'Funciona en cualquier versión de Office instalada, incluso si no aparece el acceso directo en el escritorio.',
  },
  {
    step: '03',
    title: 'Pantalla de Presentación',
    command: 'Elegir "Documento en blanco" o Plantilla',
    detail:
      'Al entrar, Word te muestra tus archivos recientes a la izquierda/abajo y la galería de plantillas (Hojas de Vida, Cartas, Folletos) arriba.',
  },
  {
    step: '04',
    title: 'Entorno de Trabajo Listo',
    command: 'Hoja blanca + Cursor parpadeante (|)',
    detail:
      'Cuando ves la hoja blanca con el punto de inserción parpadeando, ya puedes configurar el tamaño de papel (Carta/Oficio) y redactar.',
  },
];

export const WINDOW_HOTSPOTS: WindowHotspot[] = [
  {
    id: 'quick-access',
    number: 1,
    name: 'Barra de herramientas de acceso rápido',
    zone: 'Esquina superior izquierda',
    description:
      'Contiene los comandos que usas a cada minuto sin importar en qué pestaña estés: Autoguardado, Guardar, Deshacer y Rehacer.',
    howToUse:
      'Haz clic en la pequeña flecha al final de esta barra para añadir botones frecuentes como Impresión rápida o Nuevo.',
    shortcut: 'Ctrl + G / Ctrl + Z / Ctrl + Y',
  },
  {
    id: 'title-bar',
    number: 2,
    name: 'Barra de título y Búsqueda',
    zone: 'Centro superior',
    description:
      'Muestra el nombre del archivo actual (por ejemplo, "Carta_Comercial.docx") y una caja de búsqueda inteligente ("Buscar") para encontrar cualquier herramienta.',
    howToUse:
      'Si no recuerdas en qué menú está una función (como "Marca de agua"), escríbela en la barra de búsqueda superior.',
    shortcut: 'Alt + Q (Ir a Buscar)',
  },
  {
    id: 'window-controls',
    number: 3,
    name: 'Controles de ventana y Cuenta',
    zone: 'Esquina superior derecha',
    description:
      'Permite ocultar o mostrar la cinta de opciones, Minimizar la ventana, Restaurar/Maximizar o Cerrar Microsoft Word.',
    howToUse:
      'Antes de cerrar con la X, asegúrate de guardar los cambios para no perder tu trabajo.',
    shortcut: 'Alt + F4 (Cerrar Word)',
  },
  {
    id: 'tabs',
    number: 4,
    name: 'Pestañas de Menú',
    zone: 'Debajo de la barra de título',
    description:
      'Son las grandes categorías de herramientas: Archivo, Inicio, Insertar, Diseño, Disposición, Referencias, Correspondencia, Revisar y Vista.',
    howToUse:
      'Haz clic en cada pestaña para cambiar los botones disponibles en la Cinta de Opciones. También aparecen pestañas contextuales cuando seleccionas una tabla o imagen.',
  },
  {
    id: 'ribbon',
    number: 5,
    name: 'Cinta de Opciones (Ribbon) y Grupos',
    zone: 'Franja principal de herramientas',
    description:
      'Agrupa visualmente todos los comandos en bloques temáticos con etiqueta inferior (Portapapeles, Fuente, Párrafo, Estilos, Edición).',
    howToUse:
      'Muchos grupos tienen un pequeño ícono de flecha en su esquina inferior derecha ("Iniciador de cuadro de diálogo") que abre opciones avanzadas.',
    shortcut: 'Ctrl + F1 (Contraer / Expandir cinta)',
  },
  {
    id: 'ruler',
    number: 6,
    name: 'Regla horizontal y vertical',
    zone: 'Borde superior e izquierdo de la hoja',
    description:
      'Mide exactamente el ancho útil del papel en centímetros. Las zonas grises representan los márgenes y la zona blanca el área escribible.',
    howToUse:
      'Actívala desde Vista → Regla. Permite arrastrar sangrías (primera línea, francesa) y colocar tabulaciones precisas.',
  },
  {
    id: 'workspace',
    number: 7,
    name: 'Área de trabajo (Hoja de documento)',
    zone: 'Centro de la pantalla',
    description:
      'Representa el papel físico real (Carta, Oficio o A4) donde redactas texto, insertas tablas, fotografías, columnas y gráficos.',
    howToUse:
      'Haz doble clic en el margen superior o inferior de la hoja para entrar directamente al Encabezado o Pie de página.',
  },
  {
    id: 'cursor',
    number: 8,
    name: 'Punto de inserción (Cursor)',
    zone: 'Dentro de la hoja',
    description:
      'Es la línea vertical parpadeante que indica exactamente dónde aparecerán las letras que escribas o los elementos que insertes.',
    howToUse:
      'Muévelo con clics del ratón o con las flechas del teclado. Mantén Ctrl + flechas para saltar palabra por palabra.',
  },
  {
    id: 'scrollbar',
    number: 9,
    name: 'Barra de desplazamiento vertical',
    zone: 'Borde derecho de la ventana',
    description:
      'Permite subir y bajar rápidamente a través de documentos de varias páginas mostrando un indicador del número de página actual.',
    howToUse:
      'Arrastra el deslizador con el ratón o utiliza la rueda de desplazamiento (scroll) del mouse.',
  },
  {
    id: 'status-bar',
    number: 10,
    name: 'Barra de estado (Páginas, Palabras, Idioma)',
    zone: 'Esquina inferior izquierda',
    description:
      'Muestra información en tiempo real: "Página 1 de 3", contador exacto de palabras, estado de revisión ortográfica e idioma de corrección.',
    howToUse:
      'Haz clic en el contador de palabras para ver estadísticas detalladas (caracteres, párrafos, líneas) o clic en el idioma para cambiar a Español.',
  },
  {
    id: 'view-buttons',
    number: 11,
    name: 'Botones de Vistas del documento',
    zone: 'Parte inferior derecha',
    description:
      'Permite alternar entre Modo de lectura (pantalla limpia tipo libro), Diseño de impresión (la vista recomendada para trabajar) y Diseño web.',
    howToUse:
      'Mantén siempre seleccionada la vista "Diseño de impresión" (el botón central) para ver márgenes, encabezados y saltos de página tal como saldrán impresos.',
  },
  {
    id: 'zoom-control',
    number: 12,
    name: 'Control deslizante de Zoom',
    zone: 'Esquina inferior derecha',
    description:
      'Acerca o aleja visualmente la hoja (del 10% al 500%) para leer detalles pequeños o revisar la maquetación completa de varias páginas sin alterar el tamaño real de impresión.',
    howToUse:
      'Arrastra el deslizador, usa los botones – / + o mantén presionada la tecla Ctrl mientras giras la rueda del mouse.',
    shortcut: 'Ctrl + Rueda del mouse',
  },
];

export const RIBBON_TABS: RibbonTabInfo[] = [
  {
    id: 'archivo',
    label: 'Archivo',
    purpose: 'Vista Backstage: administración del archivo completo, guardado, impresión y seguridad.',
    whenToUse: 'Al iniciar un documento nuevo, abrir plantillas, guardar como PDF, imprimir o proteger con contraseña.',
    tools: [
      {
        id: 'arch-nuevo',
        name: 'Nuevo y Plantillas',
        group: 'Gestión',
        description: 'Crea un documento en blanco o busca plantillas listas para Hojas de Vida, Cartas, Folletos y Facturas.',
        steps: ['Haz clic en Archivo → Nuevo', 'Elige Documento en blanco o escribe "Currículum" en el buscador de plantillas', 'Haz clic en Crear'],
        shortcut: 'Ctrl + U',
        example: 'Iniciar una Hoja de Vida moderna partiendo de una plantilla prediseñada.',
      },
      {
        id: 'arch-guardar',
        name: 'Guardar y Guardar como',
        group: 'Almacenamiento',
        description: 'Guarda los cambios en el archivo actual (.docx) o crea una copia con otro nombre, ubicación o formato.',
        steps: ['Haz clic en Archivo → Guardar como (o presiona F12)', 'Selecciona "Examinar" y elige tu carpeta', 'Escribe un nombre descriptivo y presiona Guardar'],
        shortcut: 'Ctrl + G / F12',
        example: 'Guardar una nueva versión "Contrato_Arrendamiento_Final.docx" sin sobrescribir el borrador.',
      },
      {
        id: 'arch-exportar',
        name: 'Exportar a PDF',
        group: 'Publicación',
        description: 'Convierte tu documento Word en un archivo PDF universal que conserva intactas fuentes, márgenes e imágenes.',
        steps: ['Ve a Archivo → Exportar', 'Haz clic en "Crear documento PDF/XPS"', 'Elige carpeta y pulsa Publicar'],
        example: 'Enviar una Hoja de Vida o Carta laboral por correo sin que se mueva el diseño.',
      },
      {
        id: 'arch-imprimir',
        name: 'Imprimir y Vista previa',
        group: 'Impresión',
        description: 'Previsualiza cada hoja antes de gastar papel, selecciona impresora, rango de páginas, doble cara y copias.',
        steps: ['Presiona Ctrl + P o ve a Archivo → Imprimir', 'Verifica que el tamaño (Carta/Oficio) coincida con el papel de la bandeja', 'Configura páginas (ej. 1-3) y pulsa Imprimir'],
        shortcut: 'Ctrl + P',
        example: 'Imprimir únicamente las páginas 1 y 2 de un informe de 10 hojas en doble cara.',
      },
      {
        id: 'arch-proteger',
        name: 'Proteger documento',
        group: 'Información',
        description: 'Cifra el documento con contraseña de apertura o restringe la edición para proteger contratos e informes confidenciales.',
        steps: ['Ve a Archivo → Información', 'Haz clic en Proteger documento', 'Elige "Cifrar con contraseña" y confirma la clave'],
        example: 'Bloquear una liquidación de nómina o contrato privado con contraseña.',
      },
    ],
  },
  {
    id: 'inicio',
    label: 'Inicio',
    purpose: 'La pestaña que usarás el 80% del tiempo: tipografía, párrafos, viñetas, estilos y edición rápida.',
    whenToUse: 'Al escribir, dar formato a letras, alinear párrafos, crear listas, aplicar estilos de título y buscar texto.',
    tools: [
      {
        id: 'ini-portapapeles',
        name: 'Copiar, Pegar y Copiar Formato',
        group: 'Portapapeles',
        description: 'Duplica o mueve bloques de texto y clona el estilo exacto (fuente, color, tamaño) de un título a otro usando la brocha.',
        steps: ['Selecciona el texto origen', 'Usa Ctrl+C para copiar o haz clic en "Copiar formato"', 'Aplica en el destino con Ctrl+V o pasando la brocha'],
        shortcut: 'Ctrl+C / Ctrl+V / Ctrl+Mayús+C',
        example: 'Copiar el formato azul en negrita del Título 1 y aplicarlo a otros 5 subtítulos con un clic.',
      },
      {
        id: 'ini-fuente',
        name: 'Fuente, Tamaño, Negrita y Color',
        group: 'Fuente',
        description: 'Controla la apariencia de las letras: familia tipográfica, tamaño en puntos, negrita, cursiva, subrayado, resaltado y cambio MAYÚS/minús.',
        steps: ['Selecciona el texto deseado', 'Elige fuente (Calibri, Arial, Times New Roman) y tamaño', 'Aplica Negrita (Ctrl+N) o cambia mayúsculas con Mayús+F3'],
        shortcut: 'Ctrl+N / Ctrl+K / Ctrl+S / Mayús+F3',
        example: 'Resaltar el asunto de una carta comercial en Arial 11 Negrita.',
      },
      {
        id: 'ini-vinetas',
        name: 'Viñetas, Numeración y Multinivel',
        group: 'Párrafo',
        description: 'Organiza ítems, requisitos o procedimientos paso a paso en listas limpias con niveles jerárquicos.',
        steps: ['Selecciona los renglones de la lista', 'Pulsa Viñetas o Numeración', 'Usa Tab para crear subniveles y Mayús+Tab para regresar'],
        shortcut: 'Ctrl + Mayús + L',
        example: 'Enumerar tus 4 principales logros laborales en tu Hoja de Vida.',
      },
      {
        id: 'ini-alineacion',
        name: 'Alineación e Interlineado',
        group: 'Párrafo',
        description: 'Alinea el texto (Izquierda, Centro, Derecha, Justificado) y controla la separación vertical entre renglones (1.0, 1.15, 1.5, 2.0).',
        steps: ['Coloca el cursor en el párrafo (o selecciona varios)', 'Aplica Justificar (Ctrl+J) para cuerpos de texto', 'Elige interlineado 1,5 (Ctrl+5) para lectura descansada'],
        shortcut: 'Ctrl+Q / T / D / J — Ctrl+5',
        example: 'Justificar el cuerpo de una carta formal y centrar el título de un memorando.',
      },
      {
        id: 'ini-estilos',
        name: 'Estilos (Normal, Título 1, Título 2)',
        group: 'Estilos',
        description: 'Etiqueta la jerarquía estructural del documento para mantener coherencia visual y generar Tablas de Contenido automáticas.',
        steps: ['Ubica el cursor en el título de capítulo', 'Haz clic en "Título 1" en la galería de Estilos', 'Aplica "Título 2" a los subtemas'],
        shortcut: 'Alt + Ctrl + 1 / Alt + Ctrl + 2',
        example: 'Estructurar los capítulos de una tesis para crear el índice automático en 1 segundo.',
      },
      {
        id: 'ini-buscar',
        name: 'Buscar y Reemplazar',
        group: 'Edición',
        description: 'Localiza palabras al instante y sustituye términos repetidos en todo el documento de una sola vez.',
        steps: ['Presiona Ctrl+L para abrir Reemplazar', 'Escribe la palabra antigua en "Buscar" y la nueva en "Reemplazar con"', 'Haz clic en "Reemplazar todos"'],
        shortcut: 'Ctrl + B (Buscar) / Ctrl + L (Reemplazar)',
        example: 'Cambiar el año "2025" por "2026" en las 18 menciones de un contrato en un segundo.',
      },
    ],
  },
  {
    id: 'insertar',
    label: 'Insertar',
    purpose: 'Agrega elementos visuales y estructurales: portadas, tablas, imágenes, encabezados, números de página y letra capital.',
    whenToUse: 'Cuando necesites enriquecer el documento más allá del texto simple.',
    tools: [
      {
        id: 'ins-paginas',
        name: 'Portada y Salto de Página',
        group: 'Páginas',
        description: 'Añade portadas profesionales prediseñadas o inicia una página nueva limpia sin presionar Enter repetidamente.',
        steps: ['Ubica el cursor donde debe terminar la hoja actual', 'Haz clic en Insertar → Salto de página (o Ctrl+Enter)', 'Comienza a escribir limpio en la hoja nueva'],
        shortcut: 'Ctrl + Enter',
        example: 'Separar la portada del inicio del informe para que nunca se corra el título.',
      },
      {
        id: 'ins-tablas',
        name: 'Tablas',
        group: 'Tablas',
        description: 'Organiza presupuestos, horarios, comparativas o datos de memorandos en filas y columnas alineadas.',
        steps: ['Haz clic en Insertar → Tabla', 'Arrastra en la cuadrícula el número de columnas y filas', 'Personaliza colores en Diseño de tabla'],
        example: 'Crear un cuadro resumen de presupuesto mensual en un memorando administrativo.',
      },
      {
        id: 'ins-imagenes',
        name: 'Imágenes, Formas y SmartArt',
        group: 'Ilustraciones',
        description: 'Inserta fotografías, logotipos, diagramas de flujo y organigramas con ajuste de texto profesional.',
        steps: ['Ve a Insertar → Imágenes → Este dispositivo', 'Selecciona tu archivo', 'Ajusta el texto como "Cuadrado" o "Detrás del texto"'],
        example: 'Insertar una fotografía en un boletín periodístico rodeada de texto en 2 columnas.',
      },
      {
        id: 'ins-encabezado',
        name: 'Encabezado, Pie y Número de Página',
        group: 'Encabezado y pie de página',
        description: 'Añade títulos repetitivos superiores, datos de contacto inferiores y numeración automática arábiga o romana.',
        steps: ['Haz clic en Insertar → Número de página', 'Elige Principio o Final de página', 'Marca "Primera página diferente" si tienes portada'],
        example: 'Numerar un informe de 12 páginas en la esquina inferior derecha excluyendo la portada.',
      },
      {
        id: 'ins-letracapital',
        name: 'Cuadro de texto y Letra Capital',
        group: 'Texto',
        description: 'Coloca recuadros flotantes destacados o agranda la primera letra de un artículo al estilo periódico o revista.',
        steps: ['Ubica el cursor en el primer párrafo del artículo', 'Ve a Insertar → Letra capital → En texto', 'Ajusta líneas ocupadas en Opciones de letra capital'],
        example: 'Iniciar la noticia principal de un boletín universitario con una elegante Letra Capital de 3 líneas.',
      },
    ],
  },
  {
    id: 'diseno',
    label: 'Diseño',
    purpose: 'Controla la estética global del documento: temas de color, marcas de agua, imágenes de fondo y bordes de página.',
    whenToUse: 'Al embellecer diplomas, portadas, manuales corporativos o documentos confidenciales.',
    tools: [
      {
        id: 'dis-temas',
        name: 'Temas, Colores y Fuentes',
        group: 'Formato del documento',
        description: 'Cambia de un solo clic la paleta de colores y tipografías de todos los títulos, tablas y gráficos del archivo.',
        steps: ['Ve a Diseño → Temas', 'Pasa el cursor sobre los temas para previsualizar', 'Haz clic en el que mejor refleje tu marca'],
        example: 'Adaptar un informe completo a los colores institucionales azul y gris en un clic.',
      },
      {
        id: 'dis-marca-agua',
        name: 'Marca de Agua (Texto o Imagen de fondo)',
        group: 'Fondo de página',
        description: 'Coloca un sello semitransparente ("CONFIDENCIAL", "BORRADOR") o un logotipo/imagen decolorada de fondo en todas las hojas.',
        steps: ['Ve a Diseño → Marca de agua → Marcas de agua personalizadas', 'Elige Marca de agua de imagen (con Decolorar) o de texto', 'Haz clic en Aplicar y Aceptar'],
        example: 'Colocar el escudo institucional decolorado como imagen de fondo en un certificado oficial.',
      },
      {
        id: 'dis-color-pagina',
        name: 'Color de Página',
        group: 'Fondo de página',
        description: 'Aplica un tono sólido suave o efecto de relleno al fondo de toda la hoja para documentos digitales o folletos.',
        steps: ['Ve a Diseño → Color de página', 'Elige un tono muy suave (marfil, azul cielo pálido) que preserve el contraste del texto'],
        example: 'Dar un tono pergamino sutil a un diploma digital exportado en PDF.',
      },
      {
        id: 'dis-bordes',
        name: 'Bordes de Página',
        group: 'Fondo de página',
        description: 'Enmarca toda la hoja (o solo la primera página) con líneas simples, dobles, sombreadas o artísticas.',
        steps: ['Ve a Diseño → Bordes de página', 'Selecciona Cuadro, elige estilo doble y color azul marino', 'En "Aplicar a" elige Todo el documento o Solo la primera página'],
        example: 'Enmarcar un Certificado de Asistencia con doble borde institucional azul marino.',
      },
    ],
  },
  {
    id: 'disposicion',
    label: 'Disposición',
    purpose: 'Define la arquitectura física del papel: Tamaño Carta/Oficio, Márgenes, Orientación, Columnas periodísticas y Saltos de sección.',
    whenToUse: 'SIEMPRE al inicio del documento para fijar el papel, y al diseñar columnas o mezclar páginas verticales y horizontales.',
    tools: [
      {
        id: 'disp-margenes',
        name: 'Márgenes',
        group: 'Configurar página',
        description: 'Define el espacio en blanco alrededor del texto (Normal, Estrecho, Moderado o Personalizado como 2,54 cm APA).',
        steps: ['Ve a Disposición → Márgenes', 'Selecciona Normal, Estrecho o Márgenes personalizados', 'Ingresa los centímetros exactos y pulsa Aceptar'],
        example: 'Aplicar márgenes de 2,54 cm por los cuatro lados para cumplir Normas APA 7ª edición.',
      },
      {
        id: 'disp-orientacion',
        name: 'Orientación (Vertical / Horizontal)',
        group: 'Configurar página',
        description: 'Gira la hoja entre formato retrato (Vertical) y apaisado (Horizontal).',
        steps: ['Ve a Disposición → Orientación', 'Selecciona Horizontal para diplomas, tablas anchas o trípticos'],
        example: 'Colocar la hoja en Horizontal para diseñar un Certificado de Excelencia.',
      },
      {
        id: 'disp-tamano',
        name: 'Tamaño de Papel (Carta, Oficio, A4)',
        group: 'Configurar página',
        description: 'Ajusta el formato exacto de la hoja de impresión: Carta (21,59×27,94 cm), Oficio/Legal (21,59×35,56 cm) o A4 (21×29,7 cm).',
        steps: ['Ve a Disposición → Tamaño', 'Elige Carta, Oficio (Legal) o A4', 'Si usas Oficio latinoamericano de 33 cm, ingrésalo en Más tamaños de papel'],
        example: 'Configurar un contrato legal en Tamaño Oficio para aprovechar mayor altura por página.',
      },
      {
        id: 'disp-columnas',
        name: 'Columnas Periodísticas',
        group: 'Configurar página',
        description: 'Divide el texto seleccionado en 2 o 3 columnas tipo periódico, con opción de línea vertical divisoria.',
        steps: ['Selecciona solo los párrafos del cuerpo (no el título)', 'Ve a Disposición → Columnas → Más columnas', 'Elige Dos o Tres y activa "Línea entre columnas"'],
        example: 'Maquetar el boletín mensual del colegio en 2 columnas periodísticas con línea divisoria.',
      },
      {
        id: 'disp-saltos',
        name: 'Saltos de Página, Columna y Sección',
        group: 'Configurar página',
        description: 'Controla el flujo entre páginas, columnas y secciones independientes (clave para numerar desde la página 2 o girar una sola hoja).',
        steps: ['Ubica el cursor en el punto de corte', 'Ve a Disposición → Saltos', 'Elige Columna o Saltos de sección → Página siguiente'],
        shortcut: 'Ctrl+Enter (Página) / Ctrl+Mayús+Enter (Columna)',
        example: 'Crear una sección nueva tras la portada para iniciar la numeración en "1" en el contenido.',
      },
    ],
  },
  {
    id: 'referencias',
    label: 'Referencias',
    purpose: 'Herramientas académicas y editoriales: Tablas de contenido automáticas, notas al pie, citas y bibliografía APA.',
    whenToUse: 'En trabajos de grado, tesis, manuales técnicos e informes ejecutivos de múltiples páginas.',
    tools: [
      {
        id: 'ref-toc',
        name: 'Tabla de Contenido Automática',
        group: 'Tabla de contenido',
        description: 'Construye automáticamente el índice general leyendo todos los textos con estilos Título 1, Título 2 y Título 3.',
        steps: ['Aplica Estilos de Título en el documento', 'Ve a Referencias → Tabla de contenido', 'Elige Tabla automática 1 y actualiza cuando edites'],
        example: 'Generar en 2 segundos un índice de 25 secciones con números de página exactos.',
      },
      {
        id: 'ref-notas',
        name: 'Insertar Nota al Pie',
        group: 'Notas al pie',
        description: 'Añade aclaraciones numeradas en la parte inferior de la hoja actual vinculadas a una palabra del texto.',
        steps: ['Coloca el cursor junto a la palabra a aclarar', 'Haz clic en Referencias → Insertar nota al pie', 'Escribe la aclaración abajo'],
        shortcut: 'Alt + Ctrl + O',
        example: 'Explicar el significado de una sigla legal al pie de la página.',
      },
      {
        id: 'ref-apa',
        name: 'Citas y Bibliografía (Normas APA)',
        group: 'Citas y bibliografía',
        description: 'Administra libros, sitios web y artículos académicos e inserta citas y la lista de referencias final con formato normativo.',
        steps: ['Selecciona Estilo: APA', 'Usa Insertar cita → Agregar nueva fuente', 'Al final del documento pulsa Bibliografía → Insertar bibliografía'],
        example: 'Crear una bibliografía ordenada alfabéticamente con sangría francesa automática.',
      },
    ],
  },
  {
    id: 'correspondencia',
    label: 'Correspondencia',
    purpose: 'Automatización de oficina: genera decenas o cientos de cartas, sobres, etiquetas o certificados personalizados a la vez.',
    whenToUse: 'Cuando necesitas enviar el mismo documento a muchas personas cambiando solo nombre, cargo, dirección o nota.',
    tools: [
      {
        id: 'corr-combinar',
        name: 'Iniciar Combinación de Correspondencia',
        group: 'Iniciar combinación',
        description: 'Conecta una plantilla de Word (carta o diploma) con una tabla de Excel que contiene la lista de destinatarios.',
        steps: ['Ve a Correspondencia → Iniciar combinación → Cartas', 'Haz clic en Seleccionar destinatarios → Usar una lista existente (Excel)', 'Inserta los campos combinados («Nombre», «Curso») y pulsa Finalizar y combinar'],
        example: 'Generar 80 diplomas con nombre diferente en menos de 2 minutos sin copiar y pegar.',
      },
      {
        id: 'corr-sobres',
        name: 'Sobres y Etiquetas',
        group: 'Crear',
        description: 'Configura tamaños exactos de sobres postales o planillas de etiquetas adhesivas listas para imprimir.',
        steps: ['Ve a Correspondencia → Sobres o Etiquetas', 'Escribe dirección de entrega y remitente', 'Elige el tamaño del sobre e imprime'],
        example: 'Imprimir etiquetas adhesivas con los datos de todos los clientes para envíos físicos.',
      },
    ],
  },
  {
    id: 'revisar',
    label: 'Revisar',
    purpose: 'Control de calidad y trabajo colaborativo: ortografía, gramática, sinónimos, conteo de palabras, comentarios y control de cambios.',
    whenToUse: 'SIEMPRE antes de entregar, imprimir o enviar cualquier documento importante.',
    tools: [
      {
        id: 'rev-ortografia',
        name: 'Editor (Ortografía y Gramática)',
        group: 'Revisión',
        description: 'Detecta errores de tildes, ortografía, concordancia gramatical y sugiere mejoras de claridad.',
        steps: ['Presiona F7 o haz clic en Revisar → Editor', 'Revisa cada sugerencia y elige la corrección apropiada'],
        shortcut: 'F7',
        example: 'Eliminar errores de tildes antes de exportar tu Hoja de Vida a PDF.',
      },
      {
        id: 'rev-sinonimos',
        name: 'Sinónimos y Contar Palabras',
        group: 'Revisión',
        description: 'Propone palabras alternativas para evitar repeticiones y entrega conteo exacto de palabras, caracteres y párrafos.',
        steps: ['Selecciona una palabra repetida', 'Presiona Mayús + F7 para ver sinónimos', 'Usa Contar palabras para verificar límites en ensayos'],
        shortcut: 'Mayús + F7',
        example: 'Reemplazar "importante" por "fundamental" o "estratégico" en un informe ejecutivo.',
      },
      {
        id: 'rev-cambios',
        name: 'Control de Cambios y Comentarios',
        group: 'Seguimiento',
        description: 'Registra cada edición de color distinto y permite dejar notas al margen sin alterar el texto original.',
        steps: ['Activa Revisar → Control de cambios', 'Edita o inserta un Nuevo comentario', 'El autor revisa y decide Aceptar o Rechazar'],
        shortcut: 'Ctrl + Mayús + E',
        example: 'Revisar un contrato con tu equipo jurídico conservando el historial exacto de sugerencias.',
      },
    ],
  },
  {
    id: 'vista',
    label: 'Vista',
    purpose: 'Controla cómo visualizas tu documento en pantalla: Regla, Panel de navegación, Zoom y comparación en paralelo.',
    whenToUse: 'Para activar la regla, navegar documentos largos por capítulos o ver dos páginas simultáneamente.',
    tools: [
      {
        id: 'vis-regla',
        name: 'Regla y Líneas de cuadrícula',
        group: 'Mostrar',
        description: 'Muestra las reglas graduadas en centímetros para precisión milimétrica en sangrías, márgenes y tabulaciones.',
        steps: ['Ve a Vista → grupo Mostrar', 'Marca la casilla "Regla"'],
        example: 'Activar la regla para alinear exactamente las fechas de una Hoja de Vida.',
      },
      {
        id: 'vis-navegacion',
        name: 'Panel de Navegación',
        group: 'Mostrar',
        description: 'Abre un índice lateral interactivo con todos tus títulos y miniaturas de páginas para saltar al instante.',
        steps: ['Ve a Vista → marca "Panel de navegación"', 'Haz clic en cualquier título para saltar directamente a esa sección'],
        example: 'Navegar rápidamente por un manual de 40 páginas sin perder tiempo desplazando.',
      },
      {
        id: 'vis-zoom',
        name: 'Zoom, Varias Páginas y Dividir',
        group: 'Zoom / Ventana',
        description: 'Permite ver 2 páginas lado a lado para auditar la diagramación general o dividir la ventana para consultar la página 1 mientras escribes la página 10.',
        steps: ['Ve a Vista → Varias páginas para revisar el diseño global', 'Usa Vista → Dividir para ver dos partes del mismo archivo a la vez'],
        example: 'Comprobar que todas las hojas de un boletín tengan equilibrio visual antes de imprimir.',
      },
    ],
  },
];
