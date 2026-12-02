/* Demure Studio: datos de la web. Edita aquí; index.html los lee solos. */
/* ===== CONFIG: completa estos datos y aparecen solos ===== */
const CONTACT={email:"",whatsapp:"",instagram:"",tiktok:"",youtube:""};


const S=n=>`assets/slides/s${String(n).padStart(2,"0")}.webp`;
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const TYPES={radio:"Spot radial",redes:"Redes sociales",youtube:"YouTube"};

/* ===== PROYECTOS (agrega uno nuevo copiando un bloque) ===== */
const PROJECTS=[
 {id:"casino",poster:"assets/covers/casino.webp",brand:"Casino",type:"redes",color:"#8a5a3b",tagline:"¿De verdad saben a café?",cover:38,preview:[38,40,43,44],slides:range(35,50),drive:"1ZKo2kx5TT-HWofOd7O1C_lT8PMp1LTx5",format:"video",
  idea:"Galletas Casino Sabor Café, contadas desde la duda: ¿de verdad saben a café? Un creador de contenido lo prueba en cámara.",target:"Jóvenes y adultos jóvenes amantes del café y los snacks",goal:"Dar a conocer el nuevo sabor con un spot audiovisual dinámico"},
 {id:"pilsen",poster:"assets/covers/pilsen.webp",brand:"Pilsen Callao",type:"radio",color:"#1f7a3a",tagline:"Donde están los patas, está el momento",cover:7,preview:[7,10,13,14],slides:range(7,15),drive:"1rojlgYW2MvEpQsPtpRjYa1O2TnmZ_dmc",format:"audio",
  idea:"Cuando el plan del fin de semana se cae, dos amigos descubren que el momento es estar juntos. Pilsen, con los patas.",target:"Jóvenes de 18 a 35 años que buscan compartir",goal:"Asociar Pilsen con la amistad mediante una cuña radial cercana"},
 {id:"rappi",poster:"assets/covers/rappi.webp",brand:"Rappi",type:"radio",color:"#ff4b2b",tagline:"¡Lo que quieres, cuando lo quieres!",cover:16,preview:[16,19,21,22],slides:[...range(16,24),34],drive:"1BSKjH1lwGftIJOqt2lPCutU05vrtjhKZ",format:"audio",
  idea:"Un antojo aparece y nadie quiere salir. El celular, la notificación y el timbre resuelven todo en una cuña con ritmo.",target:"Jóvenes y adultos de 18 a 35 años que usan el celular para pedir comida",goal:"Dar a conocer la app con una cuña radial dinámica y cercana"},
 {id:"inka",poster:"assets/covers/inka.webp",brand:"Inka Chips",type:"radio",color:"#0f5a2c",tagline:"¡Que suene el crunch!",cover:25,preview:[25,28,31,32],slides:range(25,33),drive:"1bu4IPa4ne0M_vy28POBuh1pI38PQrDiT",format:"audio",
  idea:"El sonido de la bolsa y la primera mordida se vuelven protagonistas: el crunch que convierte una pausa en un momento compartido.",target:"Jóvenes de 18 a 35 años, universitarios y amigos",goal:"Posicionar el crunch de Inka Chips con una cuña sonora"},
 {id:"chifle",poster:"assets/covers/chifle.webp",brand:"Chifle Acevichado",type:"redes",color:"#d9c11a",tagline:"¿De verdad saben a ceviche?",cover:51,preview:[51,52,55,58],slides:range(51,58),drive:"",format:"video",
  idea:"Cuisine & Co. presenta un snack crocante con sabor a ceviche: sabor único, textura irresistible y buenos momentos en familia.",target:"Jóvenes y adultos que disfrutan compartir snacks",goal:"Despertar curiosidad por un sabor peruano inesperado"},
 {id:"balboni",poster:"assets/covers/balboni.webp",brand:"Balboni",type:"redes",color:"#111111",tagline:"No sigas un estilo, crea el tuyo",cover:59,preview:[59,61,63,66],slides:range(59,69),drive:"",format:"video",
  idea:"Un joven entra a la tienda Balboni y descubre que el look perfecto no se copia: se arma para expresar su propio estilo.",target:"Jóvenes urbanos que buscan expresar su identidad con moda",goal:"Posicionar Balboni como la marca de la moda urbana con identidad"},
 {id:"heyfit",poster:"assets/covers/heyfit.webp",brand:"Hey Fit Soda",type:"redes",color:"#18b7a6",tagline:"Dale sabor a tu pausa",cover:70,preview:[70,72,75,77],slides:range(70,77),drive:"",format:"video",
  idea:"Una bebida que combina lo mejor de dos mundos: el sabor refrescante de una soda con un enfoque en el bienestar.",target:"Jóvenes activos que buscan refrescarse sin culpa",goal:"Conectar emocionalmente y convertir cualquier pausa en un momento más fresco"},
 {id:"listo",poster:"assets/covers/listo.webp",brand:"LiSTO! Market",type:"redes",color:"#f97316",tagline:"Soluciones al instante",cover:null,preview:[],slides:[],drive:"",format:"video",
  idea:"LiSTO! Market, el minimarket de las soluciones al instante.",target:"Por publicar",goal:"Por publicar"},
 {id:"onura",poster:"assets/covers/onura.webp",brand:"onura",type:"redes",color:"#1f6bff",tagline:"¡Pago exitoso!",cover:null,preview:[],slides:[],drive:"",format:"video",
  idea:"onura, la app para pagar desde el celular en segundos.",target:"Por publicar",goal:"Por publicar"},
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
   past:{ciclo:"Ciclo anterior",titulo:"Copia Cena",formato:"Cortometraje",rol:"Productor",historia:"Grabamos de 6 de la tarde a 6 de la mañana, doce horas seguidas de madrugada. Como productor, mi trabajo era que nada se detuviera: horarios, locación, equipo y hasta el café para aguantar. Esa noche aprendí que producir es sostener al equipo cuando el cansancio aprieta."}},
 {name:"Julio Ortega",full:"Julio Cesar Luis Ortega Pinedo",role:"Dirección de arte",photo:"julio",cname:"Verde salvia",emo:"Armonía",why:"El verde transmite equilibrio y frescura: el orden visual detrás de cada escena.",c:"var(--sage)",bio:"Construye el mundo visual: color, escenografía, vestuario y piezas gráficas.",project:"chifle",did:"Dirección de arte",
   past:{ejemplo:true,ciclo:"Ciclo anterior",titulo:"Campaña de moda",formato:"Fotografía y video",rol:"Director de arte",historia:"Construí el mundo visual desde cero: paleta, vestuario y escenografía con presupuesto mínimo. Aprendí que el arte no se nota cuando está bien hecho, solo se siente."}},
 {name:"Gustavo Rivera",full:"Gustavo Jesus Rivera Valero",role:"Sonidista",photo:"gustavo",cname:"Coral",emo:"Ritmo",why:"El coral es pasión e intensidad: el pulso que el sonido le da a cada pieza.",c:"var(--coral)",bio:"Hace que las marcas se escuchen: grabación, efectos, música y mezcla.",project:"inka",did:"Diseño sonoro y mezcla",
   past:{ejemplo:true,ciclo:"Ciclo anterior",titulo:"Radioteatro",formato:"Pieza sonora",rol:"Sonidista",historia:"Sin imágenes, todo dependía del sonido. Grabé pasos, puertas y lluvia con objetos de casa. Desde ese proyecto sé que un buen efecto puede contar más que una escena entera."}},
 {name:"Valery Valdivia",full:"Valery Siulen Valdivia Navarro",role:"Productora",photo:"valery",cname:"Durazno",emo:"Calidez",why:"El durazno comunica cercanía y confianza: la que sostiene al equipo de principio a fin.",c:"var(--peach)",bio:"Convierte la idea en un plan posible: presupuesto, locaciones y tiempos.",project:"pilsen",did:"Producción y presupuesto",
   past:{ejemplo:true,ciclo:"Ciclo anterior",titulo:"Spot institucional",formato:"Spot publicitario",rol:"Productora",historia:"Coordiné locaciones, permisos y horarios de ocho personas en una semana. Nada salió como el plan inicial, y aun así entregamos a tiempo. Producir es resolver antes de que alguien note el problema."}},
];

