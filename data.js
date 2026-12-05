/* Demure Studio: datos de la web. Edita aquí; index.html los lee solos. */
/* ===== CONFIG: completa estos datos y aparecen solos ===== */
const CONTACT={email:"",whatsapp:"",instagram:"",tiktok:"",youtube:""};


const S=n=>`assets/slides/s${String(n).padStart(2,"0")}.webp`;
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const TYPES={radio:"Spot radial",redes:"Redes sociales",youtube:"YouTube"};

/* ===== PROYECTOS (agrega uno nuevo copiando un bloque) ===== */
const PROJECTS=[
 {id:"casino",media:"assets/spots/casino.mp4",vert:true,poster:"assets/covers/casino.webp",brand:"Casino",type:"redes",color:"#8a5a3b",tagline:"¿De verdad saben a café?",cover:47,preview:[47,55,58,61],slides:range(47,62),drive:"1ZKo2kx5TT-HWofOd7O1C_lT8PMp1LTx5",format:"video",
  idea:"Galletas Casino Sabor Café, contadas desde la duda: ¿de verdad saben a café? Un creador de contenido lo prueba en cámara.",target:"Jóvenes y adultos jóvenes amantes del café y los snacks",goal:"Dar a conocer el nuevo sabor con un spot audiovisual dinámico"},
 {id:"pilsen",media:"assets/spots/pilsen.mp3",poster:"assets/covers/pilsen.webp",brand:"Pilsen Callao",type:"radio",color:"#1f7a3a",tagline:"Donde están los patas, está el momento",cover:12,preview:[12,14,15,16],slides:range(12,16),drive:"1rojlgYW2MvEpQsPtpRjYa1O2TnmZ_dmc",format:"audio",
  idea:"Cuando el plan del fin de semana se cae, dos amigos descubren que el momento es estar juntos. Pilsen, con los patas.",target:"Jóvenes de 18 a 35 años que buscan compartir",goal:"Asociar Pilsen con la amistad mediante una cuña radial cercana"},
 {id:"rappi",media:"assets/spots/rappi.mp3",poster:"assets/covers/rappi.webp",brand:"Rappi",type:"radio",color:"#ff4b2b",tagline:"¡Lo que quieres, cuando lo quieres!",cover:17,preview:[17,19,20,21],slides:range(17,21),drive:"1BSKjH1lwGftIJOqt2lPCutU05vrtjhKZ",format:"audio",
  idea:"Un antojo aparece y nadie quiere salir. El celular, la notificación y el timbre resuelven todo en una cuña con ritmo.",target:"Jóvenes y adultos de 18 a 35 años que usan el celular para pedir comida",goal:"Dar a conocer la app con una cuña radial dinámica y cercana"},
 {id:"inka",media:"assets/spots/inka.mp3",poster:"assets/covers/inka.webp",brand:"Inka Chips",type:"radio",color:"#0f5a2c",tagline:"¡Que suene el crunch!",cover:22,preview:[22,24,25,26],slides:range(22,26),drive:"1bu4IPa4ne0M_vy28POBuh1pI38PQrDiT",format:"audio",
  idea:"El sonido de la bolsa y la primera mordida se vuelven protagonistas: el crunch que convierte una pausa en un momento compartido.",target:"Jóvenes de 18 a 35 años, universitarios y amigos",goal:"Posicionar el crunch de Inka Chips con una cuña sonora"},
 {id:"chifle",media:"assets/spots/chifle.mp4",vert:true,poster:"assets/covers/chifle.webp",brand:"Chifle Acevichado",type:"redes",color:"#d9c11a",tagline:"¿De verdad saben a ceviche?",cover:79,preview:[79,84,87,92],slides:range(79,93),drive:"",format:"video",
  idea:"Cuisine & Co. presenta un snack crocante con sabor a ceviche: sabor único, textura irresistible y buenos momentos en familia.",target:"Jóvenes y adultos que disfrutan compartir snacks",goal:"Despertar curiosidad por un sabor peruano inesperado"},
 {id:"balboni",media:"assets/spots/balboni.mp4",vert:true,poster:"assets/covers/balboni.webp",brand:"Balboni",type:"redes",color:"#111111",tagline:"No sigas un estilo, crea el tuyo",cover:94,preview:[96,99,104,108],slides:range(94,109),drive:"",format:"video",
  idea:"Un joven entra a la tienda Balboni y descubre que el look perfecto no se copia: se arma para expresar su propio estilo.",target:"Jóvenes urbanos que buscan expresar su identidad con moda",goal:"Posicionar Balboni como la marca de la moda urbana con identidad"},
 {id:"heyfit",media:"assets/spots/heyfit.mp4",vert:true,poster:"assets/covers/heyfit.webp",brand:"Hey Fit Soda",type:"redes",color:"#18b7a6",tagline:"Dale sabor a tu pausa",cover:110,preview:[110,115,118,124],slides:range(110,125),drive:"",format:"video",
  idea:"Una bebida que combina lo mejor de dos mundos: el sabor refrescante de una soda con un enfoque en el bienestar.",target:"Jóvenes activos que buscan refrescarse sin culpa",goal:"Conectar emocionalmente y convertir cualquier pausa en un momento más fresco"},
 {id:"listo",media:"assets/spots/listo.mp4",vert:true,poster:"assets/covers/listo.webp",brand:"LiSTO! Market",type:"redes",color:"#f97316",tagline:"Soluciones al instante",cover:63,preview:[63,69,72,77],slides:range(63,78),drive:"",format:"video",
  idea:"A un joven le faltan cosas en casa y descubre en LiSTO! Market todo lo que necesita: “Todo lo que necesitas, listo.”",target:"Jóvenes y adultos de 18 a 35 años, familias y estudiantes de zonas urbanas",goal:"Mostrar a LiSTO! Market como la opción rápida y práctica para las compras del día a día"},
 {id:"onura",media:"assets/spots/onura.mp4",poster:"assets/covers/onura.webp",brand:"onura",type:"youtube",color:"#1f6bff",tagline:"¡Pago exitoso!",cover:28,preview:[28,35,38,44],slides:range(28,45),drive:"",format:"video",
  idea:"Allison, de Recursos Humanos, se ahoga entre tarjetas y Excel; con onura, gestionar los beneficios de su equipo se vuelve así de simple.",target:"Gerentes y jefes de RR. HH. de empresas de Lima (25 a 55 años)",goal:"Posicionar a onura como la solución líder en gestión de beneficios corporativos"},
];

