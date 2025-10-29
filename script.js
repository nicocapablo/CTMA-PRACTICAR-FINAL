// --- PREGUNTAS ---
const preguntas = [
  {
    texto: "Si hemos de abrir un establecimiento en Cataluña, como por ejemplo un taller de reparación de automóviles, como mínimo, ¿a qué normativa estaremos sometidos obligatoriamente?",
    opciones: [
      "a) A la Ley 16/2002 de Prevención y Control Integrados de la Contaminación.",
      "b) A la Ley 21/1990 de Intervención Integral de la Administración Ambiental (IIAA).",
      "c) Al Decreto 2414/1961 que publica el Reglamento de Actividades Molestas, Insalubres, Nocivas y Peligrosas.",
      "d) A la Ley 20/2009 de Prevención y Control Ambiental de las Actividades (PCAA)."
    ],
    correcta: "d"
  },
  {
    texto: "Señala la respuesta correcta:",
    opciones: [
      "a) Los escenarios futuros de clima predicen más situaciones extremas en términos de frío.",
      "b) Los modelos de predicción climática a escala regional ofrecen una menor precisión que los modelos globales.",
      "c) Se prevé un incremento mayor de temperatura bajo el escenario SSP5-8.5 que en el escenario SSP1-1.9.",
      "d) En la subregión Mediterránea, se prevé un incremento de la precipitación a finales de siglo."
    ],
    correcta: "c"
  },
  {
    texto: "Señala la respuesta falsa:",
    opciones: [
      "a) El Mecanismo de Aplicación Conjunta pone en contacto países en vías de desarrollo y países ya desarrollados.",
      "b) El Comercio de Emisiones existe tanto a nivel de países como de instalaciones.",
      "c) Los países en vías de desarrollo no están obligados a implementar Mecanismos de Desarrollo Limpio.",
      "d) Tanto en el Mecanismo de Aplicación Conjunta como en el Mecanismo de Desarrollo Limpio, la reducción de emisiones se calcula a partir de las que se producirían en ausencia de la actividad proyectada."
    ],
    correcta: "a"
  },
  {
    texto: "En el marco del concepto de 'Desarrollo sostenible', ¿cuál de las siguientes respuestas es falsa?",
    opciones: [
      "a) La satisfacción de las necesidades provoca una presión exponencial sobre los recursos.",
      "b) El desarrollo sostenible se realiza a través del consumo de bienes y servicios.",
      "c) Para ser sostenible, se deben satisfacer las necesidades del presente aun comprometiendo la capacidad de las generaciones futuras para atender sus propias necesidades.",
      "d) La elasticidad de los factores implica suplir el agotamiento de materias primas por una mayor inversión que permita aumentar la eficiencia de los recursos o encontrar materiales sustitutivos."
    ],
    correcta: "c"
  },
  {
    texto: "¿Cuál de las siguientes afirmaciones es correcta?",
    opciones: [
      "a) El Protocolo de Kioto todavía está vigente.",
      "b) El Protocolo de Kioto entró en vigor cuando lo firmaron 55 países representando el 55% de las emisiones de gases de efecto invernadero emitidas en el año 1990.",
      "c) El Protocolo de Kioto regula sólo las emisiones de CO2.",
      "d) El Acuerdo de París ratificado el 2016 tiene como objetivo la reducción de las emisiones de gases de efecto invernadero en un 100% el 2030."
    ],
    correcta: "b"
  },
  {
    texto: "En el marco del Análisis de Ciclo de Vida, señala la respuesta correcta:",
    opciones: [
      "a) La identificación y cuantificación de las entradas y salidas de cada proceso unitario forma parte de la etapa de análisis de inventario.",
      "b) La asignación de pesos (weighting) a las diferentes categorías de impacto se lleva a cabo mediante un proceso científico.",
      "c) La definición de los límites del sistema se realiza durante la etapa de análisis del inventario.",
      "d) Un aspecto incluido en el inventario sólo puede contribuir a una categoría de impacto ambiental, no a entre otras."
    ],
    correcta: "a"
  },
  {
    texto: "En el marco de los Análisis de Ciclo de Vida, la caracterización:",
    opciones: [
      "a) es una etapa del análisis de inventario.",
      "b) transforma los datos recogidos en el inventario en diferentes categorías de impacto utilizando factores de conversión científicos.",
      "c) identifica las principales categorías de impactos ambientales.",
      "d) clasifica los impactos ambientales en impactos locales, regionales o globales."
    ],
    correcta: "b"
  },
  {
    texto: "Respecto a los regímenes de intervención administrativa de la Ley de Prevención y Control Ambiental de las Actividades, ¿cuál de las siguientes afirmaciones es falsa?",
    opciones: [
      "a) En el Anexo I.1, puede iniciarse la actividad inmediatamente después de haberse presentado el proyecto bajo la responsabilidad del propietario y del técnico.",
      "b) Las actividades del Anexo I.1 están sometidas a control cada 4 años.",
      "c) Las actividades del Anexo I.1 están sujetas a renovación cuando lo solicite el organismo ambiental competente, de acuerdo con la publicación de las conclusiones relativas a las Mejores Técnicas Disponibles.",
      "d) Las actividades del Anexo I.1 están sujetas al Régimen de autorización ambiental con declaración de impacto ambiental."
    ],
    correcta: "a"
  },
  {
    texto: "¿Cuál de las siguientes afirmaciones es correcta?",
    opciones: [
      "a) La huella ecológica mide la máxima población de una especie concreta que puede ser soportada por un hábitat determinado.",
      "b) La capacidad de carga representa la superficie de terreno o de agua ecológicamente productiva necesarios para generar los recursos y asimilar los residuos de una población determinada.",
      "c) En España existe un superávit ecológico.",
      "d) Todas las respuestas anteriores son falsas."
    ],
    correcta: "b"
  },
  {
    texto: "¿Cuál de las siguientes afirmaciones es falsa?",
    opciones: [
      "a) Los Sistemas de Gestión Ambiental se aplican a productos.",
      "b) Los Sistemas de Gestión Ambiental deben ser revisados periódicamente.",
      "c) Tener un Sistema de Gestión Ambiental es voluntario.",
      "d) El ahorro de recursos es una motivación para la implantación de Sistemas de Gestión Ambiental."
    ],
    correcta: "a"
  },
  {
    texto: "En el marco de los Análisis de Ciclo de Vida, señala la respuesta correcta:",
    opciones: [
      "a) El calentamiento global, el agotamiento de la capa de ozono, la acidificación y la eutrofización, entre otras, categorías de impacto incluidas dentro de un Análisis de Ciclo de Vida.",
      "b) La acidificación es un impacto regional.",
      "c) El factor de caracterización para el calentamiento global es el Potencial de Calentamiento Global (GWP, Global Warming Potential).",
      "d) Todas las respuestas son correctas."
    ],
    correcta: "d"
  },
  {
    texto: "En relación al Análisis de Ciclo de Vida de las placas solares fotovoltaicas, señala la respuesta correcta:",
    opciones: [
      "a) Las placas solares fotovoltaicas consumen más energía durante su fabricación que la que proporcionan durante su vida útil.",
      "b) El análisis sobre la rentabilidad energética de las placas solares debe tener en cuenta la ubicación de las mismas.",
      "c) En el Análisis de Ciclo de Vida de las placas solares fotovoltaicas no se tuvo que realizar ninguna hipótesis porque todos los datos eran conocidos.",
      "d) Ninguna de las anteriores, todas son falsas."
    ],
    correcta: "b"
  },
  {
    texto: "Señala la respuesta correcta:",
    opciones: [
      "a) El impacto de la eutrofización es a nivel mundial.",
      "b) La acidificación implica niveles altos de pH en la atmósfera.",
      "c) Los anticiclones prolongados contribuyen a aumentar el impacto del smog en las ciudades.",
      "d) El agujero de la capa de ozono no tiene vía de solución."
    ],
    correcta: "c"
  },
  {
    texto: "De acuerdo con la Directiva 2010/75/EC sobre Emisiones Industriales, señala la respuesta falsa:",
    opciones: [
      "a) Los Valores Límite de Emisión (VLE) pueden definirse como la concentración y/o la masa de sustancias contaminantes contenidas en las emisiones procedentes de instalaciones.",
      "b) Los Valores Límite de Emisión permitidos se fijan en los Anexos de la Directiva IPPC.",
      "c) Los documentos técnicos de referencia para los distintos sectores industriales se denominan BREF.",
      "d) La publicación de los BREF tiene como objetivo dar a conocer las BAT o MTD (Mejores Técnicas Disponibles)."
    ],
    correcta: "b"
  },
  {
    texto: "¿Cuál de las siguientes afirmaciones es cierta?",
    opciones: [
      "a) Los Sistemas de Gestión Ambiental están basados en el ciclo de Meadows.",
      "b) Los Sistemas de Gestión Ambiental no solo deben centrarse en los impactos ambientales habituales de la zona de producción, sino también en los producidos en otros espacios auxiliares.",
      "c) Las empresas del Anexo II que disponen de un Sistema de Gestión Ambiental están exentas de los controles establecidos por la Ley 20/2009 (PCAA).",
      "d) La empresa que obtiene un Sistema de Gestión Ambiental demuestra que no contamina."
    ],
    correcta: "b"
  },
  {
    texto: "Señala la respuesta falsa:",
    opciones: [
      "a) Solo las industrias manufactureras pueden implementar un sistema de gestión ambiental.",
      "b) El número de empresas certificadas con ISO 14001 es mucho mayor que el número de empresas registradas con un sistema EMAS.",
      "c) El promotor del Reglamento EMAS es la administración pública (Unión Europea).",
      "d) La adopción de la norma ISO 14001 es voluntaria."
    ],
    correcta: "a"
  },
  {
    texto: "Señala la respuesta verdadera:",
    opciones: [
      "a) Una actividad que emite por encima del Valor Límite de Emisión es ilegal.",
      "b) Una actividad que emite por encima del valor umbral fijado en el Portal de Emisiones Industriales no es legal.",
      "c) De acuerdo con la Directiva de Emisiones Industriales, una nueva actividad debe adoptar un enfoque basado en la reacción a la contaminación.",
      "d) La última actualización de la Directiva sobre Emisiones Industriales introduce incentivos fiscales para aquellas industrias que logren reducir sus emisiones por debajo de los límites establecidos."
    ],
    correcta: "a"
  },
  {
    texto: "¿Cuál de los siguientes elementos es una parte fundamental de la fase de Act (actuar) en un Sistema de Gestión Ambiental (SGA)?",
    opciones: [
      "a) Evaluación de riesgos y oportunidades.",
      "b) Definición de roles y responsabilidades.",
      "c) Análisis de los costes de implementación del Sistema de Gestión Ambiental.",
      "d) Revisión del desempeño del SGA y la adecuación de las políticas y objetivos ambientales."
    ],
    correcta: "d"
  },
  {
    texto: "¿Cuál de los siguientes pasos es esencial en la fase de 'Evaluación de Impacto' de un Análisis de Ciclo de Vida (ACV)?",
    opciones: [
      "a) Establecer los objetivos y alcance del estudio.",
      "b) Identificar y cuantificar los impactos ambientales potenciales.",
      "c) Recopilar datos sobre las entradas y salidas del sistema.",
      "d) Interpretar los resultados y tomar decisiones basadas en ellos."
    ],
    correcta: "b"
  },
  {
    texto: "¿Cuál de las siguientes afirmaciones es falsa?",
    opciones: [
      "a) La capa de ozono no tiene relación directa con el cambio climático.",
      "b) La capa de ozono es una región de la atmósfera que protege la Tierra de la radiación solar ultravioleta.",
      "c) La capa de ozono regula la temperatura global del planeta y es esencial para prevenir el cambio climático.",
      "d) La degradación de la capa de ozono es causada principalmente por los clorofluorocarbonos (CFCs) liberados por actividades humanas."
    ],
    correcta: "c"
  },
  {
  texto: "En relació al balanç energètic de la Terra, assenyala quina de les següents afirmacions és falsa:",
  opciones: [
    "a) La fracció d’energia solar que arriba a la terra es trobara bàsicament en l’espectre visible",
    "b) Els gasos de l'atmosfera són transparents a les radiacions d'ona curta però no a les radiacions d'ona llarga",
    "c) El principal causant de l'escalfament global de la Terra és la variació en la quantitat de radiació terrestre absorbida",
    "d) Aplicant la llei de Wein es pot trobar la radiació emesa per la Terra (aproximació de la Terra a un cos negre que està a una determinada temperatura)"
  ],
  correcta: "c"
},
{
  texto: "Quina de les següents afirmacions és falsa:",
  opciones: [
    "a) La Cimera de Kyoto (1997) tenia com a objectiu principal la reducció de les emissions de gasos d'efecte hivernacle",
    "b) Com a resultat de la Cimera de Kyoto (1997) es va redatar l'Agenda 21, document que tenia com a objecti afavorir un model de desenvolupament respectuós amb el medi ambient",
    "c) A la Cimera de la Terra celebrada a Rio de Janeiro (1992) es donà especial importancia als problemes del canvi climatic i la biodiversitat",
    "d) A la Cimera de la Terra celebrada a Rio de Janeiro (1992) es conclogué com a punt clau la necessitat de passar d'una acció reparadora a una acció de prevenció"
  ],
  correcta: "b"
},
{
  texto: "Quina de les següents respostes no forma part de les arees d'actuació prioritária del VI Programa d'Acció Ambiental de la UE?",
  opciones: [
    "a) Intentar resoldre el canvi climatic",
    "b) Reducció del forat de la capa d'ozó",
    "c) Protegir la naturalesa i la biodiversitat",
    "d) Utilització sostenible dels recursos naturals"
  ],
  correcta: "b"
},
{
  texto: "A quin tipus de model correspon un ecosistema amb una entrada d'energia limitada, una entrada de recursos limitada i una sortida de recursos limitada?",
  opciones: [
    "a) Model tipus I",
    "b) Model tipus II",
    "c) Model tipus III",
    "d) Model híbrid entre el Tipus I i el Tipus II"
  ],
  correcta: "a"
},
{
  texto: "Respecte els límits de creixement sostenible, quina de les següents afirmacions és certa:",
  opciones: [
    "a) La carrega ecologica d'un recurs es considera sostenible quan aquesta és legal o inferior a la seva capacitat de carrega (L=<KL)",
    "b) El cas d'un recurs sense carrega provoca un creixement insostenible",
    "c) Un creixement sostenible afavoreix que la capacitat de carrega futura sigui més petita que la capacitat de carrega actual (K'L<KL)",
    "d) Per a que el creixement d'una determinada regió sigui sostenible, s'obliga a que la petjada ecològica associada al seu consum de recursos sigui superior a la superfície de la propia regió"
  ],
  correcta: "a"
},
{
  texto: "Respecte als diferents enfocaments de la sostenibilitat, quina de les següents afirmacions és certa?",
  opciones: [
    "a) L'enfocament de la sostenibilitat forta es basa en l'anomenada economia ambiental",
    "b) L'enfocament de la sostenibilitat débil es basa en la desmaterialització de l'economia",
    "c) L'enfocament de la sostenibilitat dèbil inclou afegir un sobrecost economic als productes, destinats a restablir les materies primeres utilitzades",
    "d) L'economia ambiental té com objectiu la reducció/substitució de l'us del capital per matèries primeres"
  ],
  correcta: "a"
},
{
  texto: "Respecte al forat de la capa d'ozó, quina unitat s'utilitza per indicar la concentració de l'ozó en l'atmosfera?",
  opciones: [
    "a) Dobson",
    "b) GWM",
    "c) MTL",
    "d) Cap de les anteriors"
  ],
  correcta: "a"
},
{
  texto: "Respecte als principals problemes mediambientals, quina de les següents substàncies NO és rellevant per la contaminació fotoquímica?",
  opciones: [
    "a) CH4",
    "b) COVs",
    "c) CO2",
    "d) Cap de les anteriors"
  ],
  correcta: "c"
},
{
  texto: "Respecte als principals problemes mediambientals, quina de les següents afirmacions és falsa?",
  opciones: [
    "a) L'esgotament de la capa d'ozó es produit sobretot per l'emissió de CFCs i halons",
    "b) L'acidificació és deguda sobretot a les emissions d'oxid de sofre i diòxid de nitrogen",
    "c) L'eutrofització és deguda principalment a un excés de COVs (compostos orgànics volàtils) en l'aire",
    "d) La contaminació fotoquímica pot causar problemes respiratoris com l'asma"
  ],
  correcta: "c"
},
{
  texto: "Amb quines sigles es coneix l'ordenança municipal que regula la tramitació de llicències ambientals a Barcelona?",
  opciones: [
    "a) IPPC",
    "b) LIIA",
    "c) PCAA",
    "d) OMAIIAA"
  ],
  correcta: "d"
},
{
  texto: "Segons la PCAA, si sol·licitem una autorització ambiental, i en el temps establert no es resolt de manera expressa, indiqueu la resposta incorrecta:",
  opciones: [
    "a) Entendrem l'autorització com positiva per silenci administratiu",
    "b) Entendrem l'autorització com negativa per silenci administratiu",
    "c) La no-resolució en el termini establert indica a la persona sol·licitant que ha estat desestimada la sol·licitud d'autorització",
    "d) En el cas de no-resolució, podem presentar un recurs administratiu"
  ],
  correcta: "a"
},
{
  texto: "Respecte a qui és i qui no és tècnic competent en projectes tècnics ambientals, indiqueu la resposta incorrecta:",
  opciones: [
    "a) La Llei no determina quines titulacions són les habilitades. Diu que han d'estar signades per tècnics competents.",
    "b) Un biòleg no pot ser en cap cas tècnic competent en projectes ambientals",
    "c) Com a norma general, si el projecte és senzill i les instal·lacions són complementàries a l'edifici, es pot considerar que un arquitecte és un tècnic competent",
    "d) Com a norma general, els projectes de l'annex II (incidència mediambiental mitjana) tant els pot fer un enginyer, enginyer tècnic, arquitecte tècnic o arquitectes"
  ],
  correcta: "b"
},
{
  texto: "Respecte als contaminants orgànics persistents, quina de les següents informacions és falsa?",
  opciones: [
    "a) Els COPs són substàncies organoclorades",
    "b) El PCB és un tipus de plaguicida força habitual en països africans",
    "c) Les dioxines i els furans s'inclouen dintre dels anomenats 'dotze bruts'",
    "d) El conveni d'Estocolm és un acord multilateral per adoptar mesures de control per eliminar o restringir l'ús dels COPs"
  ],
  correcta: "b"
},
{
  texto: "Quin dels següents orgànics persistents es produeix de manera accidental?",
  opciones: [
    "a) Les dioxines i furans",
    "b) Els PCBs",
    "c) DDT",
    "d) Tots es produeixen de manera voluntària per aconseguir algun objectiu. Cap és accidental"
  ],
  correcta: "a"
},
{
  texto: "A quins dels següents productes no poden concedir-se etiquetes ecològiques?",
  opciones: [
    "a) Mobiliari",
    "b) Ordinadors",
    "c) Medicaments",
    "d) No hi ha restriccions de cap dels productes anteriors sempre que superin favorablement les proves corresponents"
  ],
  correcta: "c"
},
{
  texto: "Quina de les següents afirmacions és falsa?",
  opciones: [
    "a) Dins dels tipus de riscs associats a instal·lacions industrials, els riscs majors són els considerats com a riscs mediambientals",
    "b) La responsabilitat penal acompanya a les responsabilitats administratives i civils quan s'han de reparar danys al medi ambient",
    "c) Les Ecoetiquetes poden concedir-se a productes i serveis",
    "d) A Catalunya es poden trobar dos tipus d'etiquetes ecològiques: el Distintiu de Garantia de Qualitat Ambiental i l'Etiqueta Ecològica de la Unió Europea"
  ],
  correcta: "a"
},
{
  texto: "Respecte als sistemes de Gestió Ambiental EMAS i ISO 14000, quina de les següents afirmacions és falsa?",
  opciones: [
    "a) El promotor del Reglament EMAS és l'Administració Pública (UE) mentre que el de la norma ISO 14001 és una entitat privada (International Standard Organization)",
    "b) En el Reglament EMAS no és obligatori comunicar externament els resultats, mentre que en la norma ISO 14001 sí que existeix aquesta obligació",
    "c) Tant el Reglament EMAS com la ISO 14001 són d'aplicació voluntàries",
    "d) El Reglament EMAS és d'àmbit europeu mentre que la norma ISO 14001 és d'àmbit internacional"
  ],
  correcta: "b"
},
{
  texto: "En el marco del concepto de 'Desarrollo sostenible', ¿cuál de las siguientes respuestas es falsa?",
  opciones: [
    "a) La satisfacción de las necesidades provoca una presión exponencial sobre los recursos",
    "b) La satisfacción de las necesidades se realiza a través del consumo de bienes y servicios",
    "c) Para un desarrollo sostenible deben satisfacerse las necesidades del presente aun comprometiendo la capacidad de las generaciones futuras para atender sus propias necesidades",
    "d) La elasticidad de los factores implica suplir el agotamiento de materias primas por una mayor inversión que permita aumentar la eficiencia de los recursos o encontrar materiales sustitutivos."
  ],
  correcta: "c"
},
{
  texto: "¿Cuál de las siguientes afirmaciones es correcta?",
  opciones: [
    "a) El Protocolo de Kioto todavia está vigente.",
    "b) El Protocolo de Kioto entró en vigor cuando lo firmaron 55 países representando el 55% de las emisiones de gases de efecto invernadero emitidas en el año 1990.",
    "c) El Protocolo de Kioto regula sólo las emisiones de CO2.",
    "d) El Acuerdo de París ratificado el 2016 tiene como objetivo la reducción de las emisiones de gases de efecto invernadero en un 100% el 2030."
  ],
  correcta: "b"
},
{
  texto: "Respecto al Sistema de Gestión Ambiental EMAS, ¿cuál de las siguientes afirmaciones es falsa?",
  opciones: [
    "a) Las empresas que han implantado un sistema EMAS pueden poner el logo de EMAS en el envase de los productos que fabrican.",
    "b) Contribuye a mejorar la relación de la empresa con el entorno.",
    "c) Reporta beneficios económicos a largo plazo.",
    "d) Utiliza indicadores relativos para no penalizar el crecimiento de la empresa."
  ],
  correcta: "a"
},
{
  texto: "Señala la respuesta falsa:",
  opciones: [
    "a) El Mecanismo de Aplicación Conjunta pone en contacto países en vías de desarrollo y países ya desarrollados.",
    "b) El Comercio de Emisiones existe tanto a nivel de países como de instalaciones.",
    "c) Los países en vías de desarrollo no están obligados a implementar Mecanismos de Desarrollo Limpio.",
    "d) Tanto en el Mecanismo de Aplicación Conjunta como en el Mecanismo de Desarrollo Limpio, la reducción de emisiones se calcula a partir de las que se producirían en ausencia de la actividad proyectada."
  ],
  correcta: "a"
},
{
  texto: "¿Cuál de las siguientes afirmaciones es falsa?",
  opciones: [
    "a) Los Sistemas de Gestión Ambiental se aplican a productos.",
    "b) Los Sistemas de Gestión Ambiental deben ser revisados periódicamente.",
    "c) Tener un Sistema de Gestión Ambiental es voluntario.",
    "d) El ahorro de recursos es una motivación para la implantación de Sistemas de Gestión Ambiental."
  ],
  correcta: "a"
},
{
  texto: "¿Cuál de las siguientes afirmaciones es cierta?",
  opciones: [
    "a) El Análisis de Ciclo de Vida es un instrumento obligatorio para las empresas que quieren fabricar un producto nuevo.",
    "b) Los Sistemas de Gestión Ambiental son obligatorios para licitar con la Administración Pública.",
    "c) El cumplimiento de la Directiva sobre Emisiones Industriales es voluntario para las actividades del Anexo I.",
    "d) Los Sistemas de Gestión Ambiental son instrumentos voluntarios que aplican a organizaciones."
  ],
  correcta: "d"
},
{
  texto: "Señala la respuesta falsa:",
  opciones: [
    "a) Solo las industrias manufactureras pueden implementar un sistema de gestión ambiental.",
    "b) El número de empresas certificadas con ISO 14001 es mucho mayor que el número de empresa registradas con un sistema EMAS.",
    "c) El promotor del Reglamento EMAS es la administración pública (Unión Europea).",
    "d) La adopción de la norma ISO 14001 es voluntaria."
  ],
  correcta: "a"
},
{
  texto: "El Portal de Emisiones Industriales permite conocer las emisiones contaminantes:",
  opciones: [
    "a) De todas las empresas europeas.",
    "b) De todas las empresas europeas que forman parte del Anexo I de la Directiva en Emisiones Industriales.",
    "c) De las empresas europeas que forman parte del Anexo I de la Directiva en Emisiones Industriales y emiten por encima del valor umbral fijado (sin tener una aproximación sectorial).",
    "d) De las empresas europeas que forman parte del Anexo I de la Directiva en Emisiones Industriales y emiten por encima del Valor Límite de Emisión fijado por la Mejor Técnica Disponible."
  ],
  correcta: "c"
},
{
  texto: "¿Cuál de las siguientes afirmaciones es correcta?",
  opciones: [
    "a) La huella ecológica mide la máxima población de una especie concreta que puede ser soportada en un hábitat determinado, sin disminuir permanentemente la productividad de éste.",
    "b) La capacidad de carga representa la superficie de terreno o de agua ecológicamente productivos necesarios para generar los recursos y asimilar los residuos de una población determinada.",
    "c) En España existe un superávit ecológico.",
    "d) Todas las respuestas anteriores son falsas."
  ],
  correcta: "b"
},
{
  texto: "¿Cuál de las siguientes afirmaciones es falsa?",
  opciones: [
    "a) La capa de ozono no tiene relación directa con el cambio climático.",
    "b) La degradación de la capa de ozono es causada principalmente por los clorofluorocarbonos (CFCS) liberados por actividades humanas.",
    "c) La capa de ozono es una región de la atmósfera que protege la Tierra de la radiación solar ultravioleta.",
    "d) La capa de ozono regula la temperatura global del planeta y es esencial para prevenir el cambio climático."
  ],
  correcta: "d"
},
{
  texto: "En relación a la legalización de actividades, ¿cuál de las siguientes afirmaciones es cierta?",
  opciones: [
    "a) Los Valores Límite de Emisión son de carácter sectorial, dependen de cada sector productivo.",
    "b) El proyecto de legalización debe presentarse a todas las administraciones públicas afectadas.",
    "c) Los permisos son indefinidos.",
    "d) Los valores umbrales del Portal de Emisiones Industriales (antiguo Registro Europeo de Emisiones y Transferencia de Contaminantes E-PRTR) cambian en función del tipo de actividad."
  ],
  correcta: "d"
},
{
  texto: "Señala la respuesta verdadera:",
  opciones: [
    "a) De acuerdo con la Directiva de Emisiones Industriales, una actividad nueva debe adoptar un enfoque basado en la reacción a la contaminación.",
    "b) Una actividad que emite por encima del Valor Límite de Emisión es ilegal.",
    "c) La última actualización de la Directiva sobre Emisiones Industriales introduce incentivos fiscales para aquellas industrias que logren reducir sus emisiones por debajo de los límites establecidos.",
    "d) Una actividad que emite por encima del valor umbral fijado en el Portal de Emisiones Industriales no es legal."
  ],
  correcta: "b"
},
{
  texto: "¿Cuál de las siguientes respuestas es cierta?",
  opciones: [
    "a) La predicción de temperaturas futuras conlleva el uso de modelos de simulación y escenarios de emisiones.",
    "b) La concentración de CO2 va a disminuir a lo largo del siglo XXI en todos los escenarios.",
    "c) La generación de emisiones de CO2 va a aumentar a lo largo del siglo XXI en todos los escenarios.",
    "d) Los impactos del cambio climático se distribuirán de forma uniforme en todo el planeta."
  ],
  correcta: "a"
},
{
  texto: "Señala la respuesta correcta:",
  opciones: [
    "a) Los escenarios futuros de clima predicen más situaciones extremas en términos de frío.",
    "b) Los modelos de predicción climática a escala regional ofrecen una menor precisión que los modelos globales.",
    "c) Se prevé un incremento mayor de temperatura bajo el escenario SSP5-8.5 que en el escenario SSP1-1.9.",
    "d) En la subregión Mediterranea, se prevé un incremento de la precipitación a finales de siglo."
  ],
  correcta: "c"
},
{
  texto: "Respecte al concepte de 'desenvolupament sostenible', quina de les següents respostes és falsa?",
  opciones: [
    "a) Desenvolupar-se consisteix en satisfer les necessitats, creant una pressió exponencial sobre els recursos.",
    "b) La satisfacció de les necessitats es realitza mitjançant el consum de béns i serveis.",
    "c) Per aconseguir un desenvolupament sostenible, les necessitats de les generacions presents s’han de satisfer sense comprometre la capacitat de les generacions futures de satisfer les seves pròpies necessitats.",
    "d) La taxa de generació de residus d'un país no ha de superar la seva capacitat d'assimilació més l'exportació a altres països."
  ],
  correcta: "d"
},
{
  texto: "Quina de les següents respostes no és un pilar fonamental del concepte de desenvolupament sostenible?",
  opciones: [
    "a) Creixement econòmic.",
    "b) Protecció i millora del medi ambient.",
    "c) Equitat social.",
    "d) Totes les altres afirmacions són correctes."
  ],
  correcta: "d"
},
{
  texto: "En relació a l'Anàlisi de Cicle de Vida (ACV), quina de les següents afirmacions és falsa?",
  opciones: [
    "a) L'ACV inclou els següents passos interrelacionats: (1) Definició d'objectius i abast, (2) Anàlisi d'inventari, (3) Avaluació d'impacte i (4) Interpretació.",
    "b) Els principis i l'estructura de l'ACV estan definits en la norma UNE-EN ISO 9000 Gestió Ambiental.",
    "c) L'ACV és útil quan es comparen materials, productes, processos o activitats des d'un punt de vista ambiental.",
    "d) L'ACV és un procés utilitzat per avaluar les càrregues ambientals associades a un producte, procés o activitat al llarg del seu cicle de vida."
  ],
  correcta: "b"
},
{
  texto: "L'ACV permet:",
  opciones: [
    "a) Desplaçar problemes ambientals d'un medi a un altre.",
    "b) Quantificar les emissions ambientals a l'aire, a l'aigua i al sòl en relació amb cada etapa del cicle de vida i/o amb els processos principals.",
    "c) Realitzar una comparació ràpida del comportament ambiental de dos productes similars.",
    "d) Avaluar la sensibilitat de l'entorn."
  ],
  correcta: "b"
},
{
  texto: "Quan un sistema o un subsistema proporciona diferents productes i no tots ells estan inclosos dins dels límits de l'ACV:",
  opciones: [
    "a) S'ha de fer una assignació de càrregues.",
    "b) S'han de caracteritzar els impactes.",
    "c) S'han de normalitzar els impactes.",
    "d) S'ha d'indicar la profunditat de l'estudi."
  ],
  correcta: "a"
},
{
  texto: "L'inventari del cicle de vida permet:",
  opciones: [
    "a) Convertir la informació recopilada en informació interpretable.",
    "b) Avaluar els possibles impactes sobre la salut humana i l'ambient d'un producte, procés o activitat.",
    "c) Quantificar els requisits energètics i de matèries primeres, les emissions atmosfèriques, les emissions de corrents residuals líquides, els residus sòlids i altres emissions per a tot el cicle de vida d'un producte, procés o activitat.",
    "d) Definir l'objectiu i l'abast de l'estudi."
  ],
  correcta: "c"
},
{
  texto: "La Directiva 2010/75/UE sobre emissions industrials es basa en el principi de:",
  opciones: [
    "a) Compensació econòmica",
    "b) Múltiples finestres",
    "c) Permisos permanents",
    "d) Dret del públic a participar"
  ],
  correcta: "d"
},
{
  texto: "Dins del marc de la Llei 20/2009 de prevenció i control ambiental de les activitats:",
  opciones: [
    "a) Les activitats de l'Annex I estan subjectes a autorització ambiental amb declaració d'impacte ambiental o Declaració d'impacte ambiental amb autorització substantiva.",
    "b) Les activitats de l'Annex II estan subjectes a llicència ambiental.",
    "c) Les activitats de l'Annex III estan subjectes a comunicació ambiental.",
    "d) Totes les afirmacions són certes."
  ],
  correcta: "d"
},
{
  texto: "Respecte a una activitat inclosa a l'Annex III de la Llei 20/2009 sobre prevenció i control ambiental de les activitats que es troba en una població amb 100.000 habitants, qui és el responsable d'emetre el permís?",
  opciones: [
    "a) La Generalitat de Catalunya",
    "b) El Consell Comarcal",
    "c) L'Associació de Veïns",
    "d) L'Ajuntament"
  ],
  correcta: "d"
},
{
  texto: "La Directiva 2010/75/UE sobre emissions industrials:",
  opciones: [
    "a) Estableix valors límit d'emissió per a cada activitat inclosa a l'Annex I.",
    "b) Té com a objectiu principal la reparació dels danys ambientals.",
    "c) Prescriu l'ús de tècniques o tecnologies específiques depenent de l'annex de l'activitat.",
    "d) Exigeix obtenir un permís en cas d'estar inclosos dins de l'Annex I."
  ],
  correcta: "d"
},
{
  texto: "Respecte als gasos d'efecte hivernacle, quina de les següents afirmacions és falsa?",
  opciones: [
    "a) El vapor d'aigua no és un gas d'efecte hivernacle.",
    "b) El diòxid de carboni (CO2), el metà (CH4) i l'òxid nitrós (N2O) estan presents de manera natural a l'atmosfera però també són d'origen antropogènic.",
    "c) Els gasos d'efecte hivernacle són transparents a l'energia d’ona curta.",
    "d) El Potencial d'Escalfament Global de l'hexafluorur de sofre (SF6) és superior al Potencial d'Escalfament Global del diòxid de carboni (CO2)."
  ],
  correcta: "a"
},
{
  texto: "Pel que fa als escenaris d'emissió, quina de les següents afirmacions és certa?",
  opciones: [
    "a) En tots els escenaris d'emissió, les emissions de CO2 augmentaran durant el segle XXI.",
    "b) En tots els escenaris d'emissió, les emissions de CO2 disminuiran durant el segle XXI.",
    "c) En tots els escenaris d'emissió, la concentració de CO2 a l'atmosfera augmentarà durant el segle XXI.",
    "d) En tots els escenaris d'emissió, la concentració de CO2 a l'atmosfera disminuirà durant el segle XXI."
  ],
  correcta: "c"
},
{
  texto: "Quina de les següents afirmacions és certa?",
  opciones: [
    "a) Segons el Protocol de Kyoto, l’Estat Espanyol havia de disminuir les seves emissions de CO2, N2O i CH4 en un 8% respecte als nivells de l'any 90 durant el període 2008-2012.",
    "b) Segons el Protocol de Kyoto, l’Estat Espanyol havia de disminuir les seves emissions de CO2, N2O i CH4 en un 5% respecte als nivells de l'any 90 durant el període 2008-2012.",
    "c) Segons el Protocol de Kyoto, l’Estat Espanyol podia augmentar les seves emissions de CO2, N2O i CH4 en un 15% respecte als nivells de l'any 90 durant el període 2008-2012.",
    "d) Espanya no ha ratificat el Protocol de Kyoto, i per tant, no té límits en la generació d'emissions de CO2, N2O i CH4."
  ],
  correcta: "c"
},
{
  texto: "Quina de les següents afirmacions és falsa?",
  opciones: [
    "a) El Protocol de Kyoto va entrar en vigor el 2005.",
    "b) La millor opció per fer front al canvi climàtic és implementar mesures d'adaptació en línia amb mesures de mitigació.",
    "c) Els Plans Nacionals d'Assignació de Drets d'Emissió regulen qüestions de comerç internacional.",
    "d) Els països en vies de desenvolupament que ja han ratificat el Protocol de Kyoto no havien de complir cap límit d'emissions."
  ],
  correcta: "c"
},
{
  texto: "Pel que fa a EMAS i ISO 14001, quina de les següents afirmacions és falsa?",
  opciones: [
    "a) Per verificar que el sistema de gestió ambiental compleix els requisits, en cas del Reglament EMAS es fa una certificació mentre que en cas de la norma ISO 14001 es realitza una verificació.",
    "b) La comunicació externa dels resultats no és obligatòria en l'estàndard ISO 14001, mentre que el Reglament EMAS manté aquesta obligació.",
    "c) El Reglament EMAS és d’àmbit europeu, mentre que la norma ISO 14001 és d’àmbit internacional.",
    "d) Tant EMAS com ISO 14001 són voluntaris."
  ],
  correcta: "a"
},
{
  texto: "Pel que fa a EMAS, quina de les següents afirmacions és falsa?",
  opciones: [
    "a) El Reglament EMAS és voluntari.",
    "b) El Reglament EMAS promou la millora contínua del comportament ambiental de les organitzacions, entre altres.",
    "c) El Reglament EMAS només s'aplica a organitzacions privades.",
    "d) Un dels principals beneficis per a les organitzacions que implementen EMAS és augmentar la motivació i la conscienciació dels treballadors."
  ],
  correcta: "c"
},
{
  texto: "Pel que fa als Sistemes de Gestió Ambiental, quina de les següents afirmacions és certa?",
  opciones: [
    "a) Van néixer a la dècada dels 90 com a instrument voluntari per a aquelles empreses que volien assolir un alt nivell de protecció ambiental.",
    "b) Inclouen l'estructura organitzativa, responsabilitats, pràctiques, procediments, processos i recursos per determinar i implementar la política ambiental.",
    "c) Són una manera sistemàtica i planificada de gestionar els aspectes ambientals de l'empresa.",
    "d) Totes les anteriors són certes."
  ],
  correcta: "d"
},
{
  texto: "Pel que fa als Sistemes de Gestió Ambiental, quina de les següents afirmacions és falsa?",
  opciones: [
    "a) Tant el Reglament EMAS com la norma ISO 14001 es basen en el Cicle de Deming.",
    "b) La certificació ISO 14001:2004 és l'acte pel qual un tercer dona proves de la conformitat del sistema de gestió ambiental de l'organització en relació amb els requisits establerts en la norma ISO 14001:2004.",
    "c) La política ambiental quantifica l'objectiu ambiental a assolir l'any vinent.",
    "d) Les auditories externes són obligatòries tant en el Reglament EMAS com en la norma ISO 14001."
  ],
  correcta: "c"
},
{
"pregunta": "¿Qué establece el Real Decreto Legislativo 1/2016?",
"opciones": [
"a) La regulación de la gestión de residuos urbanos.",
"b) El texto refundido de la Ley de prevención y control integrados de la contaminación.",
"c) La creación del sistema EMAS.",
"d) La regulación del comercio europeo de emisiones."
],
"correcta": "b",
"explicacion": "El RDL 1/2016 unifica y actualiza toda la normativa de la Ley 16/2002 (IPPC) y sus modificaciones, consolidando el régimen de Autorización Ambiental Integrada según la Directiva 2010/75/UE."
},
{
"pregunta": "¿Qué objetivo tiene la Ley 20/2009 de Cataluña (PCAA)?",
"opciones": [
"a) Controlar el comercio de emisiones de gases de efecto invernadero.",
"b) Regular las actividades industriales con enfoque integrado y preventivo.",
"c) Promover la educación ambiental.",
"d) Establecer ayudas a empresas sostenibles."
],
"correcta": "b",
"explicacion": "La Llei 20/2009 regula la intervención administrativa ambiental en Catalunya mediante un sistema preventivo e integrado que aplica la Directiva 2010/75/UE."
},  
{
  "texto": "Quin és l’objectiu principal del Reial decret legislatiu 1/2016?",
  "opciones": [
    "a) Regular la gestió dels residus municipals",
    "b) Aprovar el text refós de la Llei de prevenció i control integrats de la contaminació",
    "c) Crear el sistema europeu d’etiquetatge ecològic",
    "d) Establir normes sobre comerç d’emissions"
  ],
  "correcta": "b"
},
{
  "texto": "Quina d’aquestes lleis substitueix el vell RAMINP de 1961?",
  "opciones": [
    "a) Llei 16/2002",
    "b) Llei 20/2009",
    "c) Llei 3/1998",
    "d) Reial decret 815/2013"
  ],
  "correcta": "a"
},
{
  "texto": "Quina és la funció de la Llei 20/2009 (PCAA) a Catalunya?",
  "opciones": [
    "a) Regular el comerç d’emissions de CO₂",
    "b) Regular la intervenció administrativa ambiental de les activitats",
    "c) Subvencionar empreses verdes",
    "d) Aprovar el protocol de Kyoto"
  ],
  "correcta": "b"
},
{
  "texto": "La Llei 3/1998 d’intervenció integral de l’administració ambiental va ser important perquè...",
  "opciones": [
    "a) Va implantar per primer cop el concepte de control ambiental integrat",
    "b) Va substituir la Directiva europea IPPC",
    "c) Va eliminar els permisos ambientals",
    "d) Només aplicava a activitats agrícoles"
  ],
  "correcta": "a"
},
{
  "texto": "Quin tipus d’activitats regula l’Annex I de la Llei 20/2009?",
  "opciones": [
    "a) Activitats d’impacte ambiental baix",
    "b) Activitats potencialment molt contaminants",
    "c) Activitats domèstiques i de serveis",
    "d) Activitats agrícoles familiars"
  ],
  "correcta": "b"
},
{
  "texto": "Segons la Llei 20/2009, quina administració és competent per autoritzar les activitats de l’Annex I?",
  "opciones": [
    "a) L’ajuntament",
    "b) El consell comarcal",
    "c) La Generalitat de Catalunya",
    "d) El Ministeri d’Indústria"
  ],
  "correcta": "c"
},
{
  "texto": "En el marc de la gestió ambiental, les BAT (Best Available Techniques) són...",
  "opciones": [
    "a) Bones accions de transparència",
    "b) Millors tècniques disponibles per minimitzar l’impacte ambiental",
    "c) Bones pràctiques d’empresa social",
    "d) Beneficis ambientals totals"
  ],
  "correcta": "b"
},
{
  "texto": "La norma ISO 14001 és...",
  "opciones": [
    "a) Una norma voluntària de gestió ambiental",
    "b) Una llei europea obligatòria",
    "c) Un sistema de comerç d’emissions",
    "d) Una directiva per a productes ecològics"
  ],
  "correcta": "a"
},
{
  "texto": "Quin és el model de gestió sobre el qual es basa la ISO 14001?",
  "opciones": [
    "a) Model lineal de control",
    "b) Model PDCA (Planificar, Fer, Comprovar, Actuar)",
    "c) Model d’avaluació anual",
    "d) Model europeu EMAS"
  ],
  "correcta": "b"
},
{
  "texto": "El Reglament EMAS és...",
  "opciones": [
    "a) Un reglament europeu voluntari més exigent que la ISO 14001",
    "b) Una norma internacional obligatòria",
    "c) Un sistema de certificació de productes ecològics",
    "d) Un programa de reducció d’emissions de gasos GEH"
  ],
  "correcta": "a"
},
{
  "texto": "La diferència principal entre ISO 14001 i EMAS és que...",
  "opciones": [
    "a) EMAS és obligatori per a totes les empreses europees",
    "b) EMAS requereix una declaració ambiental pública i validada",
    "c) ISO 14001 exigeix més requisits legals que EMAS",
    "d) ISO 14001 només aplica al sector públic"
  ],
  "correcta": "b"
},
{
  "texto": "L’ecoetiqueta europea (Ecolabel) serveix per...",
  "opciones": [
    "a) Certificar que un producte té baix impacte ambiental durant el seu cicle de vida",
    "b) Certificar empreses sostenibles",
    "c) Autoritzar instal·lacions IPPC",
    "d) Substituir la ISO 14001"
  ],
  "correcta": "a"
},
{
  "texto": "La política ambiental d’una organització ha d’incloure...",
  "opciones": [
    "a) Compromís amb la millora contínua i el compliment legal",
    "b) Objectius financers",
    "c) Plans de màrqueting verd",
    "d) Mesures de reducció de costos laborals"
  ],
  "correcta": "a"
},
{
  "texto": "La declaració ambiental és un instrument propi de...",
  "opciones": [
    "a) ISO 14001",
    "b) EMAS",
    "c) Llei 16/2002",
    "d) ISO 9001"
  ],
  "correcta": "b"
},
{
  "texto": "Quin dels següents gasos NO és d’efecte hivernacle?",
  "opciones": [
    "a) CO₂",
    "b) CH₄",
    "c) O₂",
    "d) N₂O"
  ],
  "correcta": "c"
},
{
  "texto": "El potencial d’escalfament global (GWP) mesura...",
  "opciones": [
    "a) El poder contaminant dels residus sòlids",
    "b) L’efecte de cada gas respecte al CO₂",
    "c) La radiació solar absorbida per l’atmosfera",
    "d) La temperatura mitjana del planeta"
  ],
  "correcta": "b"
},
{
  "texto": "Segons el IPCC, l’increment de temperatura entre 1850 i 2020 és aproximadament de...",
  "opciones": [
    "a) 0,5 ºC",
    "b) 1,09 ºC",
    "c) 2,7 ºC",
    "d) 3,5 ºC"
  ],
  "correcta": "b"
},
{
  "texto": "L’escenari SSP1-1.9 preveu...",
  "opciones": [
    "a) Emissions zero al 2050 i augment de 1,5 ºC el 2100",
    "b) Duplicació d’emissions el 2050",
    "c) Reducció parcial al 2070 amb augment de 4 ºC",
    "d) Cap canvi en la tendència actual"
  ],
  "correcta": "a"
},
{
  "texto": "L’escenari SSP5-8.5 representa...",
  "opciones": [
    "a) Un futur amb polítiques verdes estrictes",
    "b) L’escenari més pessimista amb +4,4 ºC el 2100",
    "c) El nivell actual de reducció d’emissions",
    "d) Un escenari d’estabilització climàtica"
  ],
  "correcta": "b"
},
{
  "texto": "El canvi climàtic afecta més intensament...",
  "opciones": [
    "a) L’hemisferi sud",
    "b) L’Àrtic i l’hemisferi nord",
    "c) Les zones tropicals",
    "d) Les illes del Pacífic"
  ],
  "correcta": "b"
},
{
  "texto": "Quina d’aquestes NO és una estratègia contra el canvi climàtic?",
  "opciones": [
    "a) Mitigació",
    "b) Adaptació",
    "c) Contaminació controlada",
    "d) Reducció d’emissions"
  ],
  "correcta": "c"
},
{
  "texto": "Quina organització va crear el IPCC el 1988?",
  "opciones": [
    "a) La Unió Europea",
    "b) L’ONU i la WMO",
    "c) L’OCDE",
    "d) L’OMS"
  ],
  "correcta": "b"
},
{
  "texto": "El Protocol de Kyoto va entrar en vigor el 2005 gràcies a la ratificació de...",
  "opciones": [
    "a) EUA",
    "b) Rússia",
    "c) Japó",
    "d) Alemanya"
  ],
  "correcta": "b"
},
{
  "texto": "Segons el Protocol de Kyoto, els països desenvolupats havien de reduir les emissions en un...",
  "opciones": [
    "a) 2% respecte 1990",
    "b) 5% respecte 1990",
    "c) 8% respecte 1990",
    "d) 10% respecte 2000"
  ],
  "correcta": "b"
},
{
  "texto": "El Mecanisme de Desenvolupament Net (MDL) consisteix en...",
  "opciones": [
    "a) Projectes entre països desenvolupats per reduir emissions",
    "b) Projectes en països en desenvolupament finançats per països desenvolupats",
    "c) Canvi de drets d’emissió dins un mateix país",
    "d) Instal·lació de filtres d’aire en indústries"
  ],
  "correcta": "b"
},
{
  "texto": "L’Acord de París (2015) té com a objectiu principal...",
  "opciones": [
    "a) Limitar l’escalfament global per sota dels 2 ºC",
    "b) Substituir la ISO 14001",
    "c) Reduir les emissions només als països pobres",
    "d) Eliminar el Protocol de Kyoto"
  ],
  "correcta": "a"
},
{
  "texto": "El comerç europeu de drets d’emissió es regula mitjançant...",
  "opciones": [
    "a) La Directiva 2003/87/CE",
    "b) La Llei 16/2002",
    "c) El Reglament EMAS",
    "d) La Llei 1/2005"
  ],
  "correcta": "a"
},
{
  "texto": "A Espanya, el comerç de drets d’emissió es regula principalment amb...",
  "opciones": [
    "a) La Llei 20/2009",
    "b) La Llei 1/2005",
    "c) El RDL 1/2016",
    "d) El Reial decret 1370/2006"
  ],
  "correcta": "b"
},
{
  "texto": "El Pla Nacional d’Assignació de Drets d’Emissió serveix per...",
  "opciones": [
    "a) Assignar quotes de CO₂ a cada instal·lació industrial",
    "b) Crear nous impostos ambientals",
    "c) Reduir el consum d’aigua a les indústries",
    "d) Regular els abocaments al mar"
  ],
  "correcta": "a"
},
{
  "texto": "Quin gas es redueix un 8% a Europa segons l’Annex B del Protocol de Kyoto?",
  "opciones": [
    "a) CO₂",
    "b) N₂O",
    "c) CH₄",
    "d) Tots els anteriors"
  ],
  "correcta": "d"
},
{
  "texto": "En el marc de la ISO 14001, l’auditoria ambiental interna serveix per...",
  "opciones": [
    "a) Verificar el compliment dels requisits del sistema de gestió ambiental",
    "b) Avaluar l’eficiència econòmica de l’empresa",
    "c) Determinar la productivitat dels treballadors",
    "d) Revisar l’estat financer"
  ],
  "correcta": "a"
},
{
  "texto": "Quina diferència principal hi ha entre sostenibilitat forta i sostenibilitat feble?",
  "opciones": [
    "a) La forta assumeix que el capital natural és insubstituïble",
    "b) La feble considera que la natura no té valor econòmic",
    "c) La forta admet la substitució del capital natural per capital tecnològic",
    "d) La feble defensa que no hi ha límits ecològics"
  ],
  "correcta": "a"
},
{
  "texto": "Segons la Directiva 2010/75/UE, la revisió de l'autorització ambiental integrada s'ha de fer...",
  "opciones": [
    "a) Cada 10 anys o quan ho demani l’empresa",
    "b) Quan es publiquin noves Conclusions BAT aplicables al sector",
    "c) Només quan hi hagi un accident ambiental",
    "d) Cada vegada que canvia la direcció de l’empresa"
  ],
  "correcta": "b"
},
{
  "texto": "Quin dels següents documents conté els valors límit d’emissió sectorials?",
  "opciones": [
    "a) El Reglament EMAS",
    "b) Les Conclusions BAT",
    "c) L’Acord de París",
    "d) La ISO 14004"
  ],
  "correcta": "b"
},
{
  "texto": "En un Sistema de Gestió Ambiental, el terme 'aspecte ambiental significatiu' fa referència a...",
  "opciones": [
    "a) Qualsevol activitat econòmica amb beneficis ambientals",
    "b) Un element d’una activitat que pot tenir un impacte ambiental notable",
    "c) El resultat positiu de les polítiques ambientals",
    "d) Una pràctica verda reconeguda per EMAS"
  ],
  "correcta": "b"
},
{
  "texto": "La política ambiental d’una empresa segons ISO 14001 ha d’incloure com a mínim...",
  "opciones": [
    "a) Objectius financers ambientals anuals",
    "b) Compromís amb la prevenció de la contaminació i la millora contínua",
    "c) Un pla d’inversions en tecnologia verda",
    "d) L’aprovació prèvia del Departament d’Acció Climàtica"
  ],
  "correcta": "b"
},
{
  "texto": "El concepte de 'capacitat de càrrega' indica...",
  "opciones": [
    "a) La quantitat d’emissions màximes autoritzades per un territori",
    "b) La superfície productiva necessària per sostenir el consum d’una població",
    "c) La massa total de CO₂ que pot absorbir la biosfera anualment",
    "d) El nombre d’espècies que pot albergar un ecosistema"
  ],
  "correcta": "b"
},
{
  "texto": "Quina de les següents afirmacions sobre la capa d’ozó és correcta?",
  "opciones": [
    "a) El seu deteriorament augmenta la temperatura global",
    "b) Protegeix la Terra de la radiació ultraviolada",
    "c) Està situada a la troposfera inferior",
    "d) La seva reducció és causa directa del canvi climàtic"
  ],
  "correcta": "b"
},
{
  "texto": "Quin és l’objectiu principal del Protocol de Kyoto?",
  "opciones": [
    "a) Establir un mercat mundial d’energia verda",
    "b) Reduir les emissions de gasos d’efecte hivernacle respecte a 1990",
    "c) Promoure la sostenibilitat en països en desenvolupament",
    "d) Crear el sistema europeu d’ecoetiquetes"
  ],
  "correcta": "b"
},
{
  "texto": "Quin mecanisme del Protocol de Kyoto permet a un país finançar projectes en un altre per compensar emissions?",
  "opciones": [
    "a) Mecanisme de Desenvolupament Net",
    "b) Implementació Conjunta",
    "c) Comerç de Drets d’Emissió",
    "d) Compensació Voluntària de Carboni"
  ],
  "correcta": "a"
},
{
  "texto": "En el marc de la ISO 14001, el cicle PDCA significa...",
  "opciones": [
    "a) Preparar, Desenvolupar, Controlar, Avaluar",
    "b) Planificar, Fer, Comprovar, Actuar",
    "c) Planificar, Determinar, Calcular, Aplicar",
    "d) Produir, Distribuir, Controlar, Auditar"
  ],
  "correcta": "b"
},
{
  "texto": "Quina diferència clau hi ha entre un Sistema ISO 14001 i un Sistema EMAS?",
  "opciones": [
    "a) EMAS requereix una declaració ambiental pública validada",
    "b) ISO 14001 és obligatori i EMAS voluntari",
    "c) EMAS no requereix auditories internes",
    "d) ISO 14001 només s’aplica a Europa"
  ],
  "correcta": "a"
},
{
  "texto": "El potencial d’escalfament global (GWP) s’expressa habitualment en relació amb...",
  "opciones": [
    "a) El metà (CH₄)",
    "b) El diòxid de carboni (CO₂)",
    "c) L’òxid nitrós (N₂O)",
    "d) Els hidrofluorocarbonis (HFC)"
  ],
  "correcta": "b"
},
{
  "texto": "Quina d’aquestes situacions representa un cas de mitigació climàtica?",
  "opciones": [
    "a) Construir dics per evitar inundacions",
    "b) Reforestar zones degradades per capturar CO₂",
    "c) Crear protocols d’evacuació per onades de calor",
    "d) Millorar la gestió sanitària durant sequeres"
  ],
  "correcta": "b"
},
{
  "texto": "Segons els escenaris SSP, quin representa el futur més optimista?",
  "opciones": [
    "a) SSP2-4.5",
    "b) SSP1-1.9",
    "c) SSP3-7.0",
    "d) SSP5-8.5"
  ],
  "correcta": "b"
},
{
  "texto": "Quina institució coordina el mercat europeu de drets d’emissió (ETS)?",
  "opciones": [
    "a) L’Agència Europea del Medi Ambient",
    "b) La Comissió Europea",
    "c) El Banc Central Europeu",
    "d) L’ONU"
  ],
  "correcta": "b"
},
{
  "texto": "L’Acord de París obliga els països signants a revisar els seus compromisos...",
  "opciones": [
    "a) Cada 3 anys",
    "b) Cada 5 anys",
    "c) Cada 10 anys",
    "d) Només quan hi ha cimeres COP extraordinàries"
  ],
  "correcta": "b"
},
{
  "texto": "Quin dels següents gasos té un potencial d’escalfament global més alt?",
  "opciones": [
    "a) CO₂",
    "b) CH₄",
    "c) N₂O",
    "d) SF₆"
  ],
  "correcta": "d"
},
{
  "texto": "El comerç internacional d’emissions segons Kyoto permet que...",
  "opciones": [
    "a) Els països comprin o venguin drets d’emissió no utilitzats",
    "b) Les empreses intercanviïn energia renovable",
    "c) Els països augmentin les seves emissions sense límits",
    "d) Només els països en desenvolupament participin"
  ],
  "correcta": "a"
},
{
  "texto": "L’Annex B del Protocol de Kyoto estableix...",
  "opciones": [
    "a) Els percentatges de reducció de GEH per a cada regió",
    "b) Els límits d’emissió de substàncies tòxiques",
    "c) Les sancions econòmiques per excés d’emissions",
    "d) Els criteris d’auditoria ambiental"
  ],
  "correcta": "a"
},
{
  "texto": "Quin any es va crear el Panel Intergovernamental sobre Canvi Climàtic (IPCC)?",
  "opciones": [
    "a) 1987",
    "b) 1988",
    "c) 1990",
    "d) 1992"
  ],
  "correcta": "b"
},
{
  "texto": "La Directiva europea 2003/87/CE té com a objectiu principal...",
  "opciones": [
    "a) Regular el comerç europeu de drets d’emissió",
    "b) Fixar els valors límit de soroll industrial",
    "c) Crear els plans nacionals de residus",
    "d) Establir normes sobre energia renovable"
  ],
  "correcta": "a"
},
{
  "texto": "El terme 'downscaling' en els models climàtics fa referència a...",
  "opciones": [
    "a) Reduir la concentració de GEH",
    "b) Adaptar models globals a escales regionals",
    "c) Estimar la radiació solar global",
    "d) Simplificar els models AOGCM"
  ],
  "correcta": "b"
},
{
  "texto": "Segons la ISO 14001, la revisió per la direcció serveix per...",
  "opciones": [
    "a) Revisar l’eficàcia i la millora del sistema de gestió ambiental",
    "b) Aprovar el pressupost anual d’inversions",
    "c) Supervisar els informes de qualitat ISO 9001",
    "d) Determinar el pla de màrqueting verd"
  ],
  "correcta": "a"
},
{
  "texto": "Quina afirmació sobre la Llei 16/2002 (IPPC) és correcta?",
  "opciones": [
    "a) Aplica només a activitats agrícoles",
    "b) Introdueix el concepte d’Autorització Ambiental Integrada",
    "c) Regula únicament la contaminació acústica",
    "d) És una norma autonòmica catalana"
  ],
  "correcta": "b"
},
{
  "texto": "Quina d’aquestes funcions NO forma part d’un Sistema de Gestió Ambiental segons ISO 14001?",
  "opciones": [
    "a) Identificar aspectes ambientals",
    "b) Establir objectius i metes ambientals",
    "c) Fixar preus dels productes verds",
    "d) Fer auditories internes"
  ],
  "correcta": "c"
},
{
  "texto": "El Reglament EMAS obliga les organitzacions a publicar...",
  "opciones": [
    "a) Una declaració ambiental validada per un verificador acreditat",
    "b) Un informe financer sostenible anual",
    "c) Els seus balanços de carboni mensuals",
    "d) Les seves dades comercials"
  ],
  "correcta": "a"
},
{
  "texto": "En l’escenari SSP3-7.0, les emissions...",
  "opciones": [
    "a) Disminueixen progressivament fins a zero el 2100",
    "b) Es dupliquen respecte als nivells actuals el 2100",
    "c) Es mantenen estables fins al 2050",
    "d) S’eliminaran completament abans del 2080"
  ],
  "correcta": "b"
},
{
  "texto": "El Pla Nacional d’Assignació de Drets d’Emissió estableix que cada instal·lació...",
  "opciones": [
    "a) Ha de presentar un informe verificat anual d’emissions",
    "b) Pot vendre emissions sense límit",
    "c) Està exempta de controls si té ISO 14001",
    "d) Només paga per emissions superiors al 10%"
  ],
  "correcta": "a"
},
{
  "texto": "El gas d’efecte hivernacle amb major vida atmosfèrica és...",
  "opciones": [
    "a) CH₄",
    "b) CO₂",
    "c) SF₆",
    "d) N₂O"
  ],
  "correcta": "c"
},
{
  "texto": "El terme 'ecoeficiència' descriu...",
  "opciones": [
    "a) L’ús eficient dels recursos per minimitzar l’impacte ambiental i maximitzar el valor",
    "b) L’aplicació de filtres a totes les fàbriques",
    "c) La capacitat d’un ecosistema per recuperar-se",
    "d) La reducció total d’emissions a zero"
  ],
  "correcta": "a"
},
{
  "texto": "Quin és l’objectiu principal de la sostenibilitat?",
  "opciones": [
    "a) Garantir l’equilibri entre creixement econòmic, social i ambiental",
    "b) Substituir completament l’economia actual per una ecològica",
    "c) Eliminar les desigualtats econòmiques globals",
    "d) Evitar qualsevol impacte sobre el medi ambient"
  ],
  "correcta": "a"
},
{
  "texto": "La sostenibilitat feble es basa en la idea que...",
  "opciones": [
    "a) El capital natural és insubstituïble",
    "b) El capital natural pot ser substituït per capital humà o tecnològic",
    "c) Els recursos naturals tenen un valor espiritual però no econòmic",
    "d) No cal considerar límits ecològics"
  ],
  "correcta": "b"
},
{
  "texto": "La sostenibilitat forta està vinculada amb la...",
  "opciones": [
    "a) Economia ambiental",
    "b) Economia ecològica",
    "c) Economia circular",
    "d) Economia de mercat"
  ],
  "correcta": "b"
},
{
  "texto": "Quin va ser l’objectiu del Club de Roma i l’Informe Meadows (1972)?",
  "opciones": [
    "a) Estudiar els límits del creixement econòmic i ambiental",
    "b) Crear un sistema de comerç d’emissions",
    "c) Impulsar la gestió ambiental voluntària",
    "d) Regular l’ús de l’energia nuclear"
  ],
  "correcta": "a"
},
{
  "texto": "El primer Dia de la Terra es va celebrar l’any...",
  "opciones": [
    "a) 1968",
    "b) 1970",
    "c) 1972",
    "d) 1987"
  ],
  "correcta": "b"
},
{
  "texto": "La Comissió Mundial sobre Medi Ambient i Desenvolupament (CMED) va publicar...",
  "opciones": [
    "a) L’Acord de París",
    "b) L’Informe Brundtland, 'Our Common Future'",
    "c) El Protocol de Kyoto",
    "d) L’Agenda 21"
  ],
  "correcta": "b"
},
{
  "texto": "La Conferència de Rio de Janeiro de 1992 es coneix també com...",
  "opciones": [
    "a) Cimeres de Kioto",
    "b) Cimeres de la Terra",
    "c) Acords de París",
    "d) Programa Agenda 2030"
  ],
  "correcta": "b"
},
{
  "texto": "El Reglament EMAS va ser aprovat per primer cop l’any...",
  "opciones": [
    "a) 1995",
    "b) 1996",
    "c) 1997",
    "d) 1998"
  ],
  "correcta": "a"
},
{
  "texto": "La sèrie ISO 14000 inclou normes relacionades amb...",
    "opciones": [
    "a) La gestió ambiental de les organitzacions",
    "b) L’etiquetatge ecològic de productes",
    "c) Els controls fiscals verds",
    "d) L’avaluació de riscos químics"
  ],
  "correcta": "a"
},
{
  "texto": "Les normes ISO 14040 i ISO 14044 estan relacionades amb...",
  "opciones": [
    "a) L’auditoria ambiental",
    "b) L’Anàlisi del Cicle de Vida (ACV)",
    "c) L’etiquetatge ecològic",
    "d) La formació ambiental"
  ],
  "correcta": "b"
},
{
  "texto": "La Llei 16/2002 introdueix el concepte de...",
  "opciones": [
    "a) Autorització Ambiental Integrada (AAI)",
    "b) Declaració Ambiental Pública",
    "c) Permís d’ecoetiqueta",
    "d) Sistema voluntari EMAS"
  ],
  "correcta": "a"
},
{
  "texto": "El Reial Decret Legislatiu 1/2016 té com a objectiu principal...",
  "opciones": [
    "a) Unificar la legislació sobre prevenció i control integrat de la contaminació",
    "b) Substituir la Llei 21/2013 d’avaluació ambiental",
    "c) Crear el mercat europeu de carboni",
    "d) Promoure l’energia solar a Espanya"
  ],
  "correcta": "a"
},
{
  "texto": "La Llei 3/1998 d’intervenció integral va ser pionera perquè...",
  "opciones": [
    "a) Aplicava el control ambiental integrat abans que la resta d’Espanya",
    "b) Regulava exclusivament els residus urbans",
    "c) Eliminava les inspeccions ambientals",
    "d) Només afectava el sector energètic"
  ],
  "correcta": "a"
},
{
  "texto": "La Llei 20/2009 classifica les activitats segons...",
  "opciones": [
    "a) El volum de residus generats",
    "b) El nivell d’impacte ambiental (Annexos I, II, III)",
    "c) El tipus de combustible utilitzat",
    "d) El nombre de treballadors"
  ],
  "correcta": "b"
},
{
  "texto": "Les activitats de l’Annex I de la Llei 20/2009 necessiten...",
  "opciones": [
    "a) Comunicació ambiental",
    "b) Llicència municipal",
    "c) Autorització ambiental de la Generalitat",
    "d) Permís del Ministeri d’Indústria"
  ],
  "correcta": "c"
},
{
  "texto": "Les Entitats Ambientals Col·laboradores (EAC) serveixen per...",
  "opciones": [
    "a) Fer controls i verificacions ambientals a les instal·lacions",
    "b) Substituir els ajuntaments en la gestió ambiental",
    "c) Tramitar subvencions verdes",
    "d) Fer inspeccions fiscals"
  ],
  "correcta": "a"
},
{
  "texto": "En un Sistema de Gestió Ambiental, la 'política ambiental' ha d’estar...",
  "opciones": [
    "a) Documentada, implementada i actualitzada",
    "b) En revisió constant pel govern",
    "c) Només en format digital intern",
    "d) Reservada a la direcció"
  ],
  "correcta": "a"
},
{
  "texto": "Per avaluar els aspectes ambientals, s’utilitzen tres criteris principals:",
  "opciones": [
    "a) Escala, probabilitat i durada de l’impacte",
    "b) Cost, eficiència i temps d’execució",
    "c) Magnitud, intensitat i color de l’impacte",
    "d) Producció, transport i distribució"
  ],
  "correcta": "a"
},
{
  "texto": "La significança d’un impacte ambiental es calcula com...",
  "opciones": [
    "a) Escala + probabilitat + durada",
    "b) Escala × probabilitat × durada",
    "c) Escala − probabilitat + durada",
    "d) Escala ÷ durada × probabilitat"
  ],
  "correcta": "b"
},
{
  "texto": "Els tres tipus d’objectius ambientals segons la seva finalitat són...",
  "opciones": [
    "a) D’ampliació, manteniment i recerca",
    "b) D’inversió, innovació i gestió",
    "c) De correcció, mitigació i prevenció",
    "d) De formació, informació i participació"
  ],
  "correcta": "a"
},
{
  "texto": "L’ordre correcte del programa de gestió ambiental és...",
  "opciones": [
    "a) Acció, temporització, responsable, pressupost",
    "b) Aspecte significatiu, objectiu, indicador, acció, temporització, responsable, pressupost",
    "c) Objectiu, acció, pressupost, responsable",
    "d) Política, acció, revisió, auditoria"
  ],
  "correcta": "b"
},
{
  "texto": "La declaració ambiental segons el reglament EMAS és...",
  "opciones": [
    "a) Un instrument de comunicació pública sobre el rendiment ambiental",
    "b) Un informe intern confidencial",
    "c) Un certificat financer verd",
    "d) Un document exclusiu de la ISO 14001"
  ],
  "correcta": "a"
},
{
  "texto": "En el sistema EMAS, la declaració ambiental s’ha d’actualitzar...",
  "opciones": [
    "a) Cada 3 mesos",
    "b) Cada any (o cada 3 anys per a PIMES)",
    "c) Cada 5 anys",
    "d) Només quan hi ha incidents ambientals"
  ],
  "correcta": "b"
},
{
  "texto": "Els verificadors ambientals EMAS són...",
  "opciones": [
    "a) Institucions acreditades pel govern o per la Generalitat",
    "b) Membres de l’IPCC",
    "c) Auditors interns de cada empresa",
    "d) Consultors independents sense acreditació"
  ],
  "correcta": "a"
},
{
  "texto": "El canvi climàtic és causat principalment per...",
  "opciones": [
    "a) L’increment de gasos d’efecte hivernacle",
    "b) Els canvis en l’eix rotacional de la Terra",
    "c) Les explosions solars",
    "d) L’activitat volcànica"
  ],
  "correcta": "a"
},
{
  "texto": "El gas amb major potencial d’escalfament global (GWP) és...",
  "opciones": [
    "a) CO₂",
    "b) CH₄",
    "c) N₂O",
    "d) SF₆"
  ],
  "correcta": "d"
},
{
  "texto": "Entre 1850 i 2020 la temperatura global ha augmentat aproximadament...",
  "opciones": [
    "a) 0,5 ºC",
    "b) 1,09 ºC",
    "c) 2,0 ºC",
    "d) 3,0 ºC"
  ],
  "correcta": "b"
},
{
  "texto": "Segons els escenaris SSP, el SSP5-8.5 preveu...",
  "opciones": [
    "a) Reducció d’emissions fins al 2050",
    "b) Duplicació d’emissions al 2050 i +4,4 ºC el 2100",
    "c) Emissions nul·les el 2100",
    "d) Estabilització climàtica abans del 2080"
  ],
  "correcta": "b"
},
{
  "texto": "L’Acord de París de 2015 té com a objectiu principal...",
  "opciones": [
    "a) Limitar l’increment de temperatura per sota dels 2 ºC",
    "b) Reemplaçar el Protocol de Montreal",
    "c) Crear el mercat europeu de carboni",
    "d) Reduir el CO₂ només als països pobres"
  ],
  "correcta": "a"
},
{
  "texto": "Segons el Protocol de Kyoto, els països desenvolupats havien de reduir les emissions en un...",
  "opciones": [
    "a) 2% respecte 1990",
    "b) 5% respecte 1990",
    "c) 8% respecte 1990",
    "d) 10% respecte 2000"
  ],
  "correcta": "b"
},
{
  "texto": "El comerç europeu de drets d’emissió es va establir amb la...",
  "opciones": [
    "a) Directiva 2003/87/CE",
    "b) Llei 20/2009",
    "c) Directiva 2010/75/UE",
    "d) Llei 1/2005"
  ],
  "correcta": "a"
},
{
  "texto": "El Pla Nacional d’Assignació de Drets d’Emissió serveix per...",
  "opciones": [
    "a) Assignar unitats de carboni a instal·lacions industrials",
    "b) Establir multes per contaminació",
    "c) Controlar la qualitat de l’aire",
    "d) Regular les exportacions d’energia"
  ],
  "correcta": "a"
},
{
  "texto": "El principi bàsic de la Llei 16/2002 és...",
  "opciones": [
    "a) Integrar totes les autoritzacions ambientals en un únic procediment",
    "b) Reduir el nombre d’inspeccions ambientals",
    "c) Centralitzar la gestió de residus per comunitats autònomes",
    "d) Crear un sistema voluntari de control d’emissions"
  ],
  "correcta": "a"
},
{
  "texto": "El Reial decret legislatiu 1/2016 és considerat una norma de tipus...",
  "opciones": [
    "a) Reglamentari",
    "b) Text refós que unifica lleis anteriors",
    "c) De transposició directa de la Directiva 2003/87/CE",
    "d) Exclusiva per a Catalunya"
  ],
  "correcta": "b"
},
{
  "texto": "Les BAT (Best Available Techniques) s’estableixen a través de...",
  "opciones": [
    "a) Les Conclusions BAT publicades per la Unió Europea",
    "b) Els Plans Nacionals d’Assignació",
    "c) Les Directives ISO",
    "d) Les autoritzacions municipals"
  ],
  "correcta": "a"
},
{
  "texto": "Les Conclusions BAT són d’aplicació obligatòria en un termini màxim de...",
  "opciones": [
    "a) 1 any des de la seva publicació",
    "b) 2 anys des de la seva aprovació",
    "c) 4 anys des de la seva publicació oficial",
    "d) 5 anys des de la seva entrada en vigor"
  ],
  "correcta": "c"
},
{
  "texto": "Segons la Llei 20/2009, les activitats de l’Annex II requereixen...",
  "opciones": [
    "a) Autorització ambiental integrada",
    "b) Llicència ambiental municipal",
    "c) Comunicació prèvia a la Generalitat",
    "d) Declaració ambiental voluntària"
  ],
  "correcta": "b"
},
{
  "texto": "Les activitats de l’Annex III de la PCAA estan subjectes a...",
  "opciones": [
    "a) Comunicació ambiental prèvia",
    "b) Llicència ambiental",
    "c) Autorització de residus perillosos",
    "d) Avaluació d’impacte ambiental obligatòria"
  ],
  "correcta": "a"
},
{
  "texto": "El silenci administratiu per a activitats de l’Annex I de la Llei 20/2009 és...",
  "opciones": [
    "a) Positiu",
    "b) Negatiu",
    "c) Condicionat",
    "d) Temporal"
  ],
  "correcta": "b"
},
{
  "texto": "Les entitats ambientals col·laboradores (EAC) realitzen...",
  "opciones": [
    "a) Verificacions i controls ambientals per delegació de l’administració",
    "b) Llicències d’activitats industrials",
    "c) Certificacions ISO obligatòries",
    "d) Plans d’emergència municipals"
  ],
  "correcta": "a"
},
{
  "texto": "En el marc ISO 14001, la 'planificació' inclou...",
  "opciones": [
    "a) Identificar aspectes ambientals i establir objectius i metes",
    "b) Revisar la política ambiental cada tres anys",
    "c) Realitzar auditories externes",
    "d) Crear un manual de qualitat ISO 9001"
  ],
  "correcta": "a"
},
{
  "texto": "La diferència clau entre ISO 14001 i EMAS és que EMAS...",
  "opciones": [
    "a) És una norma internacional obligatòria",
    "b) Requereix publicació d’una declaració ambiental validada",
    "c) Només aplica a empreses industrials",
    "d) No exigeix auditories internes"
  ],
  "correcta": "b"
},
{
  "texto": "La declaració ambiental EMAS ha d’incloure...",
  "opciones": [
    "a) La política ambiental, els objectius i les dades de rendiment ambiental",
    "b) Només els informes financers anuals",
    "c) Les emissions de CO₂ de tot el país",
    "d) Les dades de formació del personal"
  ],
  "correcta": "a"
},
{
  "texto": "El contingut de la política ambiental ha d’incloure...",
  "opciones": [
    "a) Compromís amb la millora contínua i compliment legal",
    "b) Objectius de beneficis econòmics",
    "c) Línies d’inversió energètica",
    "d) Estratègies de màrqueting verd"
  ],
  "correcta": "a"
},
{
  "texto": "En la identificació d’aspectes ambientals, la 'probabilitat' fa referència a...",
  "opciones": [
    "a) La intensitat visual de l’impacte",
    "b) La possibilitat que es produeixi l’impacte ambiental",
    "c) La quantitat de residus generats",
    "d) L’extensió de la superfície afectada"
  ],
  "correcta": "b"
},
{
  "texto": "Un impacte ambiental es considera significatiu quan...",
  "opciones": [
    "a) El resultat d’escala × probabilitat × durada és elevat",
    "b) El resultat d’escala + probabilitat és baix",
    "c) La durada és inferior a una setmana",
    "d) Té un cost econòmic alt"
  ],
  "correcta": "a"
},
{
  "texto": "En el programa de gestió ambiental, l’indicador serveix per...",
  "opciones": [
    "a) Mesurar el compliment dels objectius fixats",
    "b) Determinar els costos laborals",
    "c) Avaluar la política de qualitat",
    "d) Substituir les auditories ambientals"
  ],
  "correcta": "a"
},
{
  "texto": "Els objectius ambientals poden ser de tres tipus:",
  "opciones": [
    "a) D’ampliació, manteniment i recerca",
    "b) De reducció, prevenció i comunicació",
    "c) De mitigació, adaptació i restauració",
    "d) De formació, inversió i promoció"
  ],
  "correcta": "a"
},
{
  "texto": "La ISO 14001 és una norma...",
  "opciones": [
    "a) Obligatòria per a totes les empreses",
    "b) Voluntària i certificable per tercers",
    "c) Interna i confidencial",
    "d) Només per a organismes públics"
  ],
  "correcta": "b"
},
{
  "texto": "El Reglament EMAS és gestionat per...",
  "opciones": [
    "a) La Comissió Europea",
    "b) L’ONU",
    "c) Els governs autonòmics",
    "d) El Banc Mundial"
  ],
  "correcta": "a"
},
{
  "texto": "Segons la ISO 14001, la revisió per la direcció es fa per...",
  "opciones": [
    "a) Avaluar el funcionament i la millora del sistema ambiental",
    "b) Assignar nous pressupostos",
    "c) Elaborar informes financers verds",
    "d) Avaluar la seguretat laboral"
  ],
  "correcta": "a"
},
{
  "texto": "El canvi climàtic està causat principalment per...",
  "opciones": [
    "a) L’augment dels gasos d’efecte hivernacle",
    "b) La rotació terrestre",
    "c) L’activitat volcànica",
    "d) Els cicles solars"
  ],
  "correcta": "a"
},
{
  "texto": "Els gasos d’efecte hivernacle principals inclouen...",
  "opciones": [
    "a) Vapor d’aigua, CO₂, CH₄, N₂O i gasos fluorats",
    "b) Oxigen, nitrogen i ozó",
    "c) Hidrogen, metà i heli",
    "d) Monòxid de carboni i amoníac"
  ],
  "correcta": "a"
},
{
  "texto": "El potencial d’escalfament global (GWP) compara cada gas amb...",
  "opciones": [
    "a) L’òxid nitrós",
    "b) El metà",
    "c) El diòxid de carboni",
    "d) L’ozó"
  ],
  "correcta": "c"
},
{
  "texto": "Entre 2011 i 2020 la temperatura global ha augmentat...",
  "opciones": [
    "a) 0,6 ºC",
    "b) 1,09 ºC",
    "c) 2,0 ºC",
    "d) 3,5 ºC"
  ],
  "correcta": "b"
},
{
  "texto": "Els escenaris SSP són utilitzats per...",
  "opciones": [
    "a) Preveure possibles futurs climàtics segons les emissions",
    "b) Calcular el potencial elèctric de la Terra",
    "c) Estimar el creixement econòmic mundial",
    "d) Determinar els costos de les polítiques verdes"
  ],
  "correcta": "a"
},
{
  "texto": "En l’escenari SSP3-7.0, la temperatura augmenta aproximadament...",
  "opciones": [
    "a) 1,5 ºC",
    "b) 2,7 ºC",
    "c) 3,6 ºC",
    "d) 4,4 ºC"
  ],
  "correcta": "c"
},
{
  "texto": "El canvi climàtic afecta més intensament...",
  "opciones": [
    "a) L’hemisferi sud",
    "b) L’Àrtic i les latituds altes del nord",
    "c) Les zones equatorials",
    "d) Les illes oceàniques"
  ],
  "correcta": "b"
},
{
  "texto": "La primera Conferència Mundial sobre el Clima es va fer el...",
  "opciones": [
    "a) 1972",
    "b) 1979",
    "c) 1988",
    "d) 1992"
  ],
  "correcta": "b"
},
{
  "texto": "El Panel Intergovernamental sobre Canvi Climàtic (IPCC) es va crear el...",
  "opciones": [
    "a) 1979",
    "b) 1988",
    "c) 1990",
    "d) 2005"
  ],
  "correcta": "b"
},
{
  "texto": "L’Acord de París té com a meta limitar l’increment de temperatura a...",
  "opciones": [
    "a) 1,5 ºC – 2 ºC",
    "b) 3 ºC",
    "c) 4,4 ºC",
    "d) 0,5 ºC"
  ],
  "correcta": "a"
},
{
  "texto": "Segons el Protocol de Kyoto, la Unió Europea havia de reduir un...",
  "opciones": [
    "a) 5%",
    "b) 6%",
    "c) 7%",
    "d) 8%"
  ],
  "correcta": "d"
}
];
// --- FRASES DE ÁNIMO ---
const frases_animo = [
  "¡Muy bien! 😎",
  "¡Eso es, perfecto, te camelo caramelo! 🔥",
  "¡Ole tú huevos! 💪",
  "¡Exacto, estás on fire! 🚀",
  "¡Qué máquina eres! 😍",
  "¡Correcto, así se hace! 👏",
  "¡Te lo sabes de memoria ya! 💥"
];

