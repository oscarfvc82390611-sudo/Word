import { CourseModule } from '../types';

export const COURSE_MODULES: CourseModule[] = [
  {
    id: 'mod-1',
    number: '01',
    title: 'Primeros Pasos, Ingreso y Partes de Word',
    level: 'Básico',
    description:
      'Aprende todas las formas de abrir Microsoft Word, entender su pantalla de presentación inicial, reconocer cada parte de la ventana y guardar correctamente tus archivos.',
    quizId: 'quiz-interfaz',
    lessons: [
      {
        id: 'les-1-1',
        moduleId: 'mod-1',
        number: '1.1',
        title: 'Cómo entrar a Microsoft Word paso a paso',
        duration: '6 min',
        summary:
          'Conoce los cuatro métodos oficiales para iniciar Word desde Windows o desde archivos existentes.',
        objective: 'Abrir Microsoft Word con rapidez utilizando el menú Inicio, búsqueda, comando Ejecutar o acceso directo.',
        steps: [
          {
            title: 'Método 1: Desde la barra de búsqueda de Windows',
            instruction:
              'Presiona la tecla Windows en tu teclado (o haz clic en el botón Inicio en la esquina inferior izquierda), escribe "Word" y presiona Enter cuando aparezca la aplicación Microsoft Word.',
            shortcut: 'Win + escribir "Word" + Enter',
            tip: 'Es el método más rápido si no tienes el ícono en el escritorio.',
          },
          {
            title: 'Método 2: Desde el menú de aplicaciones',
            instruction:
              'Abre el Menú Inicio, haz clic en "Todas las aplicaciones", desplázate hasta la letra W (o la carpeta Microsoft Office) y selecciona Word.',
          },
          {
            title: 'Método 3: Comando profesional Ejecutar (winword)',
            instruction:
              'Presiona las teclas Windows + R al mismo tiempo para abrir el cuadro Ejecutar. Escribe exactamente winword y presiona Enter.',
            shortcut: 'Win + R → winword',
            tip: 'Muy valorado en oficinas y pruebas técnicas porque funciona en todas las versiones de Windows.',
          },
          {
            title: 'Método 4: Anclar a la barra de tareas o escritorio',
            instruction:
              'Haz clic derecho sobre el ícono de Word en los resultados de búsqueda y elige "Anclar a la barra de tareas" para abrirlo siempre con un solo clic.',
          },
        ],
        commonMistake:
          'Confundir WordPad (editor básico de Windows) con Microsoft Word. Verifica siempre el ícono azul con la letra "W".',
        proTip:
          'También puedes abrir Word directamente haciendo doble clic sobre cualquier documento con extensión .docx guardado en tu computadora.',
      },
      {
        id: 'les-1-2',
        moduleId: 'mod-1',
        number: '1.2',
        title: 'La pantalla de presentación e inicio de Word',
        duration: '7 min',
        summary:
          'Explora la vista inicial de Word: Documento en blanco, galería de plantillas y lista de archivos recientes.',
        objective: 'Elegir adecuadamente entre iniciar un documento en blanco o aprovechar una plantilla profesional.',
        steps: [
          {
            title: 'Identifica el panel izquierdo azul',
            instruction:
              'Al abrir Word verás una franja vertical azul a la izquierda con tres accesos principales: Inicio, Nuevo y Abrir (y abajo: Cuenta, Comentarios y Opciones).',
          },
          {
            title: 'Crear un Documento en blanco',
            instruction:
              'Haz clic en el recuadro "Documento en blanco" para iniciar una hoja limpia lista para escribir. Es el punto de partida estándar para cartas, informes y memorandos.',
            shortcut: 'Ctrl + U (Nuevo documento)',
          },
          {
            title: 'Explorar plantillas integradas',
            instruction:
              'Haz clic en "Más plantillas" para buscar diseños prediseñados de Hojas de Vida, folletos, calendarios, facturas y boletines.',
            wordPath: 'Archivo → Nuevo → Buscar plantillas en línea',
          },
          {
            title: 'Anclar documentos frecuentes',
            instruction:
              'En la sección "Recientes", pasa el mouse sobre un documento importante y haz clic en el ícono de chincheta (Anclar) para que permanezca siempre arriba.',
          },
        ],
        commonMistake:
          'Cerrar todo el programa Word cuando solo querías cerrar un documento. Para cerrar solo el documento usa Archivo → Cerrar (Ctrl + R).',
        proTip:
          'Si usas una plantilla de Hoja de Vida o Carta, recuerda reemplazar todos los textos de muestra antes de guardar.',
      },
      {
        id: 'les-1-3',
        moduleId: 'mod-1',
        number: '1.3',
        title: 'Anatomía completa de la ventana de Word y Guardar',
        duration: '10 min',
        summary:
          'Domina las 12 partes esenciales de la pantalla de trabajo y cómo guardar en .docx y exportar a PDF.',
        objective: 'Ubicar sin dudar la cinta de opciones, reglas, barra de estado, vistas y guardado seguro.',
        steps: [
          {
            title: 'Barra superior: Título y Acceso Rápido',
            instruction:
              'Arriba verás el nombre del archivo (ej. Documento1), la Barra de Herramientas de Acceso Rápido (Guardar, Deshacer, Rehacer) y los botones Minimizar, Maximizar y Cerrar.',
          },
          {
            title: 'Cinta de Opciones (Ribbon) y Grupos',
            instruction:
              'Debajo de la barra de título están las pestañas (Archivo, Inicio, Insertar, Diseño, Disposición...). Cada pestaña organiza sus herramientas en grupos con nombres abajo (Portapapeles, Fuente, Párrafo).',
          },
          {
            title: 'Activar la Regla para precisión profesional',
            instruction:
              'La regla horizontal y vertical permite medir márgenes, sangrías y tabulaciones exactas en centímetros. Si no la ves, actívala desde la pestaña Vista.',
            wordPath: 'Vista → Mostrar → Casilla "Regla"',
          },
          {
            title: 'Guardar el documento y exportar a PDF',
            instruction:
              'Presiona Ctrl + G (o Archivo → Guardar como / F12), elige la carpeta, asigna un nombre claro sin caracteres especiales y guarda como .docx. Para enviar hojas de vida o cartas sin que se desconfiguren, usa Archivo → Exportar → Crear documento PDF.',
            wordPath: 'Archivo → Guardar como (F12) / Exportar → PDF',
            shortcut: 'Ctrl + G / F12',
          },
        ],
        commonMistake:
          'Trabajar durante horas sin guardar. Guarda apenas crees el documento y presiona Ctrl + G cada pocos minutos o activa Autoguardado.',
        proTip:
          'Observa siempre la Barra de Estado inferior: te indica en tiempo real el número de páginas, cuántas palabras llevas escritas, el idioma de corrección y el control de Zoom.',
        relatedQuizId: 'quiz-interfaz',
      },
    ],
  },
  {
    id: 'mod-2',
    number: '02',
    title: 'Formato Profesional, Párrafos y Viñetas',
    level: 'Básico',
    description:
      'Aprende a estructurar textos claros y elegantes: tipografía, alineaciones, interlineado, sangrías, viñetas personalizadas, numeración y listas multinivel.',
    quizId: 'quiz-formato',
    lessons: [
      {
        id: 'les-2-1',
        moduleId: 'mod-2',
        number: '2.1',
        title: 'Dominio de Fuente, Mayúsculas y Copiar Formato',
        duration: '8 min',
        summary:
          'Aplica estilos de letra profesionales, cambia entre mayúsculas y minúsculas en un segundo y clona formatos.',
        objective: 'Dar jerarquía tipográfica uniforme a cualquier documento sin formato manual desordenado.',
        steps: [
          {
            title: 'Seleccionar antes de formatear',
            instruction:
              'Antes de aplicar negrita, tamaño o color, selecciona el texto arrastrando el cursor, haciendo doble clic sobre una palabra o triple clic sobre todo un párrafo.',
            shortcut: 'Ctrl + E (Seleccionar todo)',
          },
          {
            title: 'Aplicar fuente, tamaño y énfasis',
            instruction:
              'En Inicio → Fuente elige tipografías legibles para documentos formales (Calibri 11, Arial 11 o Times New Roman 12). Usa Negrita (Ctrl+N) solo para títulos o conceptos clave.',
            wordPath: 'Inicio → Grupo Fuente',
            shortcut: 'Ctrl + N / Ctrl + K / Ctrl + S',
          },
          {
            title: 'Cambiar Mayúsculas y Minúsculas sin volver a escribir',
            instruction:
              'Si escribiste un párrafo en mayúsculas por error, selecciónalo y presiona Mayús + F3 repetidamente para alternar entre Tipo oración, MAYÚSCULAS y minúsculas.',
            wordPath: 'Inicio → Fuente → Cambiar mayúsculas y minúsculas (Aa)',
            shortcut: 'Mayús + F3',
          },
          {
            title: 'Usar la brocha Copiar formato y Borrar formato',
            instruction:
              'Haz clic en un texto bien formateado, pulsa Copiar formato (doble clic si quieres aplicarlo a varios títulos) y pásalo sobre otro texto. Si copiaste texto de internet con fondo gris, usa Borrar todo el formato.',
            wordPath: 'Inicio → Portapapeles → Copiar formato',
            shortcut: 'Ctrl + Espacio (Borrar formato)',
          },
        ],
        commonMistake:
          'Usar 4 o 5 tipos de letra diferentes o subrayar títulos largos (el subrayado hoy sugiere hipervínculo). Limítate a 1 o 2 fuentes limpias.',
        proTip:
          'Para documentos largos usa el grupo "Estilos" (Título 1, Título 2, Normal) en lugar de cambiar el tamaño a mano; así Word podrá generar la Tabla de Contenido automáticamente.',
        relatedExerciseId: 'ex-carta-formal',
      },
      {
        id: 'les-2-2',
        moduleId: 'mod-2',
        number: '2.2',
        title: 'Alineación, Interlineado y Sangrías',
        duration: '8 min',
        summary:
          'Controla la lectura del párrafo con alineación justificada, interlineado 1.15 o 1.5, espaciado y sangría francesa.',
        objective: 'Lograr párrafos respirables, alineados con rigor editorial y sin usar múltiples "Enter" vacíos.',
        steps: [
          {
            title: 'Elegir la alineación adecuada',
            instruction:
              'Usa Izquierda (Ctrl+Q) para listados, Centrar (Ctrl+T) para títulos y portadas, Derecha (Ctrl+D) para fechas en cartas, y Justificar (Ctrl+J) para cuerpos de cartas e informes formales.',
            wordPath: 'Inicio → Grupo Párrafo → Alineación',
            shortcut: 'Ctrl + Q / T / D / J',
          },
          {
            title: 'Configurar el interlineado',
            instruction:
              'Selecciona tus párrafos, abre el botón "Espaciado entre líneas y párrafos" y elige 1,15 (estándar corporativo), 1,5 (cartas e informes académicos) o 2,0 (Normas APA).',
            wordPath: 'Inicio → Párrafo → Interlineado',
            shortcut: 'Ctrl + 1 / Ctrl + 5 / Ctrl + 2',
          },
          {
            title: 'Espaciado entre párrafos (sin abusar de Enter)',
            instruction:
              'En Disposición → Párrafo → Espaciado, define 6 pt o 8 pt en "Después". Así cada vez que presiones Enter habrá una separación elegante y exacta.',
            wordPath: 'Disposición → Párrafo → Espaciado Después',
          },
          {
            title: 'Sangría de primera línea y Sangría francesa',
            instruction:
              'Haz clic en la flecha de la esquina del grupo Párrafo → Sangría especial. Usa "Primera línea" (1,27 cm) para textos APA y "Francesa" para referencias bibliográficas.',
            wordPath: 'Inicio → Párrafo (flecha inferior) → Sangría Especial',
          },
        ],
        commonMistake:
          'Presionar la barra espaciadora 20 veces para centrar un título o crear sangrías. Eso desordena el texto al cambiar de impresora o tamaño de letra.',
        proTip:
          'Activa el botón "Mostrar todo" (¶) en Inicio → Párrafo para ver espacios ocultos, saltos de página y tabulaciones como un diseñador editorial profesional.',
      },
      {
        id: 'les-2-3',
        moduleId: 'mod-2',
        number: '2.3',
        title: 'Cómo crear Viñetas, Numeración y Listas Multinivel',
        duration: '9 min',
        summary:
          'Organiza ideas, requisitos y pasos con viñetas estándar, símbolos personalizados, listas numeradas y subniveles.',
        objective: 'Crear listas jerárquicas limpias y cambiar niveles de sangría al instante usando Tab y Mayús+Tab.',
        steps: [
          {
            title: 'Insertar viñetas rápidas',
            instruction:
              'Selecciona los elementos de tu lista (o ubica el cursor en una línea nueva) y haz clic en Inicio → Párrafo → Viñetas. Cada vez que presiones Enter aparecerá una nueva viñeta.',
            wordPath: 'Inicio → Párrafo → Viñetas',
            shortcut: 'Ctrl + Mayús + L',
          },
          {
            title: 'Personalizar el símbolo de la viñeta',
            instruction:
              'Despliega la flecha junto al ícono de Viñetas → "Definir nueva viñeta" → "Símbolo" (fuentes Wingdings o Segoe UI Symbol) o "Imagen" para usar un ícono corporativo (✓, ▸, ■).',
            wordPath: 'Inicio → Viñetas ▼ → Definir nueva viñeta',
          },
          {
            title: 'Crear listas numeradas secuenciales',
            instruction:
              'Cuando el orden importa (pasos, cláusulas de un contrato, agenda), usa el botón Numeración (1., 2., 3. o a), b), c) o I., II., III.). Puedes reiniciar la cuenta haciendo clic derecho → "Reiniciar en 1".',
            wordPath: 'Inicio → Párrafo → Numeración',
          },
          {
            title: 'Listas multinivel con Tab y Mayús + Tab',
            instruction:
              'Elige "Lista multinivel" (ej. 1. / 1.1 / 1.1.1). Al presionar Enter y luego la tecla Tab bajas a un subnivel (1.1); presiona Mayús + Tab para regresar al nivel superior (2.). Para salir de la lista presiona Enter dos veces.',
            shortcut: 'Tab (subnivel) / Mayús + Tab (nivel superior)',
          },
        ],
        commonMistake:
          'Escribir guiones o números manualmente ("1. ", "2. ") sin usar listas automáticas: si borras el punto 2, tendrás que renumerar todo el documento a mano.',
        proTip:
          'Si escribes un asterisco (*) seguido de un espacio y texto, Word convierte esa línea automáticamente en una lista con viñetas.',
        relatedExerciseId: 'ex-vinetas-listas',
        relatedQuizId: 'quiz-numeracion-vinetas',
      },
      {
        id: 'les-2-4',
        moduleId: 'mod-2',
        number: '2.4',
        title: 'Numeración Avanzada, Listas Multinivel (1 / 1.1 / 1.2) y Reinicio',
        duration: '9 min',
        summary:
          'Domina el control completo de numeración profesional para contratos, reglamentos, temarios y manuales con subniveles jerárquicos automáticos.',
        objective: 'Configurar listas multinivel limpias, reiniciar la cuenta en 1 o establecer un valor inicial personalizado.',
        steps: [
          {
            title: 'Elegir una Lista Multinivel profesional (1 / 1.1 / 1.1.1)',
            instruction:
              'Ve a Inicio → Párrafo → "Lista multinivel" y selecciona el esquema jerárquico 1 / 1.1 / 1.1.1. Es ideal para contratos, manuales de procedimientos y capítulos técnicos.',
            wordPath: 'Inicio → Párrafo → Lista multinivel',
          },
          {
            title: 'Subir y bajar niveles con Tab y Mayús + Tab',
            instruction:
              'Después de escribir el punto "1. Objetivos" y presionar Enter, pulsa la tecla Tab para que el renglón se convierta automáticamente en "1.1". Cuando termines los subpuntos, presiona Mayús + Tab para regresar a "2.".',
            shortcut: 'Tab (bajar nivel) / Mayús + Tab (subir nivel)',
          },
          {
            title: 'Reiniciar en 1 o continuar una numeración anterior',
            instruction:
              'Si tienes dos bloques numerados en el mismo documento y el segundo arrancó en "6." en vez de "1.", haz clic derecho sobre el número "6." y elige "Reiniciar en 1" (o "Establecer valor de numeración" si necesitas iniciar en un número específico).',
            wordPath: 'Clic derecho sobre el número → Reiniciar en 1',
          },
          {
            title: 'Definir nuevo formato de número (Ej: Cláusula 1ª, Paso 01)',
            instruction:
              'Despliega la flecha junto a Numeración → "Definir nuevo formato de número". Puedes agregar texto fijo antes del número (por ejemplo "Cláusula " o "Artículo ") manteniendo el conteo automático.',
            wordPath: 'Inicio → Numeración ▼ → Definir nuevo formato de número',
          },
        ],
        commonMistake:
          'Corregir manualmente un número que continuó la lista anterior borrándolo y escribiendo "1." a mano: eso rompe la numeración automática del resto de ítems.',
        proTip:
          'Si necesitas escribir un párrafo explicativo debajo del punto 2 sin que aparezca el número "3.", presiona Mayús + Enter (salto de línea suave) dentro del mismo elemento.',
        relatedExerciseId: 'ex-numeracion-multinivel',
        relatedQuizId: 'quiz-numeracion-vinetas',
      },
    ],
  },
  {
    id: 'mod-3',
    number: '03',
    title: 'Configuración de Página: Carta, Oficio y Columnas',
    level: 'Intermedio',
    description:
      'Configura el papel exacto para imprimir (Carta, Oficio/Legal, A4), ajusta márgenes y orientaciones, y diseña artículos en columnas periodísticas con letra capital.',
    quizId: 'quiz-pagina',
    lessons: [
      {
        id: 'les-3-1',
        moduleId: 'mod-3',
        number: '3.1',
        title: 'Configurar documento en Tamaño Carta, Oficio o A4',
        duration: '8 min',
        summary:
          'Aprende las dimensiones exactas de papel Carta, Oficio (Legal/Folio) y A4, además de configurar márgenes y orientación.',
        objective: 'Preparar el lienzo de impresión correcto desde el primer minuto para evitar cortes o desajustes.',
        steps: [
          {
            title: 'Abrir la pestaña Disposición (o Formato)',
            instruction:
              'Haz clic en la pestaña Disposición en la cinta superior. En versiones anteriores de Word (2013/2016) esta pestaña se llama "Formato" o "Diseño de página".',
            wordPath: 'Disposición → Grupo Configurar página',
          },
          {
            title: 'Seleccionar Tamaño Carta, Oficio o A4',
            instruction:
              'Haz clic en "Tamaño" y elige: Carta (21,59 × 27,94 cm — estándar para cartas, hojas de vida e informes), Oficio / Legal (21,59 × 35,56 cm — estándar para contratos, actas jurídicas y planillas largas) o A4 (21,0 × 29,7 cm — estándar europeo).',
            wordPath: 'Disposición → Tamaño → Carta / Oficio / Más tamaños de papel',
            tip: 'En algunos países de Latinoamérica el papel Oficio local mide 21,59 × 33 cm; puedes ingresarlo exacto en "Más tamaños de papel".',
          },
          {
            title: 'Definir Márgenes exactos',
            instruction:
              'Haz clic en "Márgenes": Normal (2,5 cm arriba/abajo, 3 cm izq/der), Estrecho (1,27 cm en todos los lados, útil para aprovechar espacio en hojas de vida o tablas) o Márgenes personalizados (ej. 2,54 cm todos los lados para Normas APA).',
            wordPath: 'Disposición → Márgenes → Personalizados',
          },
          {
            title: 'Cambiar Orientación (Vertical vs Horizontal)',
            instruction:
              'Haz clic en Orientación → Vertical (documentos estándar) u Horizontal (diplomas, certificados, cronogramas y tablas anchas). Para poner solo UNA página en horizontal, usa Saltos → Página siguiente antes y después.',
            wordPath: 'Disposición → Orientación → Horizontal',
          },
        ],
        commonMistake:
          'Diseñar todo un contrato en tamaño Carta y luego imprimirlo en hojas tamaño Oficio, dejando un espacio enorme vacío al final o desacomodando firmas.',
        proTip:
          'Configura siempre el tamaño de papel y los márgenes ANTES de empezar a diseñar tu documento; así sabrás exactamente cuánto cabe en cada hoja.',
        relatedExerciseId: 'ex-oficio-config',
      },
      {
        id: 'les-3-2',
        moduleId: 'mod-3',
        number: '3.2',
        title: 'Cómo crear Columnas Periodísticas y Letra Capital',
        duration: '10 min',
        summary:
          'Maqueta boletines, periódicos escolares y revistas con 2 o 3 columnas, línea divisoria entre columnas, saltos y letra capital.',
        objective: 'Transformar texto corrido en un diseño editorial periodístico manteniendo el título principal a todo lo ancho.',
        steps: [
          {
            title: 'Dejar el titular fuera de las columnas',
            instruction:
              'Escribe primero el título principal y el cuerpo del artículo completo. Luego selecciona ÚNICAMENTE los párrafos del cuerpo (sin seleccionar el título) para que el encabezado quede centrado a lo ancho de toda la página.',
          },
          {
            title: 'Aplicar 2 o 3 columnas con línea divisoria',
            instruction:
              'Ve a Disposición → Columnas → "Más columnas". Elige Dos o Tres, marca la casilla "Línea entre columnas" para añadir una elegante línea divisoria vertical y verifica que en "Aplicar a" diga "Texto seleccionado".',
            wordPath: 'Disposición → Columnas → Más columnas → Línea entre columnas',
          },
          {
            title: 'Controlar dónde pasa el texto con Salto de columna',
            instruction:
              'Si deseas forzar que un subtítulo comience arriba de la siguiente columna, ubica el cursor antes del subtítulo y ve a Disposición → Saltos → Columna (o presiona Ctrl + Mayús + Enter).',
            wordPath: 'Disposición → Saltos → Columna',
            shortcut: 'Ctrl + Mayús + Enter',
          },
          {
            title: 'Añadir Letra Capital estilo prensa',
            instruction:
              'Ubica el cursor en el primer párrafo del artículo, ve a Insertar → Texto → "Agregar una letra capital" y elige "En texto". La primera letra crecerá ocupando 3 líneas con estilo de revista.',
            wordPath: 'Insertar → Grupo Texto → Letra capital → En texto',
          },
        ],
        commonMistake:
          'Aplicar columnas a todo el documento sin seleccionar solo el cuerpo, haciendo que el título principal quede apretado en la esquina izquierda.',
        proTip:
          'En columnas estrechas, activa la alineación Justificada (Ctrl + J) y considera activar Disposición → Guiones → Automático para evitar grandes huecos blancos entre palabras.',
        relatedExerciseId: 'ex-columnas-boletin',
      },
    ],
  },
  {
    id: 'mod-4',
    number: '04',
    title: 'Encabezado, Pie de Página y Numeración Avanzada',
    level: 'Intermedio',
    description:
      'Crea membretes profesionales que se repiten automáticamente, inserta números de página elegantes y aprende a excluir la portada o mezclar números romanos y arábigos.',
    quizId: 'quiz-encabezados',
    lessons: [
      {
        id: 'les-4-1',
        moduleId: 'mod-4',
        number: '4.1',
        title: 'Crear y editar Encabezados y Pies de Página',
        duration: '8 min',
        summary:
          'Agrega logotipos, nombres de empresa, fechas o direcciones de contacto en los márgenes superior e inferior.',
        objective: 'Configurar encabezados y pies que se repliquen limpiamente en todo el documento.',
        steps: [
          {
            title: 'Abrir el área de Encabezado o Pie',
            instruction:
              'Haz doble clic rápido sobre el margen superior (o inferior) de la hoja. También puedes ir a Insertar → Encabezado o Pie de página y elegir un estilo prediseñado.',
            wordPath: 'Insertar → Encabezado y pie de página → Encabezado',
          },
          {
            title: 'Escribir contenido y usar tabuladores integrados',
            instruction:
              'El encabezado tiene una tabulación centrada y otra a la derecha listas para usar: escribe el nombre de la empresa a la izquierda, presiona Tab dos veces y escribe la fecha o código a la derecha.',
          },
          {
            title: 'Activar "Primera página diferente" para portadas',
            instruction:
              'En la pestaña contextual "Encabezado y pie de página" que aparece arriba, marca la casilla "Primera página diferente". Así tu portada quedará completamente limpia y el encabezado comenzará desde la página 2.',
            wordPath: 'Encabezado y pie de página → Opciones → Primera página diferente',
          },
          {
            title: 'Salir del encabezado correctamente',
            instruction:
              'Haz clic en el botón rojo "Cerrar encabezado y pie de página" (o presiona la tecla Esc, o haz doble clic en el centro de la hoja). El encabezado se verá ligeramente atenuado al editar el cuerpo, pero se imprimirá nítido.',
            shortcut: 'Esc (salir de encabezado/pie)',
          },
        ],
        commonMistake:
          'Escribir el encabezado en la primera línea normal del documento y copiarlo a mano en cada hoja: al agregar un párrafo todo se corre.',
        proTip:
          'Puedes insertar un logotipo pequeño dentro del encabezado y ajustar su tamaño a 1,2 cm de alto para crear hojas membretadas corporativas reutilizables.',
        relatedExerciseId: 'ex-encabezado-numeracion',
      },
      {
        id: 'les-4-2',
        moduleId: 'mod-4',
        number: '4.2',
        title: 'Numeración de Páginas (Estándar y Desde la Página 2 o 3)',
        duration: '10 min',
        summary:
          'Inserta números de página automáticos, elige formatos arábigos o romanos y aprende el truco profesional para iniciar el número 1 después de la portada y la tabla de contenido.',
        objective: 'Dominar la numeración académica y corporativa usando Saltos de Sección y "Vincular al anterior".',
        steps: [
          {
            title: 'Insertar numeración estándar',
            instruction:
              'Ve a Insertar → Número de página → elige Principio de página (Normas APA usa esquina superior derecha) o Final de página (centrado o derecha para informes y libros).',
            wordPath: 'Insertar → Número de página → Final de página',
          },
          {
            title: 'Cambiar el formato (1, 2, 3 o i, ii, iii)',
            instruction:
              'Ve a Insertar → Número de página → "Formato del número de página". Allí puedes cambiar a números romanos (i, ii, iii) para páginas preliminares o indicar "Iniciar en: 1".',
            wordPath: 'Insertar → Número de página → Formato del número de página',
          },
          {
            title: 'Truco maestro: Iniciar el número 1 en la página 3',
            instruction:
              'Ubica el cursor al final de la página 2 y ve a Disposición → Saltos → Saltos de sección → "Página siguiente". Esto divide el documento en Sección 1 (portada/índice) y Sección 2 (contenido).',
            wordPath: 'Disposición → Saltos → Página siguiente (Salto de sección)',
          },
          {
            title: 'Desvincular y numerar solo la Sección 2',
            instruction:
              'Haz doble clic en el pie de la página 3, DESACTIVA el botón "Vincular al anterior" en la cinta superior, inserta el número de página y en "Formato del número de página" selecciona "Iniciar en: 1". Borra cualquier número en la Sección 1.',
            wordPath: 'Encabezado y pie → Desactivar "Vincular al anterior"',
          },
        ],
        commonMistake:
          'Olvidar desactivar "Vincular al anterior" antes de borrar el número en la portada; si sigue vinculado, se borrarán los números de todo el documento.',
        proTip:
          'Usa el formato "Página X de Y" en informes legales y contratos para garantizar que no falte ninguna hoja al imprimir o firmar.',
        relatedExerciseId: 'ex-encabezado-numeracion',
      },
    ],
  },
  {
    id: 'mod-5',
    number: '05',
    title: 'Imágenes de Fondo, Marcas de Agua, Bordes y Tablas',
    level: 'Intermedio',
    description:
      'Aprende a colocar imágenes de fondo profesionales sin afectar la lectura, crear marcas de agua personalizadas, enmarcar diplomas con bordes y construir tablas limpias.',
    quizId: 'quiz-imagenes-tablas',
    lessons: [
      {
        id: 'les-5-1',
        moduleId: 'mod-5',
        number: '5.1',
        title: 'Cómo colocar Imágenes de Fondo y Marcas de Agua',
        duration: '9 min',
        summary:
          'Domina los dos métodos reales para poner una imagen o logotipo detrás del texto en Word: Marca de agua personalizada e Imagen "Detrás del texto".',
        objective: 'Insertar fondos institucionales, sellos o marcas "CONFIDENCIAL" manteniendo contraste legible.',
        steps: [
          {
            title: 'Método 1 (Recomendado): Marca de agua de imagen',
            instruction:
              'Ve a la pestaña Diseño → Fondo de página → Marca de agua → "Marcas de agua personalizadas". Selecciona "Marca de agua de imagen", busca tu logotipo o foto, deja activada la casilla "Decolorar" y pulsa Aceptar.',
            wordPath: 'Diseño → Marca de agua → Marcas de agua personalizadas → Imagen',
            tip: 'La opción "Decolorar" aclara automáticamente la imagen para que el texto encima se lea perfecto.',
          },
          {
            title: 'Método 2: Marca de agua de texto (Confidencial / Borrador)',
            instruction:
              'En Diseño → Marca de agua → Marcas de agua personalizadas → selecciona "Marca de agua de texto", escribe tu palabra (ej. BORRADOR o COPIA CONTROLADA), elige fuente, color gris suave y distribución Diagonal u Horizontal.',
            wordPath: 'Diseño → Marca de agua → Marca de agua de texto',
          },
          {
            title: 'Método 3: Imagen a página completa "Detrás del texto"',
            instruction:
              'Si quieres un fondo solo en una portada o certificado: ve a Insertar → Imágenes, selecciona la foto, haz clic en el ícono "Opciones de diseño" junto a la imagen y elige "Detrás del texto". Luego ajústala al tamaño de la hoja y bájale transparencia en Formato de imagen → Transparencia.',
            wordPath: 'Insertar → Imágenes → Ajustar texto → Detrás del texto',
          },
          {
            title: 'Color de página y Bordes de página',
            instruction:
              'En Diseño → Color de página puedes teñir el fondo de la hoja (ideal para PDFs digitales). En Diseño → Bordes de página elige estilo Cuadro, línea doble o institucional y color azul marino para certificados y portadas.',
            wordPath: 'Diseño → Fondo de página → Color de página / Bordes de página',
          },
        ],
        commonMistake:
          'Poner una fotografía oscura al 100% de opacidad detrás de texto negro, haciendo imposible la lectura al imprimir.',
        proTip:
          'Si el color de página no aparece al imprimir, ve a Archivo → Opciones → Mostrar y activa "Imprimir colores e imágenes de fondo".',
        relatedExerciseId: 'ex-certificado-fondo',
      },
      {
        id: 'les-5-2',
        moduleId: 'mod-5',
        number: '5.2',
        title: 'Imágenes con Ajuste de Texto y Tablas Profesionales',
        duration: '9 min',
        summary:
          'Mueve imágenes libremente junto al texto y diseña tablas claras con filas de encabezado, sombreado y celdas combinadas.',
        objective: 'Integrar fotografías y datos tabulares sin que el documento se descuadre.',
        steps: [
          {
            title: 'Liberar una imagen con Ajuste de texto',
            instruction:
              'Al insertar una imagen, Word la coloca "En línea con el texto" y cuesta moverla. Haz clic en ella → Formato de imagen → Ajustar texto → elige "Cuadrado" (el texto rodea la foto como en un periódico) o "Delante/Detrás del texto".',
            wordPath: 'Formato de imagen → Ajustar texto → Cuadrado',
          },
          {
            title: 'Insertar una tabla a medida',
            instruction:
              'Ve a Insertar → Tabla y arrastra sobre la cuadrícula para elegir columnas y filas (ej. 4×5). Usa la tecla Tab para pasar de una celda a la siguiente; si presionas Tab en la última celda se agrega una nueva fila automáticamente.',
            wordPath: 'Insertar → Tabla',
            shortcut: 'Tab (siguiente celda / nueva fila)',
          },
          {
            title: 'Combinar celdas y aplicar estilo corporativo',
            instruction:
              'Selecciona dos o más celdas, ve a Disposición (de tabla) → "Combinar celdas" para crear un encabezado unificado. Luego en Diseño de tabla elige un estilo limpio con filas con bandas suaves.',
            wordPath: 'Diseño de tabla → Estilos de tabla / Disposición → Combinar celdas',
          },
          {
            title: 'Repetir filas de título en tablas largas',
            instruction:
              'Si tu tabla ocupa más de una página, selecciona la primera fila y activa Disposición (de tabla) → "Repetir filas de título" para que los encabezados se muestren en cada hoja nueva.',
            wordPath: 'Herramientas de tabla → Disposición → Repetir filas de título',
          },
        ],
        commonMistake:
          'Estirar una fotografía desde los bordes laterales o superior/inferior, deformando a las personas o logotipos. Siempre cambia el tamaño desde las ESQUINAS.',
        proTip:
          'Puedes crear una Hoja de Vida impecable usando una tabla de 2 columnas y luego ocultar sus bordes en Diseño de tabla → Bordes → Sin borde.',
        relatedExerciseId: 'ex-memorando-tabla',
      },
    ],
  },
  {
    id: 'mod-6',
    number: '06',
    title: 'Creación de Documentos Reales Paso a Paso',
    level: 'Intermedio',
    description:
      'Domina la estructura profesional de los documentos más solicitados en oficina, estudio y negocios: Cartas, Memorandos, Hojas de Vida, Informes APA, Actas y Certificados.',
    quizId: 'quiz-documentos',
    lessons: [
      {
        id: 'les-6-1',
        moduleId: 'mod-6',
        number: '6.1',
        title: 'Cómo crear una Carta Formal o Comercial perfecta',
        duration: '9 min',
        summary:
          'Estructura cada bloque de una carta profesional con medidas exactas, asunto claro y presentación impecable.',
        objective: 'Redactar y maquetar cartas formales listas para imprimir o enviar en PDF.',
        steps: [
          {
            title: 'Configurar página estándar de carta',
            instruction:
              'Tamaño Carta (21,59 × 27,94 cm), márgenes normales (2,5 cm superior/inferior y 3 cm izquierdo/derecho), fuente Calibri o Arial tamaño 11 o 12.',
            wordPath: 'Disposición → Tamaño → Carta / Márgenes → Normal',
          },
          {
            title: 'Encabezado, Ciudad y Fecha',
            instruction:
              'Si es empresarial, coloca el membrete en el Encabezado. En el cuerpo escribe Ciudad y fecha completa (ej. Bogotá D.C., 15 de marzo de 2026) alineada a la izquierda o derecha según el estilo corporativo.',
          },
          {
            title: 'Datos del destinatario y Asunto en Negrita',
            instruction:
              'Deja 2 líneas, escribe tratamiento, nombre completo, cargo, empresa y ciudad. Luego escribe "Asunto:" en Negrita (Ctrl+N) resumiendo en una línea el motivo de la carta.',
            shortcut: 'Ctrl + N (Negrita en Asunto)',
          },
          {
            title: 'Cuerpo justificado, despedida y firma',
            instruction:
              'Redacta 2 o 3 párrafos claros con alineación Justificada (Ctrl+J) e interlineado 1,15 o 1,5. Cierra con "Cordialmente,", deja 4 líneas para firma manuscrita o imagen de firma, y escribe Nombre completo y Cargo.',
            shortcut: 'Ctrl + J (Justificar cuerpo)',
          },
        ],
        commonMistake:
          'Dejar la firma sola en una segunda página ("firma huérfana"). Si pasa eso, reduce ligeramente el espaciado entre párrafos o usa márgenes moderados para que quepa todo en 1 sola hoja.',
        proTip:
          'Guarda tus cartas importantes con el formato "2026-03-15_Carta_Solicitud_Nombre.pdf" para mantener un archivo ordenado.',
        relatedExerciseId: 'ex-carta-formal',
      },
      {
        id: 'les-6-2',
        moduleId: 'mod-6',
        number: '6.2',
        title: 'Cómo crear un Memorando y una Hoja de Vida (CV)',
        duration: '10 min',
        summary:
          'Aprende la estructura ejecutiva del Memorando interno y las claves visuales de una Hoja de Vida moderna que destaque en segundos.',
        objective: 'Maquetar memorandos concisos y currículums claros sin desorden visual.',
        steps: [
          {
            title: 'Estructura del Memorando interno',
            instruction:
              'Título "MEMORANDO" centrado en negrita (14-16 pt), seguido de un bloque alineado con tabulación o tabla sin bordes: PARA:, DE:, FECHA:, ASUNTO:. Separa con una línea horizontal y redacta el mensaje directo y accionable.',
          },
          {
            title: 'Diseño de Hoja de Vida (CV) en 1 o 2 páginas',
            instruction:
              'Usa Tamaño Carta y Márgenes Estrechos (1,27 cm) o Moderados para aprovechar mejor la hoja. Encabeza con tu Nombre en 18-22 pt negrita, título profesional y datos de contacto en una sola línea limpia.',
          },
          {
            title: 'Secciones clave del CV con viñetas de logros',
            instruction:
              'Organiza en: Perfil Profesional (3 líneas), Experiencia Laboral (del más reciente al más antiguo, usando viñetas para logros cuantificables), Formación Académica y Habilidades técnicas.',
            wordPath: 'Inicio → Viñetas + Estilos de Título',
          },
          {
            title: 'Exportar la Hoja de Vida siempre en PDF',
            instruction:
              'Antes de enviarla por correo o portales de empleo, revisa ortografía con F7 y exporta a PDF desde Archivo → Exportar → Crear documento PDF para que las fuentes y márgenes jamás se alteren.',
            shortcut: 'F7 (Ortografía) → Archivo → Exportar → PDF',
          },
        ],
        commonMistake:
          'Enviar la Hoja de Vida en archivo .docx editable o llenar 5 páginas con información irrelevante sin viñetas ni jerarquía visual.',
        proTip:
          'En la Hoja de Vida alinea las fechas de cada trabajo a la derecha usando una tabulación derecha en la regla; le da un acabado editorial de agencia.',
        relatedExerciseId: 'ex-hoja-vida',
      },
      {
        id: 'les-6-3',
        moduleId: 'mod-6',
        number: '6.3',
        title: 'Informes Largos: Estilos y Tabla de Contenido Automática',
        duration: '10 min',
        summary:
          'Genera índices automáticos que se actualizan con un clic, inserta notas al pie y gestiona bibliografía APA.',
        objective: 'Dominar la pestaña Referencias para trabajos universitarios e informes gerenciales.',
        steps: [
          {
            title: 'Aplicar Estilos de Título a cada capítulo',
            instruction:
              'Selecciona los títulos principales y aplica Inicio → Estilos → "Título 1" (o Alt + Ctrl + 1). Para subtítulos aplica "Título 2" (Alt + Ctrl + 2). Nunca hagas esto solo agrandando la letra a mano.',
            wordPath: 'Inicio → Estilos → Título 1 / Título 2',
            shortcut: 'Alt + Ctrl + 1 / Alt + Ctrl + 2',
          },
          {
            title: 'Insertar la Tabla de Contenido automática',
            instruction:
              'Ubica el cursor en la página donde irá el índice (después de la portada) y ve a Referencias → Tabla de contenido → "Tabla automática 1". Word listará todos tus títulos con su número de página exacto.',
            wordPath: 'Referencias → Tabla de contenido → Tabla automática 1',
          },
          {
            title: 'Actualizar la tabla tras editar el documento',
            instruction:
              'Si agregas más párrafos y cambian las páginas, haz clic sobre la tabla → "Actualizar tabla" → "Actualizar toda la tabla". Nunca edites los números a mano.',
          },
          {
            title: 'Citas, Bibliografía APA y Notas al pie',
            instruction:
              'En Referencias → Citas y bibliografía elige Estilo: APA. Usa "Insertar cita" → "Agregar nueva fuente" para registrar libros o artículos, y al final del informe haz clic en "Bibliografía" para generarla automáticamente.',
            wordPath: 'Referencias → Citas y bibliografía → Estilo APA',
          },
        ],
        commonMistake:
          'Hacer el índice escribiendo puntitos ("...........") manualmente con el teclado: queda torcido y se desactualiza apenas mueves una línea.',
        proTip:
          'Cuando aplicas Título 1 y Título 2, también se habilita el Panel de Navegación (Vista → Panel de navegación) para saltar entre capítulos o reordenar secciones arrastrándolas.',
      },
    ],
  },
  {
    id: 'mod-7',
    number: '07',
    title: 'Productividad: Comandos Rápidos, Revisión y Correspondencia',
    level: 'Avanzado',
    description:
      'Multiplica tu velocidad de trabajo dominando todos los atajos de teclado, corrección ortográfica avanzada, Buscar y Reemplazar, Control de Cambios y Combinar Correspondencia.',
    quizId: 'quiz-atajos',
    lessons: [
      {
        id: 'les-7-1',
        moduleId: 'mod-7',
        number: '7.1',
        title: 'Dominio de los Comandos Rápidos esenciales',
        duration: '9 min',
        summary:
          'Aprende la lógica detrás de los atajos de teclado en Word en español (y sus equivalentes en inglés) para trabajar el doble de rápido.',
        objective: 'Ejecutar edición, formato, alineación y navegación sin soltar el teclado.',
        steps: [
          {
            title: 'Bloque básico de supervivencia',
            instruction:
              'Domina primero: Ctrl+G (Guardar), Ctrl+Z (Deshacer), Ctrl+Y (Rehacer), Ctrl+C (Copiar), Ctrl+X (Cortar), Ctrl+V (Pegar) y Ctrl+E (Seleccionar todo).',
            shortcut: 'Ctrl + G / Z / C / V / E',
          },
          {
            title: 'Atajos de formato en Word Español vs Inglés',
            instruction:
              'En Word en español coinciden con la inicial en español: Ctrl+N (Negrita), Ctrl+K (Kursiva), Ctrl+S (Subrayado). Si usas un computador con Office en inglés son: Ctrl+B (Bold), Ctrl+I (Italic), Ctrl+U (Underline).',
            shortcut: 'Ctrl + N / K / S (ES) — Ctrl + B / I / U (EN)',
          },
          {
            title: 'Alineación e interlineado instantáneos',
            instruction:
              'Centra títulos con Ctrl+T, justifica párrafos con Ctrl+J, alinea a la derecha con Ctrl+D y a la izquierda con Ctrl+Q. Cambia el interlineado a 1,5 con Ctrl+5 o doble con Ctrl+2.',
            shortcut: 'Ctrl + Q / T / D / J — Ctrl + 5',
          },
          {
            title: 'Saltos limpios y edición masiva',
            instruction:
              'Usa Ctrl+Enter para iniciar una hoja nueva limpiamente (en vez de presionar Enter 15 veces). Usa Ctrl+L para Buscar y Reemplazar una palabra repetida en todo el documento en 2 segundos.',
            shortcut: 'Ctrl + Enter / Ctrl + L',
          },
        ],
        commonMistake:
          'Presionar Enter muchas veces para pasar a la página siguiente; cuando agregas líneas arriba, todo el resto del documento se desplaza hacia abajo.',
        proTip:
          'Visita la sección "Atajos" en el menú superior para ver ejemplos visuales "Antes y Después" de los 36 comandos rápidos y practicarlos en el Gimnasio interactivo.',
        relatedQuizId: 'quiz-atajos',
      },
      {
        id: 'les-7-2',
        moduleId: 'mod-7',
        number: '7.2',
        title: 'Revisión Ortográfica, Control de Cambios y Combinar Correspondencia',
        duration: '10 min',
        summary:
          'Pule documentos profesionales antes de entregarlos, colabora en equipo y genera 100 cartas o certificados personalizados desde Excel en minutos.',
        objective: 'Aplicar herramientas avanzadas de oficina que diferencian a un usuario experto de Word.',
        steps: [
          {
            title: 'Editor de Ortografía, Gramática y Sinónimos',
            instruction:
              'Presiona F7 (Revisar → Editor) para revisar errores ortográficos (subrayado rojo) y gramaticales (doble línea azul). Haz clic derecho sobre una palabra repetida → Sinónimos para enriquecer tu vocabulario.',
            wordPath: 'Revisar → Revisión → Editor / Sinónimos',
            shortcut: 'F7 / Mayús + F7',
          },
          {
            title: 'Control de cambios y Comentarios en equipo',
            instruction:
              'Activa Revisar → Control de cambios antes de corregir un documento ajeno. Cada palabra borrada o añadida quedará marcada para que el autor pueda Aceptar o Rechazar cambios uno por uno.',
            wordPath: 'Revisar → Seguimiento → Control de cambios',
            shortcut: 'Ctrl + Mayús + E',
          },
          {
            title: 'Combinar correspondencia con una lista de Excel',
            instruction:
              'Si debes hacer 50 diplomas o cartas con distintos nombres: ve a Correspondencia → Iniciar combinación de correspondencia → Cartas → Seleccionar destinatarios → Usar una lista existente (tu archivo Excel) → Insertar campo combinado («Nombre», «Cargo») → Finalizar y combinar.',
            wordPath: 'Correspondencia → Iniciar combinación de correspondencia',
          },
          {
            title: 'Proteger documento con contraseña o solo lectura',
            instruction:
              'En Archivo → Información → Proteger documento puedes elegir "Cifrar con contraseña" (para contratos confidenciales) o "Restringir edición" para evitar cambios accidentales.',
            wordPath: 'Archivo → Información → Proteger documento',
          },
        ],
        commonMistake:
          'Ignorar el idioma configurado en la barra de estado: si está en "Inglés", Word marcará en rojo todas las palabras correctas en español.',
        proTip:
          'Combinar correspondencia es una de las habilidades más valoradas en cargos administrativos: te ahorra horas al emitir certificados, citaciones y facturas.',
      },
    ],
  },
  {
    id: 'mod-8',
    number: '08',
    title: 'Tablas Profesionales para Cotizaciones e Inventarios',
    level: 'Avanzado',
    description:
      'Domina de principio a fin las tablas en Microsoft Word: diseño de cotizaciones comerciales, planillas de inventario en hoja horizontal, combinación de celdas, repetir títulos, ordenamiento y fórmulas automáticas (=SUM(ABOVE)).',
    quizId: 'quiz-tablas-pro',
    lessons: [
      {
        id: 'les-8-1',
        moduleId: 'mod-8',
        number: '8.1',
        title: 'Crear y estructurar Tablas para Cotizaciones e Inventarios',
        duration: '9 min',
        summary:
          'Aprende los 3 métodos para crear tablas exactas, agregar o eliminar filas al instante, combinar celdas de título y autoajustar columnas.',
        objective: 'Construir la estructura base de una cotización o planilla de inventario sin columnas desproporcionadas.',
        steps: [
          {
            title: 'Insertar tabla con dimensiones exactas',
            instruction:
              'Ve a Insertar → Tabla → "Insertar tabla..." cuando necesites más de 8 filas o 10 columnas (muy común en inventarios). Indica el número exacto de columnas (ej. 6 para Código, Producto, Categoría, Stock, Costo y Total) y elige Autoajuste → "Autoajustar a la ventana".',
            wordPath: 'Insertar → Tabla → Insertar tabla...',
          },
          {
            title: 'Agregar filas rápidamente con la tecla Tab',
            instruction:
              'Para añadir un nuevo producto a una cotización o inventario, ubica el cursor en la última celda inferior derecha y presiona la tecla Tab. También puedes pasar el mouse por el borde izquierdo entre dos filas y hacer clic en el botón "+".',
            shortcut: 'Tab (en la última celda)',
          },
          {
            title: 'Combinar celdas para encabezados y filas de Total',
            instruction:
              'Selecciona las celdas que deseas unir (por ejemplo, toda la primera fila para un título "COTIZACIÓN COMERCIAL" o las primeras 4 celdas de la fila final para escribir "TOTAL GENERAL") y ve a Disposición (Herramientas de tabla) → Combinar celdas.',
            wordPath: 'Herramientas de tabla → Disposición → Combinar celdas',
          },
          {
            title: 'Distribuir columnas y dividir celdas',
            instruction:
              'Si necesitas partir una celda en dos subcolumnas (por ejemplo, "Entradas" y "Salidas" dentro de Movimientos), usa Disposición → Dividir celdas. Usa "Distribuir filas" o ajusta el ancho arrastrando las líneas verticales con precisión.',
            wordPath: 'Herramientas de tabla → Disposición → Dividir celdas / Distribuir',
          },
        ],
        commonMistake:
          'Dibujar columnas con la barra espaciadora o tabulaciones manuales en vez de usar una Tabla real: al cambiar un precio o nombre de producto todo el inventario se descuadra.',
        proTip:
          'Para inventarios con 6 o más columnas, cambia primero la página a Orientación Horizontal (Disposición → Orientación → Horizontal) o usa Tamaño Oficio para que ningún dato se corte en dos renglones.',
        relatedExerciseId: 'ex-cotizacion-tabla',
      },
      {
        id: 'les-8-2',
        moduleId: 'mod-8',
        number: '8.2',
        title: 'Estilos corporativos, Bordes, Alineación de cifras y Repetir Títulos',
        duration: '10 min',
        summary:
          'Dale acabado gerencial a tus cotizaciones e inventarios: filas con bandas, sombreado, precios alineados a la derecha y encabezados repetibles en varias páginas.',
        objective: 'Presentar tablas altamente legibles listas para clientes, auditorías o impresión multipágina.',
        steps: [
          {
            title: 'Aplicar Estilos de Tabla y Filas con bandas',
            instruction:
              'Haz clic dentro de tu tabla y abre la pestaña contextual "Diseño de tabla". Activa "Fila de encabezado" y "Filas con bandas" (alterna color blanco y gris/azul suave en cada fila para no perder el renglón al leer un inventario largo).',
            wordPath: 'Diseño de tabla → Opciones de estilo → Filas con bandas',
          },
          {
            title: 'Alinear textos a la izquierda y cifras a la derecha',
            instruction:
              'Regla de oro contable: selecciona las columnas de Cantidad, Valor Unitario y Subtotal, ve a Disposición (de tabla) → Alineación y elige "Alinear verticalmente a la derecha". Las descripciones van alineadas a la izquierda y los encabezados centrados.',
            wordPath: 'Herramientas de tabla → Disposición → Alineación',
          },
          {
            title: 'Personalizar Sombreado y Bordes externos limpios',
            instruction:
              'En Diseño de tabla → Sombreado colorea el encabezado principal en azul corporativo (#185ABD) con texto blanco en negrita. En Bordes usa líneas internas sutiles grises y un borde inferior doble para destacar la fila de Total.',
            wordPath: 'Diseño de tabla → Sombreado / Bordes',
          },
          {
            title: 'Repetir filas de título en inventarios de varias páginas',
            instruction:
              'Cuando un inventario ocupa 2, 5 o 10 páginas, selecciona la fila de encabezados (Código, Artículo, Stock...) y activa Disposición (de tabla) → Datos → "Repetir filas de título". También desactiva "Permitir dividir las filas entre páginas" en Propiedades de tabla.',
            wordPath: 'Herramientas de tabla → Disposición → Repetir filas de título',
            tip: 'Así quien imprima la página 4 del inventario sabrá exactamente a qué columna pertenece cada número.',
          },
        ],
        commonMistake:
          'Centrar los precios o dejarlos alineados a la izquierda: impide comparar visualmente unidades, miles y millones en una cotización.',
        proTip:
          'En Propiedades de tabla → Celda → Opciones, agrega 0,15 cm de margen interno superior e inferior para que el texto respire y no quede pegado a las líneas.',
        relatedExerciseId: 'ex-inventario-tabla',
      },
      {
        id: 'les-8-3',
        moduleId: 'mod-8',
        number: '8.3',
        title: 'Fórmulas en Tablas de Word (=SUM(ABOVE)), Ordenar y Texto a Tabla',
        duration: '10 min',
        summary:
          'Calcula totales de cotizaciones e inventarios directamente en Word con fórmulas, actualiza resultados con F9, ordena productos y convierte listados en tablas.',
        objective: 'Automatizar sumas, promedios y ordenamiento de inventarios sin salir de Microsoft Word.',
        steps: [
          {
            title: 'Sumar una columna automáticamente con =SUM(ABOVE)',
            instruction:
              'Haz clic en la celda vacía de Total al final de la columna de Subtotales o Stock. Ve a Herramientas de tabla → Disposición → Datos → "Fórmula". Word propondrá automáticamente =SUM(ABOVE) (sumar todo lo de arriba).',
            wordPath: 'Herramientas de tabla → Disposición → Datos → Fórmula',
            tip: 'En "Formato de número" elige "$#,##0" para que el resultado muestre signo de pesos y separador de miles automáticamente.',
          },
          {
            title: 'Multiplicar fila (Cantidad × Precio) y actualizar con F9',
            instruction:
              'En una cotización también puedes escribir =PRODUCT(LEFT) en la celda de Subtotal para multiplicar Cantidad por Valor Unitario. IMPORTANTE: si luego cambias un precio o cantidad en Word, selecciona el total y presiona la tecla F9 para recalcular la fórmula.',
            shortcut: 'F9 (Actualizar fórmula de tabla)',
          },
          {
            title: 'Ordenar inventarios por Nombre, Categoría o Precio',
            instruction:
              'Haz clic en cualquier celda de tu inventario y ve a Disposición (de tabla) → Datos → "Ordenar". Marca "Con fila de encabezado", elige la columna (ej. "Artículo" Ascendente A-Z, o "Valor Total" Descendente) y pulsa Aceptar.',
            wordPath: 'Herramientas de tabla → Disposición → Ordenar',
          },
          {
            title: 'Convertir texto separado por comas o tabulaciones en Tabla',
            instruction:
              'Si recibiste un listado de inventario copiado de un correo o bloc de notas, selecciónalo y ve a Insertar → Tabla → "Convertir texto en tabla". Elige el separador (Comas, Punto y coma o Tabulaciones) y Word construirá la tabla al instante.',
            wordPath: 'Insertar → Tabla → Convertir texto en tabla',
          },
        ],
        commonMistake:
          'Modificar una cantidad en una cotización de Word pensando que el Total se actualiza solo como en Excel. En Word debes seleccionar el campo de fórmula y presionar F9 (o clic derecho → Actualizar campos).',
        proTip:
          'También puedes usar =AVERAGE(ABOVE) para calcular promedios, =MAX(ABOVE) para hallar el producto más costoso y =COUNT(ABOVE) para contar cuántos ítems tiene tu inventario.',
        relatedExerciseId: 'ex-cotizacion-tabla',
        relatedQuizId: 'quiz-tablas-pro',
      },
    ],
  },
  {
    id: 'mod-9',
    number: '09',
    title: 'Imágenes de Fondo y Texto Encima de Imágenes',
    level: 'Avanzado',
    description:
      'Aprende a colocar fotografías de fondo a página completa con "Detrás del texto", ajustar su transparencia y escribir texto nítido encima de cualquier imagen usando Cuadros de Texto profesionales.',
    quizId: 'quiz-imagenes-texto',
    lessons: [
      {
        id: 'les-9-1',
        moduleId: 'mod-9',
        number: '9.1',
        title: 'Colocar Imágenes de Fondo a Página Completa ("Detrás del texto")',
        duration: '9 min',
        summary:
          'Domina la diferencia entre Marca de agua de imagen y colocar una fotografía de fondo personalizada usando el ajuste "Detrás del texto" y control de transparencia.',
        objective: 'Insertar fondos fotográficos elegantes en portadas, folletos o certificados sin perder legibilidad.',
        steps: [
          {
            title: 'Insertar la imagen y cambiar Ajuste a "Detrás del texto"',
            instruction:
              'Ve a Insertar → Imágenes → Este dispositivo y elige tu fotografía. Inmediatamente haz clic en el ícono de "Opciones de diseño" junto a la esquina superior derecha de la foto (o en Formato de imagen → Ajustar texto) y selecciona "Detrás del texto".',
            wordPath: 'Formato de imagen → Ajustar texto → Detrás del texto',
          },
          {
            title: 'Expandir la imagen al tamaño exacto de la página',
            instruction:
              'Con la imagen libre detrás del texto, arrástrala desde la esquina superior izquierda hasta cubrir toda la hoja (o la zona deseada). Si deseas que aparezca en TODAS las hojas automáticamente, pégala dentro del Encabezado en modo "Detrás del texto".',
            tip: 'Poner la imagen "Detrás del texto" dentro del Encabezado es el secreto profesional para crear hojas membretadas con diseño gráfico completo.',
          },
          {
            title: 'Ajustar Transparencia o Decolorado para lectura perfecta',
            instruction:
              'Con la imagen seleccionada, ve a Formato de imagen → Transparencia (en Word 365/2021) y elige entre 60% y 85% de transparencia, o ve a Formato de imagen → Color → Volver a colorear → "Decolorar". Así el texto negro encima resaltará nítidamente.',
            wordPath: 'Formato de imagen → Transparencia / Color → Decolorar',
          },
          {
            title: 'Enviar al fondo si hay varios objetos',
            instruction:
              'Si tienes varias formas, logotipos y fotos superpuestas, usa Formato de imagen → Organizar → "Enviar atrás" → "Enviar al fondo" para garantizar que la imagen de fondo quede siempre en la capa inferior.',
            wordPath: 'Formato de imagen → Organizar → Enviar al fondo',
          },
        ],
        commonMistake:
          'Dejar la imagen con el ajuste predeterminado "En línea con el texto": al intentar escribir encima, la foto empuja todo el texto hacia abajo y nunca se coloca detrás.',
        proTip:
          'Si usas una foto oscura de fondo para una portada moderna, aplica un rectángulo semitransparente oscuro encima o escribe el texto en color blanco con negrita.',
        relatedExerciseId: 'ex-imagen-texto-encima',
      },
      {
        id: 'les-9-2',
        moduleId: 'mod-9',
        number: '9.2',
        title: 'Cómo colocar Texto Encima de una Imagen (2 Métodos Profesionales)',
        duration: '9 min',
        summary:
          'Coloca titulares, precios, leyendas o dedicatorias exactamente sobre cualquier fotografía usando Cuadros de texto transparentes o tarjetas de contraste y agrúpalos.',
        objective: 'Superponer texto nítido sobre fotografías para afiches, portadas de informes, tarjetas y catálogos.',
        steps: [
          {
            title: 'Método 1: Escribir directo sobre una imagen "Detrás del texto"',
            instruction:
              'Si ya ubicaste la imagen con Ajustar texto → "Detrás del texto", simplemente haz clic sobre la página y escribe normalmente: tus títulos y párrafos pasarán por encima de la foto.',
            wordPath: 'Formato de imagen → Ajustar texto → Detrás del texto',
          },
          {
            title: 'Método 2 (Más preciso): Insertar un Cuadro de Texto encima',
            instruction:
              'Ve a Insertar → Cuadro de texto → "Dibujar cuadro de texto" y traza el rectángulo exactamente sobre la zona de la foto donde quieres el texto. Escribe tu titular o leyenda dentro del cuadro.',
            wordPath: 'Insertar → Cuadro de texto → Dibujar cuadro de texto',
          },
          {
            title: 'Quitar el fondo blanco y el borde negro del Cuadro de Texto',
            instruction:
              'Para que el texto se integre limpio sobre la imagen, selecciona el cuadro de texto → Formato de forma → "Relleno de forma" → Sin relleno (o un color semitransparente para mayor contraste) y "Contorno de forma" → Sin contorno.',
            wordPath: 'Formato de forma → Relleno: Sin relleno / Contorno: Sin contorno',
          },
          {
            title: 'Agrupar la Imagen y el Texto para que nunca se separen',
            instruction:
              'Mantén presionada la tecla Ctrl, haz clic sobre la imagen (que debe estar en ajuste Cuadrado/Delante/Detrás, no En línea) y luego clic en el borde del Cuadro de texto. Ve a Formato de forma → Agrupar → "Agrupar". Ahora podrás mover ambos juntos como una sola pieza.',
            wordPath: 'Formato de forma → Organizar → Agrupar',
            shortcut: 'Ctrl + Clic en ambos objetos → Agrupar',
          },
        ],
        commonMistake:
          'Dejar el cuadro de texto con relleno blanco sólido y borde negro grueso tapando la foto, lo que hace que el diseño parezca un recorte pegado.',
        proTip:
          'Asegura siempre alto contraste: texto blanco en negrita sobre zona oscura (o con un velo oscuro semitransparente detrás), o texto azul marino/negro sobre imagen suavizada al 20%–35%.',
        relatedExerciseId: 'ex-imagen-texto-encima',
        relatedQuizId: 'quiz-imagenes-texto',
      },
    ],
  },
  {
    id: 'mod-10',
    number: '10',
    title: 'Proyecto Final Integrador (Prueba Maestra de Word)',
    level: 'Avanzado',
    description:
      'Demuestra que dominas todos los temas del curso construyendo un Dosier Empresarial Completo en el simulador aplicando cada herramienta vista en Word.',
    quizId: 'quiz-examen-final',
    lessons: [
      {
        id: 'les-10-1',
        moduleId: 'mod-10',
        number: '10.1',
        title: 'Instrucciones del Proyecto Final Integrador de Graduación',
        duration: '15 min',
        summary:
          'Reúne en un solo documento profesional todo lo aprendido: configuración de papel, formato editorial, listas multinivel, tablas con fórmulas =SUM(ABOVE), encabezados sin portada, imagen de fondo y texto encima de imagen.',
        objective: 'Completar el Desafío Maestro de 10 requisitos integrados y aprobar el Examen Final de Certificación.',
        steps: [
          {
            title: 'Fase 1: Arquitectura física del documento y tipografía',
            instruction:
              'Define el tamaño de papel (Carta u Oficio), ajusta los márgenes (Moderado o Estrecho), centra y pon en negrita el título principal, y formatea los párrafos del cuerpo con alineación Justificada (Ctrl+J) e interlineado 1,5 (Ctrl+5).',
          },
          {
            title: 'Fase 2: Numeración y Viñetas jerárquicas',
            instruction:
              'Organiza los compromisos o plan de acción usando una Lista Multinivel (1 / 1.1 / 1.2) o numeración secuencial clara para dar estructura ejecutiva al dosier.',
          },
          {
            title: 'Fase 3: Tabla Corporativa con Fórmulas de Cotización o Inventario',
            instruction:
              'Inserta una tabla real de Cotización o Inventario, activa el estilo Corporativo o Elegante con Filas con bandas, combina el título superior, alinea cifras a la derecha, activa la fila de totales (=SUM(ABOVE)) y marca "Repetir títulos".',
          },
          {
            title: 'Fase 4: Identidad visual, Imagen de Fondo, Texto Encima y Paginación',
            instruction:
              'Activa Encabezado, Pie de página, Número de página y "Primera página diferente" (portada limpia). Coloca una Imagen de fondo suavizada ("Detrás del texto") con Texto encima de la imagen, y finalmente verifica en "Ver Página 2" que todo funciona a la perfección.',
          },
        ],
        commonMistake:
          'Olvidar revisar la Página 2 antes de entregar: siempre audita la vista previa multipágina para comprobar encabezados, numeración y repetición de títulos de tabla.',
        proTip:
          'Al completar el Proyecto Final Integrador en el Simulador y aprobar el Examen Final, tu Constancia de Aprendizaje reflejará el logro completo de Proyecto Final Aprobado.',
        relatedExerciseId: 'ex-proyecto-final',
        relatedQuizId: 'quiz-examen-final',
      },
    ],
  },
];