/* ===== EQUIPO =====
  past = la historia de cada integrante en un ciclo anterior.
  media: {type:"img",src:"assets/..."} | {type:"drive",src:"ID"} | {type:"youtube",src:"ID"}
  Al poner la historia real, borra ejemplo:true. */
const TEAM=[
 {name:"Viviana Arribasplata",full:"Viviana Milagros Arribasplata Villota",role:"Directora",photo:"viviana",cname:"Rosa",emo:"Sensibilidad",why:"El rosa transmite empatía y creatividad: dirigir es entender a las personas antes que a la cámara.",c:"var(--pink)",bio:"Da el norte creativo de cada pieza: concepto, tono y puesta en escena.",project:"casino",did:"Dirección general del spot",
   past:{ejemplo:true,ciclo:"Ciclo anterior",titulo:"Cortometraje de ficción",formato:"Cortometraje",rol:"Directora",historia:"Fue la primera vez que dirigí a un equipo completo. Tuve que convertir un guion de diez páginas en una sola idea clara para todos. Ahí aprendí que dirigir es escuchar primero y decidir después."}},
 {name:"Daniel Flores",full:"Daniel Abraham Flores Jayo",role:"Editor",photo:"daniel",cname:"Celeste",emo:"Calma",why:"El celeste inspira tranquilidad y concentración: la paciencia que pide la sala de edición.",c:"var(--blue)",bio:"Encuentra el ritmo en la línea de tiempo: corte, montaje y postproducción.",project:"heyfit",did:"Edición y postproducción",
   past:{ejemplo:true,ciclo:"Ciclo anterior",titulo:"Documental universitario",formato:"Documental",rol:"Editor",historia:"Teníamos más de seis horas de entrevistas y quince minutos para contarlas. Pasé noches buscando el ritmo en la línea de tiempo. Descubrí que editar también es escribir, pero con imágenes."}},
 {name:"Marco Huaraca",full:"Marco Antonio Huaraca Alvarez",role:"Camarógrafo",photo:"marco",cname:"Amarillo",emo:"Luz",why:"El amarillo es energía y optimismo: la luz es la materia prima de cada encuadre.",c:"var(--yellow)",bio:"Traduce el storyboard a encuadres, movimientos y luz.",project:"balboni",did:"Dirección de fotografía y cámara",
   past:{ciclo:"Ciclo anterior",titulo:"Copia Cena",formato:"Cortometraje",rol:"Camarógrafo",historia:"Grabamos de 6 de la tarde a 6 de la mañana, doce horas seguidas de madrugada. Detrás de la cámara, cada toma era una pelea contra la poca luz y el cansancio: encuadrar bien, mantener el foco y no perder el pulso a las 4 de la mañana. Esa noche aprendí que un buen plano se sostiene aunque el cuerpo ya no quiera."}},
 {name:"Julio Ortega",full:"Julio Cesar Luis Ortega Pinedo",role:"Dirección de arte",photo:"julio",cname:"Verde salvia",emo:"Armonía",why:"El verde transmite equilibrio y frescura: el orden visual detrás de cada escena.",c:"var(--sage)",bio:"Construye el mundo visual: color, escenografía, vestuario y piezas gráficas.",project:"chifle",did:"Dirección de arte",
   past:{ejemplo:true,ciclo:"Ciclo anterior",titulo:"Campaña de moda",formato:"Fotografía y video",rol:"Director de arte",historia:"Construí el mundo visual desde cero: paleta, vestuario y escenografía con presupuesto mínimo. Aprendí que el arte no se nota cuando está bien hecho, solo se siente."}},
 {name:"Gustavo Rivera",full:"Gustavo Jesus Rivera Valero",role:"Sonidista",photo:"gustavo",cname:"Coral",emo:"Ritmo",why:"El coral es pasión e intensidad: el pulso que el sonido le da a cada pieza.",c:"var(--coral)",bio:"Hace que las marcas se escuchen: grabación, efectos, música y mezcla.",project:"inka",did:"Diseño sonoro y mezcla",
   past:{ejemplo:true,ciclo:"Ciclo anterior",titulo:"Radioteatro",formato:"Pieza sonora",rol:"Sonidista",historia:"Sin imágenes, todo dependía del sonido. Grabé pasos, puertas y lluvia con objetos de casa. Desde ese proyecto sé que un buen efecto puede contar más que una escena entera."}},
 {name:"Valery Valdivia",full:"Valery Siulen Valdivia Navarro",role:"Productora",photo:"valery",cname:"Durazno",emo:"Calidez",why:"El durazno comunica cercanía y confianza: la que sostiene al equipo de principio a fin.",c:"var(--peach)",bio:"Convierte la idea en un plan posible: presupuesto, locaciones y tiempos.",project:"pilsen",did:"Producción y presupuesto",
   past:{ejemplo:true,ciclo:"Ciclo anterior",titulo:"Spot institucional",formato:"Spot publicitario",rol:"Productora",historia:"Coordiné locaciones, permisos y horarios de ocho personas en una semana. Nada salió como el plan inicial, y aun así entregamos a tiempo. Producir es resolver antes de que alguien note el problema."}},
];