// --- VARIABLES ---
let i = 0;
let puntuacion = 0;
let preguntasParaEsteTest = [];

// --- FUNCIONES ---

/**
 * Baraja un array aleatoriamente (algoritmo Fisher-Yates).
 * @param {Array} array El array a barajar.
 */
function barajarPreguntas(array) {
  let currentIndex = array.length,  randomIndex;

  while (currentIndex != 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex], array[currentIndex]];
  }
  return array;
}

/**
 * Muestra un mensaje en el chat.
 * @param {string} texto El contenido del mensaje.
 * @param {string} tipo 'bot' o 'user'.
 */
function mostrarMensaje(texto, tipo) {
  const chat = document.getElementById("chat");
  const msg = document.createElement("div");
  msg.classList.add("message", tipo);
  // Convierte los saltos de línea (\n) en etiquetas <br>
  msg.innerHTML = texto.replace(/\n/g, "<br>");
  chat.appendChild(msg);
  chat.scrollTop = chat.scrollHeight;
}

/**
 * Muestra la pregunta actual y sus opciones en un solo mensaje.
 */
function mostrarPregunta() {
  // Usa el array de 20 preguntas
  if (!preguntasParaEsteTest[i]) return;

  const p = preguntasParaEsteTest[i];
  // Une la pregunta y las opciones en un solo texto
  const textoCompleto = `${p.texto}\n\n${p.opciones.join("\n")}`;
  mostrarMensaje(textoCompleto, "bot");
}