/* ===== PRÁCTICAS ===== */
const PRACTICES=[
 {n:"01",title:"Identidad de la agencia",desc:"Nombre, logotipo, misión, visión y equipo de Demure Studio.",p:100,c:"var(--pink)",img:[1,2,3,4,5]},
 {n:"02",title:"Cuñas radiales",desc:"Pilsen, Rappi e Inka Chips: insight, guion, avance de la cuña y presupuesto.",p:80,c:"var(--blue)",img:[9,18,27,15,24,33]},
 {n:"03",title:"Spot Casino Sabor Café",desc:"Guion literario, guion técnico, storyboard y presupuesto.",p:75,c:"var(--yellow)",img:[37,45,48,49,50]},
 {n:"04",title:"Spots para redes sociales",desc:"Chifle Acevichado, Balboni y Hey Fit: concepto, storyline y storyboard.",p:60,c:"var(--sage)",img:[57,66,68,69,76,77]},
];
const BTS=[
 {src:"assets/team/daniel.webp",alt:"En el set de grabación",cap:"En el set"},
 {src:S(49),alt:"Storyboard Casino",cap:"Casino · Storyboard"},
 {src:S(48),alt:"Guion técnico Casino",cap:"Casino · Guion técnico"},
 {src:S(69),alt:"Storyboard Balboni",cap:"Balboni · Storyboard"},
 {src:S(77),alt:"Storyboard Hey Fit",cap:"Hey Fit · Storyboard"},
 {src:S(76),alt:"Guion técnico Hey Fit",cap:"Hey Fit · Guion técnico"},
 {src:S(14),alt:"Sinopsis Pilsen",cap:"Pilsen · Sinopsis"},
 {src:S(23),alt:"Sinopsis Rappi",cap:"Rappi · Sinopsis"},
 {src:S(32),alt:"Sinopsis Inka Chips",cap:"Inka Chips · Sinopsis"},
 {src:S(57),alt:"Proceso Chifle Acevichado",cap:"Chifle · Idea creativa"},
];


/* Marcas con las que trabajamos (logos en assets/logos/<id>.webp). El "+N" de la web se calcula de esta lista. */
const BRANDS=["pilsen","rappi","inka","casino","listo","chifle","balboni","heyfit","onura"];
const BRAND_NAMES={pilsen:"Pilsen Callao",rappi:"Rappi",inka:"Inka Chips",casino:"Casino",listo:"LiSTO!",chifle:"Chifle Acevichado",balboni:"Balboni",heyfit:"Hey Fit Soda",onura:"onura."};