/* ===== PRÁCTICAS ===== */
const PCS=[
 {id:"pc1",tag:"PC 1",pages:7,c:"#f2a7c9",title:"Agencias y spots que marcaron",desc:"Seis agencias nacionales e internacionales y el spot más recordado de cada una."},
 {id:"guiones",tag:"Avance",pages:12,c:"#a9c6f2",title:"Avances de guiones narrativos",desc:"Cuñas para Rappi e Inka Chips y el guion de onura, segundo a segundo."},
 {id:"pc4",tag:"PC 4",pages:5,c:"#f7dc8c",title:"Estructura narrativa para YouTube",desc:"Inicio, nudo y clímax del spot de onura: Allison y la gestión de beneficios."},
 {id:"pc5",tag:"PC 5",pages:6,c:"#a8c79e",title:"Propuesta de arte: onura",desc:"Paleta de colores, vestuario y utilería para la campaña."},
 {id:"pc6",tag:"PC 6",pages:9,c:"#e8877c",title:"Guion creativo “Así de simple”",desc:"Ficha técnica, sinopsis y guion del spot de onura."},
 {id:"sem7",tag:"Semana 7",pages:30,c:"#c7b3f2",title:"Propuestas de realización",desc:"Los 9 proyectos: alcance, estrategia de viabilidad y propuesta de cada spot."},
 {id:"starbucks",tag:"Campaña",pages:12,c:"#9fd3c0",title:"Campaña “Pausa para ti”",desc:"Brief creativo para Starbucks: problema, público, USP y objetivo de comunicación."},
 {id:"pc11",tag:"PC 11",pages:10,c:"#f5b388",title:"Popeyes: spot de impacto",desc:"Concepto creativo, eslogan y el proceso creativo en tres fases."},
];
const PCP=(id,i)=>`assets/pc/${id}/p${String(i).padStart(2,"0")}.webp`;
const BTS=[
 {src:"assets/bts/v1.mp4",poster:"assets/bts/v1.jpg",w:9,h:16,alt:"Grabando en el set de croma",cap:"Set de croma · Rodaje"},
 {src:"assets/bts/f1.webp",w:3,h:4,alt:"El equipo preparando la toma en el set de croma",cap:"Preparando la toma"},
 {src:"assets/bts/f3.webp",w:16,h:9,alt:"Selfie del equipo en la sala de edición",cap:"El equipo"},
 {src:"assets/bts/v2.mp4",poster:"assets/bts/v2.jpg",w:9,h:16,alt:"Rodaje en exteriores",cap:"Rodaje en exteriores"},
 {src:"assets/bts/f2.webp",w:3,h:4,alt:"Dirección de la escena en el set de croma",cap:"Dirigiendo la escena"},
 {src:"assets/bts/f6.webp",w:16,h:9,alt:"Reunión del equipo",cap:"Reunión de equipo"},
 {src:"assets/bts/v3.mp4",poster:"assets/bts/v3.jpg",w:16,h:9,alt:"Toma en el set de croma",cap:"Set de croma · Toma"},
 {src:"assets/bts/f4.webp",w:9,h:16,alt:"Editando en la sala de postproducción",cap:"Edición"},
 {src:"assets/team/daniel-set.webp",w:9,h:16,alt:"Daniel en el set de grabación",cap:"En el set"},
 {src:"assets/bts/v4.mp4",poster:"assets/bts/v4.jpg",w:9,h:16,alt:"Postproducción del spot",cap:"Postproducción"},
 {src:"assets/bts/f5.webp",w:9,h:16,alt:"Selfie del equipo en el set",cap:"Entre tomas"},
];


/* Marcas con las que trabajamos (logos en assets/logos/<id>.webp). El "+N" de la web se calcula de esta lista. */
const BRANDS=["pilsen","rappi","inka","casino","listo","chifle","balboni","heyfit","onura"];
const BRAND_NAMES={pilsen:"Pilsen Callao",rappi:"Rappi",inka:"Inka Chips",casino:"Casino",listo:"LiSTO!",chifle:"Chifle Acevichado",balboni:"Balboni",heyfit:"Hey Fit Soda",onura:"onura."};