/**
 * Procesa la respuesta del usuario.
 * @param {string} opcionElegida "a", "b", "c" o "d".
 */
function responder(opcionElegida) {
  // Usa el array de 20 preguntas
  if (!preguntasParaEsteTest[i]) return;

  const p = preguntasParaEsteTest[i];
  // Muestra solo la letra, como pediste
  mostrarMensaje(`${opcionElegida.toUpperCase()}`, "user");

  if (opcionElegida === p.correcta) {
    puntuacion++;
    mostrarMensaje(frases_animo[Math.floor(Math.random() * frases_animo.length)], "bot");
  } else {
    mostrarMensaje(`❌ Incorrecto. La respuesta correcta era ${p.correcta.toUpperCase()}.`, "bot");
  }

  i++;
  // Comprueba si quedan preguntas en el array de 20
  if (i < preguntasParaEsteTest.length) {
    setTimeout(mostrarPregunta, 800);
  } else {
    setTimeout(() => {
      // Muestra la puntuación final sobre 20 (o el total que haya)
      mostrarMensaje(`🏁 Has acertado ${puntuacion} de ${preguntasParaEsteTest.length} preguntas. 💡`, "bot");
      desactivarBotones();
    }, 800);
  }
}

/**
 * Desactiva los botones de opción al final del test.
 */
function desactivarBotones() {
  document.querySelectorAll(".btn-opcion").forEach(btn => btn.disabled = true);
}

// --- ARRANQUE ---
document.addEventListener("DOMContentLoaded", () => {
  i = 0;
  puntuacion = 0;
  
  // 1. Barajamos TODO el array de preguntas
  barajarPreguntas(preguntas); 
  
  // 2. Nos quedamos solo con las 20 primeras (o menos, si el array es más corto)
  preguntasParaEsteTest = preguntas.slice(0, 60); 

  mostrarMensaje(`🧠 Bienvenido al test. Se han elegido ${preguntasParaEsteTest.length} preguntas al azar. 💬`, "bot");
  setTimeout(mostrarPregunta, 500);

  document.getElementById("btnA").onclick = () => responder("a");
  document.getElementById("btnB").onclick = () => responder("b");
  document.getElementById("btnC").onclick = () => responder("c");
  document.getElementById("btnD").onclick = () => responder("d");
});



