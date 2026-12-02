import { QuizModule } from '../types';

export const EVALUATION_QUIZZES: QuizModule[] = [
  {
    id: 'quiz-interfaz',
    title: 'Evaluación 1: Ingreso, Presentación y Partes de Word',
    subtitle: 'Módulo 1 · Interfaz, menús principales y guardado',
    passingScore: 70,
    questions: [
      {
        id: 'q1-1',
        question: '¿Cuál comando debes escribir en la ventana Ejecutar (Windows + R) para abrir Microsoft Word directamente?',
        options: ['msword', 'winword', 'wordpad', 'officeword'],
        correctIndex: 1,
        explanation:
          'El ejecutable oficial de Microsoft Word en Windows se llama exactamente "winword". Escribirlo en Windows + R abre Word de inmediato.',
      },
      {
        id: 'q1-2',
        question: '¿En qué pestaña debes hacer clic para activar o mostrar la Regla graduada en centímetros?',
        options: ['Archivo', 'Insertar', 'Vista', 'Diseño'],
        correctIndex: 2,
        explanation:
          'La Regla, las Líneas de cuadrícula y el Panel de navegación se activan en la pestaña Vista → grupo Mostrar.',
      },
      {
        id: 'q1-3',
        question: '¿Qué información muestra en tiempo real la Barra de Estado ubicada en la esquina inferior izquierda de Word?',
        options: [
          'El tamaño de la letra y los colores del tema',
          'Número de página actual, contador de palabras e idioma de corrección',
          'El historial de archivos recientes y plantillas en línea',
          'Los márgenes exactos y las columnas activas',
        ],
        correctIndex: 1,
        explanation:
          'La Barra de Estado muestra las páginas ("Página 1 de 5"), el conteo exacto de palabras y el idioma configurado para la revisión ortográfica.',
      },
      {
        id: 'q1-4',
        question: '¿Cuál es la mejor opción para enviar una Hoja de Vida o Carta por correo sin que se desconfiguren las fuentes ni los márgenes?',
        options: [
          'Guardarla como texto sin formato (.txt)',
          'Tomarle una captura de pantalla',
          'Exportarla como documento PDF (Archivo → Exportar → PDF)',
          'Cambiar la vista a Diseño Web',
        ],
        correctIndex: 2,
        explanation:
          'El formato PDF congela exactamente el diseño, las tipografías y los saltos de página en cualquier computador o celular.',
      },
      {
        id: 'q1-5',
        question: '¿Cuál es el atajo para abrir directamente el cuadro "Guardar como" y crear una copia o nueva versión del archivo?',
        options: ['F5', 'F7', 'F12', 'F1'],
        correctIndex: 2,
        explanation:
          'F12 abre al instante el cuadro de diálogo "Guardar como", mientras que Ctrl + G guarda los cambios sobre el mismo archivo.',
      },
    ],
  },
  {
    id: 'quiz-formato',
    title: 'Evaluación 2: Formato de Texto, Párrafos y Viñetas',
    subtitle: 'Módulo 2 · Tipografía, alineación, interlineado y listas',
    passingScore: 70,
    questions: [
      {
        id: 'q2-1',
        question: 'Escribiste todo un título en MAYÚSCULAS por error. ¿Qué atajo te permite cambiarlo a Tipo oración o minúsculas sin borrarlo?',
        options: ['Ctrl + M', 'Mayús + F3', 'Alt + F4', 'Ctrl + Espacio'],
        correctIndex: 1,
        explanation:
          'Mayús + F3 alterna el texto seleccionado entre Tipo oración, MAYÚSCULAS y minúsculas de forma inmediata.',
      },
      {
        id: 'q2-2',
        question: 'En una lista multinivel o con viñetas, ¿qué tecla presionas para crear un subnivel (sangría interna) y cuál para regresar al nivel anterior?',
        options: [
          'Espacio para bajar y Retroceso para subir',
          'Tab para bajar a un subnivel y Mayús + Tab para volver al nivel superior',
          'Enter para bajar y Esc para subir',
          'Ctrl + T para bajar y Ctrl + Q para subir',
        ],
        correctIndex: 1,
        explanation:
          'Tab desplaza el elemento hacia un subnivel (ej. de 1. a 1.1) y Mayús + Tab lo devuelve al nivel jerárquico superior.',
      },
      {
        id: 'q2-3',
        question: '¿Qué herramienta te permite clonar exactamente el color, fuente y tamaño de un título para aplicarlo a otro con un clic?',
        options: ['Borrar todo el formato', 'Copiar formato (brocha)', 'Panel de navegación', 'Control de cambios'],
        correctIndex: 1,
        explanation:
          'La brocha "Copiar formato" (en Inicio → Portapapeles) copia todos los atributos de estilo de un texto y los transfiere al destino.',
      },
      {
        id: 'q2-4',
        question: '¿Qué alineación es la estándar para el cuerpo principal de una Carta Formal o un contrato corporativo?',
        options: ['Centrada (Ctrl + T)', 'Derecha (Ctrl + D)', 'Justificada (Ctrl + J)', 'Con sangría francesa'],
        correctIndex: 2,
        explanation:
          'La alineación Justificada (Ctrl + J) iguala ambos bordes del párrafo dando un acabado recto y formal.',
      },
      {
        id: 'q2-5',
        question: '¿Por qué es fundamental usar Estilos ("Título 1", "Título 2") en lugar de solo agrandar y poner negrita manualmente en informes largos?',
        options: [
          'Porque Word no permite imprimir si no usas Estilos',
          'Porque los Estilos permiten generar y actualizar la Tabla de Contenido automáticamente',
          'Porque reducen el peso del archivo a la mitad',
          'Porque bloquean la edición a otras personas',
        ],
        correctIndex: 1,
        explanation:
          'La función Referencias → Tabla de contenido lee automáticamente los párrafos etiquetados como Título 1, Título 2 y Título 3.',
      },
    ],
  },
  {
    id: 'quiz-pagina',
    title: 'Evaluación 3: Tamaño Carta/Oficio, Márgenes y Columnas',
    subtitle: 'Módulo 3 · Configuración física del papel y maquetación periodística',
    passingScore: 70,
    questions: [
      {
        id: 'q3-1',
        question: '¿En qué pestaña de Microsoft Word configuras el Tamaño de papel (Carta / Oficio), los Márgenes, la Orientación y las Columnas?',
        options: ['Diseño', 'Disposición (o Formato)', 'Insertar', 'Revisar'],
        correctIndex: 1,
        explanation:
          'Todo el grupo "Configurar página" (Márgenes, Orientación, Tamaño, Columnas y Saltos) se encuentra en la pestaña Disposición.',
      },
      {
        id: 'q3-2',
        question: '¿Cuál es la diferencia principal entre una hoja Tamaño Carta y una hoja Tamaño Oficio (Legal)?',
        options: [
          'La hoja Oficio es más ancha pero igual de alta',
          'Tienen el mismo ancho (21,59 cm), pero Oficio es más alta (35,56 cm vs 27,94 cm de Carta)',
          'Oficio siempre viene en orientación horizontal',
          'Carta solo sirve para imprimir a color',
        ],
        correctIndex: 1,
        explanation:
          'Carta mide 21,59 × 27,94 cm, mientras que Oficio/Legal mantiene los 21,59 cm de ancho pero extiende su altura a 35,56 cm (o 33 cm en oficio local personalizado).',
      },
      {
        id: 'q3-3',
        question: 'Al crear un boletín periodístico en 2 columnas, ¿cómo logras que el Titular principal quede a lo ancho de toda la página y NO atrapado en la primera columna?',
        options: [
          'Usando la barra espaciadora para centrarlo',
          'Seleccionando ÚNICAMENTE los párrafos del cuerpo antes de aplicar Disposición → Columnas',
          'Poniendo el titular dentro del Pie de página',
          'Cambiando la hoja a tamaño Oficio',
        ],
        correctIndex: 1,
        explanation:
          'Al seleccionar solo los párrafos del cuerpo y aplicar columnas, Word crea automáticamente saltos de sección continuos manteniendo el titular a ancho completo.',
      },
      {
        id: 'q3-4',
        question: '¿Dónde se activa la línea vertical elegante que separa una columna periodística de la otra?',
        options: [
          'En Insertar → Formas dibujando una línea a mano',
          'En Disposición → Columnas → Más columnas → casilla "Línea entre columnas"',
          'En Diseño → Bordes de página',
          'En Inicio → Subrayado',
        ],
        correctIndex: 1,
        explanation:
          'La casilla "Línea entre columnas" dentro de "Más columnas" crea y ajusta automáticamente la línea vertical divisoria según la altura del texto.',
      },
      {
        id: 'q3-5',
        question: '¿Qué atajo fuerza un "Salto de columna" para que el texto siguiente pase arriba de la segunda columna?',
        options: ['Ctrl + Enter', 'Ctrl + Mayús + Enter', 'Alt + Enter', 'Mayús + Tab'],
        correctIndex: 1,
        explanation:
          'Ctrl + Enter inserta un salto de página, mientras que Ctrl + Mayús + Enter inserta un salto de columna exacto.',
      },
    ],
  },
  {
    id: 'quiz-encabezados',
    title: 'Evaluación 4: Encabezados, Pies y Numeración de Páginas',
    subtitle: 'Módulo 4 · Control de secciones, portadas y numeración',
    passingScore: 70,
    questions: [
      {
        id: 'q4-1',
        question: '¿Cuál es la forma más rápida con el mouse de abrir el área de Encabezado o Pie de página?',
        options: [
          'Hacer clic derecho en el centro de la hoja',
          'Hacer doble clic en el margen superior o en el margen inferior de la hoja',
          'Presionar la tecla Inicio dos veces',
          'Arrastrar la regla horizontal hacia arriba',
        ],
        correctIndex: 1,
        explanation:
          'Hacer doble clic directamente sobre el margen superior o inferior abre al instante la edición del encabezado y pie de página.',
      },
      {
        id: 'q4-2',
        question: 'Tienes un informe con Portada en la página 1. ¿Qué casilla debes marcar para que la portada NO muestre encabezado ni número de página?',
        options: [
          'Ocultar texto del documento',
          'Primera página diferente',
          'Páginas pares e impares diferentes',
          'Vincular al anterior',
        ],
        correctIndex: 1,
        explanation:
          'Al activar "Primera página diferente" en la cinta contextual de Encabezado y pie de página, la página 1 queda limpia mientras el resto conserva encabezado y numeración.',
      },
      {
        id: 'q4-3',
        question: 'Si deseas que tu informe NO numere las páginas 1 y 2 (portada e índice) y comience con el número "1" recién en la página 3, ¿qué dos pasos son obligatorios?',
        options: [
          'Insertar un Salto de página normal y borrar el número 1',
          'Insertar un Salto de sección (Página siguiente) al final de la pág. 2 y desactivar "Vincular al anterior" en la sección 2',
          'Usar cuadros de texto blancos tapando los números',
          'Guardar el índice en otro archivo aparte',
        ],
        correctIndex: 1,
        explanation:
          'El Salto de sección separa la estructura y desactivar "Vincular al anterior" permite que la Sección 2 tenga numeración independiente iniciando en 1 sin afectar la Sección 1.',
      },
      {
        id: 'q4-4',
        question: '¿Cómo cambias la numeración de páginas de números arábigos (1, 2, 3) a números romanos (i, ii, iii)?',
        options: [
          'Escribiendo "i" a mano en cada hoja',
          'En Insertar → Número de página → Formato del número de página → Formato de número',
          'Cambiando el idioma del documento a Latín',
          'En Disposición → Orientación',
        ],
        correctIndex: 1,
        explanation:
          'Desde "Formato del número de página" puedes elegir estilos arábigos, romanos en minúscula o mayúscula, letras y el número inicial.',
      },
      {
        id: 'q4-5',
        question: '¿Cómo sales rápidamente del modo de edición de Encabezado y Pie de página para volver a escribir en el cuerpo del texto?',
        options: [
          'Cerrando Word y volviéndolo a abrir',
          'Presionando la tecla Esc o haciendo doble clic en el cuerpo de la hoja',
          'Presionando Ctrl + Z',
          'Haciendo clic en Archivo',
        ],
        correctIndex: 1,
        explanation:
          'Puedes presionar Esc, hacer doble clic en el centro de la hoja o pulsar el botón rojo "Cerrar encabezado y pie de página".',
      },
    ],
  },
  {
    id: 'quiz-imagenes-tablas',
    title: 'Evaluación 5: Imágenes de Fondo, Marcas de Agua y Tablas',
    subtitle: 'Módulo 5 · Fondos, bordes de página, ajuste de imágenes y tablas',
    passingScore: 70,
    questions: [
      {
        id: 'q5-1',
        question: '¿Cuál es el método más limpio para colocar un logotipo o escudo como imagen de fondo repetida en todas las hojas sin estorbar la lectura?',
        options: [
          'Pegar la imagen en cada hoja encima del texto',
          'Diseño → Marca de agua → Marcas de agua personalizadas → Marca de agua de imagen (con "Decolorar" activado)',
          'Insertar → SmartArt',
          'Vista → Líneas de cuadrícula',
        ],
        correctIndex: 1,
        explanation:
          'La Marca de agua de imagen con "Decolorar" aplica la imagen suavizada detrás del texto en todas las páginas automáticamente.',
      },
      {
        id: 'q5-2',
        question: 'Si insertaste una foto en una portada y quieres moverla libremente detrás de los títulos, ¿qué opción de "Ajustar texto" debes elegir?',
        options: ['En línea con el texto', 'Detrás del texto', 'Arriba y abajo', 'Estrecho'],
        correctIndex: 1,
        explanation:
          'El ajuste "Detrás del texto" libera la imagen del flujo de líneas y la ubica como capa de fondo detrás de tus títulos y párrafos.',
      },
      {
        id: 'q5-3',
        question: '¿En qué pestaña encuentras "Bordes de página" y "Color de página" para diseñar un certificado o diploma?',
        options: ['Inicio', 'Insertar', 'Diseño', 'Referencias'],
        correctIndex: 2,
        explanation:
          'El grupo "Fondo de página" (Marca de agua, Color de página y Bordes de página) pertenece a la pestaña Diseño.',
      },
      {
        id: 'q5-4',
        question: 'Cuando estás escribiendo en la última celda inferior derecha de una tabla en Word, ¿qué ocurre si presionas la tecla Tab?',
        options: [
          'Se borra la tabla',
          'El cursor sale de la tabla hacia el final del documento',
          'Word agrega automáticamente una nueva fila al final de la tabla',
          'Se combinan todas las celdas',
        ],
        correctIndex: 2,
        explanation:
          'Presionar Tab en la última celda es el truco más rápido en Word para agregar filas nuevas a una tabla sin usar el mouse.',
      },
      {
        id: 'q5-5',
        question: '¿Qué opción evita que tengas que repetir manualmente los títulos de columna cuando una tabla ocupa 3 páginas?',
        options: [
          'Combinar celdas',
          'Herramientas de tabla → Disposición → Repetir filas de título',
          'Ajuste cuadrado',
          'Dividir tabla',
        ],
        correctIndex: 1,
        explanation:
          '"Repetir filas de título" replica automáticamente la fila de encabezado al comienzo de cada nueva hoja donde continúe la tabla.',
      },
    ],
  },
  {
    id: 'quiz-atajos',
    title: 'Evaluación 6: Comandos Rápidos y Documentos Profesionales',
    subtitle: 'Módulos 6 y 7 · Atajos en español, revisión y documentos reales',
    passingScore: 70,
    questions: [
      {
        id: 'q6-1',
        question: 'En Microsoft Word en Español, ¿qué combinación de teclas aplica Negrita, Cursiva y Subrayado respectivamente?',
        options: [
          'Ctrl+B, Ctrl+I, Ctrl+U',
          'Ctrl+N, Ctrl+K, Ctrl+S',
          'Ctrl+G, Ctrl+C, Ctrl+S',
          'Ctrl+T, Ctrl+J, Ctrl+D',
        ],
        correctIndex: 1,
        explanation:
          'En Word en español: Ctrl+N = Negrita, Ctrl+K = Cursiva, Ctrl+S = Subrayado. (En Word en inglés son Ctrl+B, Ctrl+I y Ctrl+U).',
      },
      {
        id: 'q6-2',
        question: 'Necesitas reemplazar una palabra mal escrita que aparece 25 veces en un contrato. ¿Qué atajo abre "Buscar y Reemplazar" en Word en Español?',
        options: ['Ctrl + R', 'Ctrl + L', 'Ctrl + E', 'Ctrl + P'],
        correctIndex: 1,
        explanation:
          'Ctrl + L abre el diálogo Buscar y Reemplazar en Word en español (Ctrl + H en inglés). Ctrl + B abre solo Buscar.',
      },
      {
        id: 'q6-3',
        question: '¿Qué atajo inserta un Salto de página limpio para empezar un capítulo nuevo arriba de la siguiente hoja?',
        options: ['Mayús + Enter', 'Ctrl + Enter', 'Alt + Enter', 'Tab + Enter'],
        correctIndex: 1,
        explanation:
          'Ctrl + Enter crea un Salto de página limpio evitando el mal hábito de presionar Enter muchas veces.',
      },
      {
        id: 'q6-4',
        question: '¿Qué combinación selecciona TODO el contenido de un documento en Word en Español?',
        options: ['Ctrl + T', 'Ctrl + E', 'Ctrl + A', 'Ctrl + S'],
        correctIndex: 1,
        explanation:
          'En Word en español, Ctrl + E selecciona todo el documento (Ctrl + A abre un archivo; en Word en inglés Ctrl + A selecciona todo).',
      },
      {
        id: 'q6-5',
        question: '¿Qué herramienta de Word te permite generar 100 cartas o certificados personalizados usando los nombres de una tabla de Excel?',
        options: [
          'Tabla de contenido',
          'Combinar correspondencia (pestaña Correspondencia)',
          'Control de cambios',
          'Letra capital',
        ],
        correctIndex: 1,
        explanation:
          'Combinar correspondencia enlaza una plantilla de Word con una base de datos de Excel para producir documentos personalizados masivos automáticamente.',
      },
    ],
  },
  {
    id: 'quiz-tablas-pro',
    title: 'Evaluación 7: Tablas para Cotizaciones, Inventarios y Fórmulas',
    subtitle: 'Módulo 8 · Combinar celdas, estilos, repetir títulos, ordenar y =SUM(ABOVE)',
    passingScore: 70,
    questions: [
      {
        id: 'q7-1',
        question: 'En una Cotización Comercial en Word, ¿qué fórmula debes insertar en la celda inferior de la columna "Subtotal" para sumar automáticamente todos los valores de arriba?',
        options: ['=TOTAL(UP)', '=SUM(ABOVE)', '=ADD(COLUMN)', '=SUMA(ARRIBA) sin paréntesis'],
        correctIndex: 1,
        explanation:
          'Word utiliza funciones en inglés dentro de Disposición de tabla → Fórmula: =SUM(ABOVE) suma automáticamente todas las cifras numéricas ubicadas encima de esa celda.',
      },
      {
        id: 'q7-2',
        question: 'Después de cambiar la cantidad o el precio de un producto en tu tabla de cotización en Word, ¿qué tecla debes presionar sobre el campo de Total para recalcular el resultado?',
        options: ['F5', 'F7', 'F9', 'F12'],
        correctIndex: 2,
        explanation:
          'A diferencia de Excel, las fórmulas de Word no se recalculan solas al editar una celda; debes seleccionar la fórmula (o Ctrl+E) y presionar F9 para actualizar el cálculo.',
      },
      {
        id: 'q7-3',
        question: 'Tu planilla de inventario tiene 8 columnas (Código, Producto, Categoría, Proveedor, Stock, Costo, IVA, Total) y abarca 4 páginas. ¿Qué dos configuraciones la hacen impecable?',
        options: [
          'Orientación Vertical y dividir el texto en 3 columnas periodísticas',
          'Orientación Horizontal y activar "Repetir filas de título" en la fila de encabezados',
          'Insertar 4 tablas independientes una en cada hoja',
          'Usar letra de 6 puntos para que todo quepa en vertical',
        ],
        correctIndex: 1,
        explanation:
          'La orientación Horizontal da el ancho necesario para múltiples columnas y "Repetir filas de título" replica automáticamente los encabezados en cada nueva página del inventario.',
      },
      {
        id: 'q7-4',
        question: '¿Cómo se deben alinear las columnas de Cantidad, Valor Unitario y Total en una tabla de Cotización o Inventario según buenas prácticas contables?',
        options: [
          'Alineadas a la derecha para que unidades, miles y millones coincidan verticalmente',
          'Justificadas',
          'Alineadas a la izquierda igual que las descripciones',
          'En letra cursiva sin bordes',
        ],
        correctIndex: 0,
        explanation:
          'Alinear las cifras numéricas y monedas a la derecha permite comparar montos instantáneamente y da un aspecto contable profesional.',
      },
      {
        id: 'q7-5',
        question: 'Quieres unir las primeras 4 celdas de la última fila de tu cotización en una sola celda ancha para escribir "TOTAL GENERAL". ¿Qué comando de Herramientas de tabla utilizas?',
        options: [
          'Dividir tabla',
          'Combinar celdas (en la pestaña Disposición de tabla)',
          'Insertar a la izquierda',
          'Convertir texto en tabla',
        ],
        correctIndex: 1,
        explanation:
          'Seleccionando varias celdas contiguas y pulsando Disposición (de tabla) → Combinar celdas, las fusionas limpiamente en una única celda.',
      },
      {
        id: 'q7-6',
        question: '¿Qué opción de "Diseño de tabla" alterna un sombreado suave fila por medio para facilitar la lectura horizontal en un inventario extenso?',
        options: ['Fila de totales', 'Filas con bandas', 'Primera columna', 'Borde diagonal'],
        correctIndex: 1,
        explanation:
          '"Filas con bandas" aplica un sombreado alterno sutil (tipo cebra) que evita que el lector se pierda de renglón al revisar inventarios largos.',
      },
    ],
  },
  {
    id: 'quiz-numeracion-vinetas',
    title: 'Evaluación 8: Numeración, Viñetas y Listas Multinivel',
    subtitle: 'Módulo 2 · Viñetas personalizadas, numeración secuencial, niveles 1.1 y reinicio',
    passingScore: 70,
    questions: [
      {
        id: 'q8-1',
        question: '¿Cuál es el comando rápido en Microsoft Word para aplicar inmediatamente Viñetas a una lista de elementos seleccionados?',
        options: ['Ctrl + V', 'Ctrl + Mayús + L', 'Ctrl + N', 'Alt + F7'],
        correctIndex: 1,
        explanation:
          'Ctrl + Mayús + L aplica al instante una lista con viñetas a las líneas seleccionadas en Word.',
      },
      {
        id: 'q8-2',
        question: 'Estás redactando un manual con Lista Multinivel (1., 1.1, 1.2). Al presionar Enter después del punto "1.", ¿qué tecla convierte la nueva línea en subnivel "1.1"?',
        options: ['La tecla Barra espaciadora', 'La tecla Tab', 'La tecla Esc', 'La tecla Ctrl + Enter'],
        correctIndex: 1,
        explanation:
          'Presionar Tab baja el elemento un nivel jerárquico (de 1. a 1.1), y presionar Mayús + Tab lo sube nuevamente al nivel principal (2.).',
      },
      {
        id: 'q8-3',
        question: 'Creaste una segunda lista numerada más abajo en tu documento, pero Word la inició en "5." en lugar de "1.". ¿Cuál es la solución profesional correcta?',
        options: [
          'Borrar el número y escribir "1." manualmente con el teclado',
          'Hacer clic derecho sobre el número "5." y elegir "Reiniciar en 1"',
          'Cerrar el archivo y crear uno nuevo',
          'Usar viñetas en vez de numeración',
        ],
        correctIndex: 1,
        explanation:
          'Hacer clic derecho sobre el número → "Reiniciar en 1" reinicia el conteo conservando toda la automatización y sangría exacta de la lista.',
      },
      {
        id: 'q8-4',
        question: '¿Dónde configuras un símbolo especial (como ✓, ▸ o un logotipo pequeño) como viñeta personalizada en Word?',
        options: [
          'En Diseño → Bordes de página',
          'En Inicio → flecha junto a Viñetas → "Definir nueva viñeta" → Símbolo o Imagen',
          'En Referencias → Insertar cita',
          'En Vista → Regla',
        ],
        correctIndex: 1,
        explanation:
          'Desde Inicio → Viñetas ▼ → "Definir nueva viñeta" puedes elegir cualquier símbolo (Wingdings, Segoe UI) o imagen para personalizar tus listas.',
      },
      {
        id: 'q8-5',
        question: 'Si deseas escribir un párrafo explicativo dentro del punto "2." SIN que aparezca el número "3." en la línea siguiente, ¿qué combinación usas?',
        options: ['Mayús + Enter (salto de línea suave)', 'Ctrl + Enter', 'Alt + Tab', 'Presionar Enter tres veces'],
        correctIndex: 0,
        explanation:
          'Mayús + Enter inserta un salto de línea dentro del mismo elemento numerado sin generar un número nuevo.',
      },
      {
        id: 'q8-6',
        question: '¿Cuándo conviene usar Numeración (1, 2, 3) en lugar de Viñetas (•)?',
        options: [
          'Cuando el orden o la secuencia de pasos, cláusulas o jerarquías es obligatorio',
          'Solo cuando el documento está en orientación horizontal',
          'Nunca, las viñetas siempre reemplazan la numeración',
          'Únicamente dentro de tablas de inventario',
        ],
        correctIndex: 0,
        explanation:
          'La numeración comunica orden secuencial o jerarquía (pasos de un tutorial, cláusulas de un contrato, agenda), mientras que las viñetas sirven para listas sin orden estricto.',
      },
    ],
  },
  {
    id: 'quiz-imagenes-texto',
    title: 'Evaluación 9: Imágenes de Fondo y Texto Encima de Imágenes',
    subtitle: 'Módulo 9 · Ajuste "Detrás del texto", transparencia, cuadros de texto y agrupación',
    passingScore: 70,
    questions: [
      {
        id: 'q9-1',
        question: 'Insertaste una fotografía para usarla como fondo de portada, pero al escribir el texto se empuja hacia abajo. ¿Qué opción de "Ajustar texto" resuelve esto de inmediato?',
        options: ['En línea con el texto', 'Detrás del texto', 'Arriba y abajo', 'Cuadrado'],
        correctIndex: 1,
        explanation:
          'Cambiar el ajuste a "Detrás del texto" libera la imagen a la capa de fondo y permite que títulos, párrafos y cuadros se ubiquen directamente encima de ella.',
      },
      {
        id: 'q9-2',
        question: '¿Cuál es el paso clave para que un Cuadro de Texto colocado encima de una fotografía se vea integrado profesionalmente y NO como un recuadro blanco con borde negro?',
        options: [
          'Poner la hoja en Tamaño Oficio',
          'En Formato de forma elegir "Relleno de forma → Sin relleno" (o relleno translúcido) y "Contorno de forma → Sin contorno"',
          'Convertirlo en tabla',
          'Aplicarle interlineado doble',
        ],
        correctIndex: 1,
        explanation:
          'Quitar el contorno y usar "Sin relleno" (o un velo semitransparente de contraste) integra limpiamente el texto sobre la fotografía.',
      },
      {
        id: 'q9-3',
        question: 'Para que un texto negro escrito encima de una fotografía de fondo se lea con total claridad, ¿qué debes aplicar a la imagen de fondo?',
        options: [
          'Aumentar el zoom al 300%',
          'Aplicar Transparencia (Formato de imagen → Transparencia) o Color → Decolorar',
          'Cambiar la fuente del texto a gris muy claro',
          'Activar 3 columnas periodísticas',
        ],
        correctIndex: 1,
        explanation:
          'Aumentar la transparencia o aplicar "Decolorar" suaviza los colores de la imagen de fondo asegurando alto contraste y legibilidad para el texto encima.',
      },
      {
        id: 'q9-4',
        question: 'Colocaste un Cuadro de Texto encima de una foto y ahora quieres mover ambos por la página sin que el texto se desacomode de la imagen. ¿Qué herramienta usas?',
        options: [
          'Seleccionar ambos con Ctrl + Clic y usar Formato de forma → Agrupar',
          'Presionar Ctrl + J',
          'Activar Control de cambios',
          'Insertar un Salto de sección',
        ],
        correctIndex: 0,
        explanation:
          'La función "Agrupar" une la imagen y el cuadro de texto en un solo bloque movible para mantener su alineación exacta.',
      },
      {
        id: 'q9-5',
        question: 'Si deseas que una imagen de fondo (como un diseño membretado completo) se repita automáticamente en TODAS las páginas del documento, ¿cuál es el truco profesional?',
        options: [
          'Pegarla manualmente en cada una de las 20 páginas',
          'Insertarla como Marca de agua de imagen o pegarla dentro del Encabezado con ajuste "Detrás del texto"',
          'Activar "Primera página diferente"',
          'Cambiar la vista a Modo de lectura',
        ],
        correctIndex: 1,
        explanation:
          'Tanto Diseño → Marca de agua de imagen como insertar la foto "Detrás del texto" dentro del Encabezado replican el fondo automáticamente en todas las hojas.',
      },
      {
        id: 'q9-6',
        question: 'Tienes una fotografía que quedó tapando un logotipo y un cuadro de texto. ¿Qué comando la envía a la capa más baja?',
        options: [
          'Formato de imagen → Organizar → Enviar al fondo',
          'Inicio → Copiar formato',
          'Disposición → Márgenes',
          'Revisar → Editor',
        ],
        correctIndex: 0,
        explanation:
          '"Enviar al fondo" en el grupo Organizar manda la imagen detrás de todos los demás objetos, cuadros de texto y formas.',
      },
    ],
  },
  {
    id: 'quiz-examen-final',
    title: 'Examen Final de Certificación Integral en Microsoft Word',
    subtitle: 'Evaluación completa · Todos los 10 módulos (incluye Tablas, Numeración/Viñetas e Imágenes con Texto Encima) · 18 preguntas prácticas',
    isFinalExam: true,
    passingScore: 75,
    questions: [
      {
        id: 'qf-1',
        question: 'Para iniciar un informe profesional que luego imprimirás en hojas largas de contrato (21,59 × 35,56 cm), ¿qué ruta exacta sigues primero?',
        options: [
          'Diseño → Tamaño → Oficio',
          'Disposición → Tamaño → Oficio (Legal)',
          'Insertar → Páginas → Oficio',
          'Vista → Zoom → Oficio',
        ],
        correctIndex: 1,
        explanation:
          'El tamaño de papel siempre se configura en Disposición (o Formato) → Configurar página → Tamaño → Oficio.',
      },
      {
        id: 'qf-2',
        question: 'En Word en Español, ¿qué hacen los atajos Ctrl + T, Ctrl + J y Ctrl + 5 sobre un documento?',
        options: [
          'Tabla nueva, Justificar y 5 columnas',
          'Centrar, Justificar e Interlineado de 1,5 líneas',
          'Tamaño de letra, Saltar página y Guardar',
          'Tachar, Copiar y Pegar',
        ],
        correctIndex: 1,
        explanation:
          'Ctrl + T centra el párrafo, Ctrl + J lo justifica y Ctrl + 5 aplica interlineado de 1,5 líneas.',
      },
      {
        id: 'qf-3',
        question: 'Estás maquetando un boletín escolar. Quieres 2 columnas con línea vertical divisoria y una gran letra inicial de 3 líneas. ¿Qué dos pestañas usas?',
        options: [
          'Disposición (Columnas → Más columnas) e Insertar (Letra capital)',
          'Inicio (Viñetas) y Revisar (Editor)',
          'Diseño (Temas) y Vista (Regla)',
          'Archivo (Exportar) y Referencias (Citas)',
        ],
        correctIndex: 0,
        explanation:
          'Las columnas y la línea divisoria están en Disposición → Columnas → Más columnas; la Letra capital se inserta desde Insertar → Texto → Letra capital.',
      },
      {
        id: 'qf-4',
        question: '¿Cuál es el bloque indispensable que identifica a un Memorando Interno respecto a una Carta Formal?',
        options: [
          'Uso obligatorio de 3 columnas periodísticas',
          'Encabezado estructurado con PARA:, DE:, FECHA: y ASUNTO: para comunicación interna',
          'Debe llevar siempre orientación horizontal',
          'No puede incluir tablas ni listas',
        ],
        correctIndex: 1,
        explanation:
          'El Memorando es un comunicado interno ágil caracterizado por su bloque de cabecera PARA / DE / FECHA / ASUNTO.',
      },
      {
        id: 'qf-5',
        question: 'Quieres colocar el escudo de tu empresa como imagen de fondo transparente en un Certificado en hoja Horizontal con borde doble. ¿Qué ruta usas para el fondo y borde?',
        options: [
          'Insertar → Encabezado y luego Vista → Cuadrícula',
          'Diseño → Marca de agua (Imagen decolorada) y Diseño → Bordes de página',
          'Disposición → Márgenes y Revisar → Comentarios',
          'Referencias → Notas al pie',
        ],
        correctIndex: 1,
        explanation:
          'En la pestaña Diseño se encuentran Marca de agua (para imagen de fondo decolorada), Color de página y Bordes de página.',
      },
      {
        id: 'qf-6',
        question: 'Necesitas quitar el fondo gris, color raro y letra gigante de un texto que copiaste desde una página web. ¿Qué atajo limpia el formato de fuente al instante?',
        options: ['Ctrl + Z', 'Ctrl + Espacio', 'Ctrl + R', 'F12'],
        correctIndex: 1,
        explanation:
          'Ctrl + Espacio (o el botón "Borrar todo el formato" en Inicio → Fuente) restaura el texto al estilo limpio del documento.',
      },
      {
        id: 'qf-7',
        question: '¿Cuál es la manera profesional de crear la Tabla de Contenido (índice) de un informe de 30 páginas?',
        options: [
          'Escribir cada título y llenar con puntos manualmente hasta el número de página',
          'Aplicar Estilos Título 1 y Título 2 a los encabezados y luego usar Referencias → Tabla de contenido',
          'Crear una tabla de 2 columnas y escribir los números a mano',
          'Usar viñetas numeradas en la portada',
        ],
        correctIndex: 1,
        explanation:
          'Los estilos de título permiten que Word genere y actualice automáticamente la tabla de contenido con números de página exactos.',
      },
      {
        id: 'qf-8',
        question: 'En una tesis debes numerar las páginas preliminares en romanos (i, ii) y el Capítulo 1 desde el arábigo "1". ¿Qué elemento separa ambas configuraciones?',
        options: [
          'Un Salto de página simple (Ctrl + Enter)',
          'Un Salto de sección (Página siguiente) desactivando "Vincular al anterior"',
          'Presionar Enter hasta llegar a la siguiente hoja',
          'Un Salto de columna',
        ],
        correctIndex: 1,
        explanation:
          'Solo un Salto de sección + desactivar "Vincular al anterior" permite cambiar formato y reinicio de numeración entre secciones.',
      },
      {
        id: 'qf-9',
        question: '¿Qué tecla abre directamente el corrector de Ortografía y Gramática antes de entregar tu Hoja de Vida?',
        options: ['F1', 'F5', 'F7', 'F11'],
        correctIndex: 2,
        explanation:
          'F7 ejecuta la revisión ortográfica y gramatical (Editor) en Microsoft Word.',
      },
      {
        id: 'qf-10',
        question: 'En una Hoja de Vida (CV) moderna, ¿qué recomendación mejora inmediatamente la lectura y presentación?',
        options: [
          'Usar márgenes estrechos/moderados, viñetas para logros cuantificables y exportar a PDF',
          'Escribir toda la experiencia en un solo bloque de 25 líneas sin viñetas',
          'Usar 5 tipografías distintas y bordes artísticos de colores',
          'Enviarla siempre en archivo editable sin revisar ortografía',
        ],
        correctIndex: 0,
        explanation:
          'Un CV limpio con márgenes bien aprovechados, jerarquía tipográfica, viñetas claras y exportado a PDF garantiza una excelente primera impresión.',
      },
      {
        id: 'qf-11',
        question: '¿Cómo conviertes "120 m2" en "120 m²" usando un comando rápido en Word?',
        options: [
          'Seleccionando el "2" y presionando Ctrl + + (Superíndice)',
          'Seleccionando el "2" y presionando Ctrl + = (Subíndice)',
          'Presionando Mayús + F3',
          'Usando Ctrl + Mayús + L',
        ],
        correctIndex: 0,
        explanation:
          'Ctrl + + aplica Superíndice (m², 1ª), mientras que Ctrl + = aplica Subíndice (H₂O).',
      },
      {
        id: 'qf-12',
        question: 'Un compañero te envía un contrato en Word para que sugieras correcciones sin borrar definitivamente su texto original. ¿Qué herramienta activas?',
        options: [
          'Archivo → Proteger con contraseña',
          'Revisar → Control de cambios',
          'Disposición → Guiones automáticos',
          'Insertar → Cuadro de texto',
        ],
        correctIndex: 1,
        explanation:
          'Revisar → Control de cambios (Ctrl + Mayús + E) registra cada inserción y eliminación para que el autor pueda Aceptar o Rechazar cambios.',
      },
      {
        id: 'qf-13',
        question: 'Estás elaborando una Cotización Comercial en una tabla de Word. ¿Qué fórmula suma automáticamente los subtotales de arriba y qué tecla la recalcula si cambias un precio?',
        options: [
          '=SUM(LEFT) y actualizar con F5',
          '=SUM(ABOVE) y actualizar seleccionando el resultado y presionando F9',
          '=COUNT(ABOVE) y actualizar con Ctrl + G',
          '=AVERAGE(ABOVE) y actualizar con F7',
        ],
        correctIndex: 1,
        explanation:
          'En tablas de Word, =SUM(ABOVE) suma todos los valores de la columna superior y la tecla F9 actualiza el cálculo cuando cambias algún dato.',
      },
      {
        id: 'qf-14',
        question: 'Al diseñar un Inventario de Bodega que ocupa 3 páginas en una tabla de Word, ¿cómo aseguras que los encabezados (Código, Producto, Stock, Costo) aparezcan automáticamente arriba de cada hoja?',
        options: [
          'Copiando y pegando el encabezado manualmente en cada página',
          'Activando Herramientas de tabla → Disposición → "Repetir filas de título"',
          'Activando "Primera página diferente"',
          'Aplicando Salto de columna',
        ],
        correctIndex: 1,
        explanation:
          '"Repetir filas de título" replica automáticamente la fila de encabezado en todas las hojas por donde continúe la tabla.',
      },
      {
        id: 'qf-15',
        question: 'Necesitas ordenar una tabla de inventario en Word alfabéticamente por "Producto" (de la A a la Z) sin que la fila de títulos se mezcle con los productos. ¿Qué opción marcas en Disposición → Ordenar?',
        options: [
          'Marcar "Con fila de encabezado" y ordenar por la columna Producto (Ascendente)',
          'Marcar "Sin fila de encabezado" y ordenar Descendente',
          'Combinar toda la tabla primero',
          'Convertir la tabla a texto y ordenarla a mano',
        ],
        correctIndex: 0,
        explanation:
          'Al activar "Con fila de encabezado" en el cuadro Ordenar, Word protege la primera fila de títulos y ordena únicamente los registros de productos.',
      },
      {
        id: 'qf-16',
        question: 'En un manual organizado con Lista Multinivel (1., 1.1, 1.2), ¿qué teclas te permiten bajar a un subnivel y regresar al nivel superior, y cómo reinicias una nueva lista en "1."?',
        options: [
          'Tab para bajar, Mayús + Tab para subir, y clic derecho sobre el número → "Reiniciar en 1"',
          'Espacio para bajar, Borrar para subir, y escribir "1." a mano',
          'Ctrl + Enter para bajar y F7 para reiniciar',
          'Alt + 1 para bajar y Ctrl + Z para reiniciar',
        ],
        correctIndex: 0,
        explanation:
          'Tab / Mayús + Tab controlan los niveles jerárquicos de las listas multinivel, y clic derecho → "Reiniciar en 1" reinicia limpiamente la secuencia automática.',
      },
      {
        id: 'qf-17',
        question: 'Para diseñar una portada profesional con una fotografía de fondo y un titular colocado encima sin cuadros blancos antiestéticos, ¿qué combinación es la correcta?',
        options: [
          'Foto "En línea con el texto" y título debajo con enter',
          'Foto con Ajuste "Detrás del texto" (con transparencia o decolorado) + Cuadro de texto con "Sin relleno" (o velo sutil) y "Sin contorno"',
          'Pegar la foto dentro de una tabla de 1 celda',
          'Usar Diseño → Guiones automáticos',
        ],
        correctIndex: 1,
        explanation:
          'Ubicar la imagen "Detrás del texto" suavizada y superponer un Cuadro de texto sin contorno (agrupándolos luego) logra un acabado gráfico limpio y legible.',
      },
      {
        id: 'qf-18',
        question: 'En el Proyecto Final Integrador de un Dosier Empresarial en Word, debes proteger la portada sin número de página, incluir una cotización con total automático y exportar el archivo listo para gerencia. ¿Qué secuencia asegura cero errores?',
        options: [
          'Activar "Primera página diferente", usar =SUM(ABOVE) actualizado con F9, revisar ortografía (F7) y Exportar a PDF',
          'Tapar el número de portada con un cuadro blanco, sumar con calculadora y enviar en .txt',
          'Usar solo espacios en blanco para alinear la cotización y guardar sin vista previa',
          'Eliminar el encabezado de todo el documento y quitar los bordes de la tabla',
        ],
        correctIndex: 0,
        explanation:
          'Esa secuencia integra las mejores prácticas de Word: portada limpia, cálculos precisos actualizados con F9, revisión ortográfica con F7 y publicación inalterable en PDF.',
      },
    ],
  },
];
