/* Vistas del portfolio. Cada página (index, programacion, game-design, arte) carga los mismos datos (data.js)
   y esta tabla decide qué muestra: proyectos y orden, habilidades, textos del inicio y datos del CV.
   Para sumar o quitar un proyecto de una vista, editar su lista "ids". */
const COURSES = {
  prog:{es:["Introducción a la Programación","Arquitectura de Computadores y Sistemas Operativos","Desarrollo de Juegos en Tiempo Real","Física de Objetos y Personajes","Paradigmas de Programación","Estructura de Datos","Programación de Sistemas de Juego","Desarrollo Avanzado de Videojuegos","Inteligencia Artificial","Optimización de Videojuegos","Programación Gráfica","Juegos en Red"],
        en:["Introduction to Programming","Computer Architecture and Operating Systems","Real-Time Game Development","Physics of Objects and Characters","Programming Paradigms","Data Structures","Game Systems Programming","Advanced Game Development","Artificial Intelligence","Game Optimization","Graphics Programming","Networked Games"]},
  gd:{es:["Introducción al Diseño de Videojuegos","Culturas Lúdicas","Diseño de Videojuegos","Guión y Narrativa","Control de Calidad en Juegos","Diseño de Niveles","Producción de Videojuegos","Diseño de Sistemas de Juego","Diseño de Niveles II","Seminario de Integración","Métricas de Videojuegos"],
      en:["Introduction to Game Design","Play Cultures","Game Design","Script and Narrative","Game Quality Assurance","Level Design","Game Production","Game Systems Design","Level Design II","Integration Seminar","Game Metrics"]},
  arte:{es:["Arte Digital 2D","Arte Digital 3D","Animación 2D y 3D","Diseño de Interfaces y UX"],
        en:["2D Digital Art","3D Digital Art","2D and 3D Animation","Interface Design and UX"]}
};
const COURSE_H = {prog:"crs.h", gd:"crs.gd", arte:"crs.arte"};
/* Áreas de la página: qué sé y qué hice. "ids" = proyectos que se listan, "chips" = herramientas o habilidades. */
const AREAS = {
  gd:{ title:{es:"Game Design",en:"Game Design"}, anchor:"area-gd",
    intro:{es:"Es mi rol principal. Diseño sistemas, niveles y narrativa para que el jugador entienda las reglas jugando. Lideré producción y diseño en Ascensum y fui Lead Game Designer en Don't Let Them In.",
           en:"This is my main role. I design systems, levels and narrative so players learn the rules by playing. I led production and design on Ascensum and was Lead Game Designer on Don't Let Them In."},
    ids:["dlti","radio","ml","asc","rio","barq","futbol","golf","biombo","ateles"], principles:true,
    chips:{skills:["systems","level","feel","narrative","production","loc"]} },
  prog:{ title:{es:"Programación",en:"Programming"}, anchor:"area-prog",
    intro:{es:"Programo en C# y C++ (Unity y Unreal Engine 5), Ren'Py y web. Hice el código de juegos en solitario y en equipo, desde un juego de terror para navegador hasta una web de juegos diarios de fútbol.",
           en:"I program in C# and C++ (Unity and Unreal Engine 5), Ren'Py and web. I wrote the code of games solo and in teams, from a browser horror game to a daily football games website."},
    ids:["futbol","barq","golf","rio","biombo","ateles","asc","radio"],
    chips:{list:{es:["C#","C++","Unity","Unreal Engine 5","Ren'Py","Desarrollo web","Diseño de sistemas"],en:["C#","C++","Unity","Unreal Engine 5","Ren'Py","Web development","Systems design"]}} },
  arte:{ title:{es:"Arte",en:"Art"}, anchor:"area-arte",
    intro:{es:"Modelado y animación 3D en Blender, animación en After Effects, dibujo digital 2D en Photoshop e Illustrator y diseño en Canva. También hice el arte de varios proyectos de juego.",
           en:"3D modeling and animation in Blender, animation in After Effects, 2D digital drawing in Photoshop and Illustrator and design in Canva. I also made the art for several game projects."},
    ids:["asc","ateles","biombo","ml","radio","dlti","barq","rio","futbol","golf"], preview:true,
    chips:{list:{es:["Blender","After Effects","Photoshop","Illustrator","Canva"],en:["Blender","After Effects","Photoshop","Illustrator","Canva"]}} }
};
const VIEWS = {
  todo: {areas:["gd","prog","arte"], courses:["gd","prog","arte"]},
  programacion: {
    ids:["futbol","barq","golf","rio","biombo","ateles","asc","radio"], feature:"futbol",
    skills:["prog","web","systems"], areas:["prog"], courses:["prog"], pdf:"Programacion",
    t:{
      es:{"hero.role":"Programación","hero.rolesub":"· gameplay, sistemas y web",
          "hero.lede":"Estudio Desarrollo de Videojuegos en <strong>UADE</strong>. <strong>{n} proyectos</strong> con código propio en Unity, Ren'Py y web.",
          "s5.sub":"Busco sumarme a un equipo como programador."},
      en:{"hero.role":"Programming","hero.rolesub":"· gameplay, systems and web",
          "hero.lede":"Video Game Development student at <strong>UADE</strong>. <strong>{n} projects</strong> with my own code in Unity, Ren'Py and web.",
          "s5.sub":"Looking to join a team as a programmer."}
    },
    cv:{
      noHighlights:true,
      es:{role:"Programación · Gameplay, sistemas y web", summary:"Estudiante de la Licenciatura en Desarrollo de Videojuegos en UADE (desde marzo de 2024). 8 proyectos con código propio en Unity, Ren'Py y web, en equipo y en solitario. Programé en C# y C++.", skills:"C# · C++ · Unity · Unreal Engine 5 · Ren'Py · Desarrollo web · Diseño de sistemas · Documentación"},
      en:{role:"Programming · Gameplay, systems and web", summary:"Student of the Bachelor's in Video Game Development at UADE (since March 2024). 8 projects with my own code in Unity, Ren'Py and web, in teams and solo. I've programmed in C# and C++.", skills:"C# · C++ · Unity · Unreal Engine 5 · Ren'Py · Web development · Systems design · Documentation"}
    }
  },
  "game-design": {
    ids:["dlti","radio","ml","asc","rio","barq","futbol","golf","biombo","ateles"], feature:"radio",
    skills:["systems","level","feel","narrative","production","loc"], areas:["gd"], courses:["gd"], pdf:"GameDesign"
  },
  arte: {
    ids:["asc","ateles","biombo","ml","radio","dlti","barq","rio","futbol","golf"], feature:"asc",
    skills:["art"], areas:["arte"], courses:["arte"], pdf:"Arte", gallery:true,
    tools:[
      {es:"Blender · modelado y animación 3D",en:"Blender · 3D modeling and animation"},
      {es:"After Effects · animación",en:"After Effects · animation"},
      {es:"Photoshop e Illustrator · dibujo",en:"Photoshop and Illustrator · drawing"},
      {es:"Canva · diseño",en:"Canva · design"}
    ],
    t:{
      es:{"hero.role":"Arte","hero.rolesub":"· 3D, animación, dibujo y diseño",
          "hero.lede":"Modelado y animación en Blender, animación en After Effects, dibujo en Photoshop e Illustrator y diseño en Canva. Estudio Desarrollo de Videojuegos en <strong>UADE</strong>.",
          "fact.1":"piezas","fact.2":"proyectos de juego con arte","s5.sub":"Busco sumarme a un equipo."},
      en:{"hero.role":"Art","hero.rolesub":"· 3D, animation, drawing and design",
          "hero.lede":"Modeling and animation in Blender, animation in After Effects, drawing in Photoshop and Illustrator and design in Canva. Video Game Development student at <strong>UADE</strong>.",
          "fact.1":"pieces","fact.2":"game projects with art","s5.sub":"Looking to join a team."}
    },
    cv:{
      noHighlights:true,
      es:{role:"Arte · 3D, animación, dibujo y diseño",
          summary:"Estudiante de la Licenciatura en Desarrollo de Videojuegos en UADE (desde marzo de 2024). Modelado y animación 3D en Blender, animación en After Effects, dibujo en Photoshop e Illustrator y diseño en Canva. Hice el arte de proyectos de juego de la carrera.",
          skills:"Modelado 3D · Animación 3D · Animación · Dibujo digital · Diseño gráfico · Arte 2D",
          tools:"Blender · After Effects · Photoshop · Illustrator · Canva"},
      en:{role:"Art · 3D, animation, drawing and design",
          summary:"Student of the Bachelor's in Video Game Development at UADE (since March 2024). 3D modeling and animation in Blender, animation in After Effects, drawing in Photoshop and Illustrator and design in Canva. I did the art for game projects at university.",
          skills:"3D modeling · 3D animation · Animation · Digital drawing · Graphic design · 2D art",
          tools:"Blender · After Effects · Photoshop · Illustrator · Canva"}
    }
  }
};

/* Galería de la vista Arte. Para sumar una pieza: copiar el archivo a assets/arte/ y agregar una línea acá.
   type "img" (src) o "video" (src + poster). */
const ART_GROUPS = [
  {id:"cofre",t:{es:"Cofre",en:"Chest"},d:{es:"Arte 3D · parcial final. Modelado, texturas y render en Blender.",en:"3D Art · final project. Modeling, texturing and rendering in Blender."}},
  {id:"cabin",t:{es:"Cabin in the Woods",en:"Cabin in the Woods"},d:{es:"Proyecto de práctica en Blender. Mi parte favorita: los reflejos en el agua.",en:"Blender practice project. My favourite part: the reflections on the water."}},
  {id:"casa",t:{es:"Casa Inquietante",en:"Haunted House"},d:{es:"Arte 3D · primer parcial.",en:"3D Art · midterm 1."}},
  {id:"promo",t:{es:"Arte promocional de mis proyectos",en:"Promotional art for my projects"},d:{es:"Portadas, pósters, pantallas de título e íconos.",en:"Covers, posters, title screens and icons."}},
  {id:"blender",t:{es:"Blender y animación",en:"Blender and animation"},d:{es:"Modelado, renders y animaciones.",en:"Modeling, renders and animations."}},
  {id:"dibujo",t:{es:"Dibujo digital y diseño",en:"Digital drawing and design"},d:{es:"Fan arts en Photoshop y un fondo hecho en Canva.",en:"Fan art in Photoshop and a background made in Canva."}}
];
const ART = [
  {type:"img",src:"assets/arte/cofre-09.jpg",cat:{es:"Cofre · Arte 3D, parcial final",en:"Chest · 3D Art, final project"},g:"cofre"},
  {type:"video",src:"assets/arte/cofre-360-escenario.mp4",poster:"assets/arte/cofre-360-escenario.jpg",cat:{es:"Cofre · escenario, giro 360°",en:"Chest · scene, 360° turn"},g:"cofre"},
  {type:"video",src:"assets/arte/cofre-360-01.mp4",poster:"assets/arte/cofre-360-01.jpg",cat:{es:"Cofre · giro 360°",en:"Chest · 360° turn"},g:"cofre"},
  {type:"video",src:"assets/arte/cofre-360-02.mp4",poster:"assets/arte/cofre-360-02.jpg",cat:{es:"Cofre · giro 360°, detalle",en:"Chest · 360° turn, detail"},g:"cofre"},
  {type:"img",src:"assets/arte/cofre-01.jpg",cat:{es:"Cofre · Arte 3D, parcial final",en:"Chest · 3D Art, final project"},g:"cofre"},
  {type:"img",src:"assets/arte/cofre-03.jpg",cat:{es:"Cofre · Arte 3D, parcial final",en:"Chest · 3D Art, final project"},g:"cofre"},
  {type:"img",src:"assets/arte/cofre-04.jpg",cat:{es:"Cofre · Arte 3D, parcial final",en:"Chest · 3D Art, final project"},g:"cofre"},
  {type:"img",src:"assets/arte/cofre-05.jpg",cat:{es:"Cofre · Arte 3D, parcial final",en:"Chest · 3D Art, final project"},g:"cofre"},
  {type:"img",src:"assets/arte/cofre-02.jpg",cat:{es:"Cofre · Arte 3D, parcial final",en:"Chest · 3D Art, final project"},g:"cofre"},
  {type:"img",src:"assets/arte/cofre-06.jpg",cat:{es:"Cofre · Arte 3D, parcial final",en:"Chest · 3D Art, final project"},g:"cofre"},
  {type:"img",src:"assets/arte/cofre-07.jpg",cat:{es:"Cofre · Arte 3D, parcial final",en:"Chest · 3D Art, final project"},g:"cofre"},
  {type:"img",src:"assets/arte/cofre-08.jpg",cat:{es:"Cofre · Arte 3D, parcial final",en:"Chest · 3D Art, final project"},g:"cofre"},
  {type:"img",src:"assets/arte/cabin-08.jpg",cat:{es:"Cabin in the Woods · proyecto de práctica en Blender",en:"Cabin in the Woods · Blender practice project"},g:"cabin"},
  {type:"img",src:"assets/arte/cabin-10.jpg",cat:{es:"Cabin in the Woods · proyecto de práctica en Blender",en:"Cabin in the Woods · Blender practice project"},g:"cabin"},
  {type:"img",src:"assets/arte/cabin-14.jpg",cat:{es:"Cabin in the Woods · proyecto de práctica en Blender",en:"Cabin in the Woods · Blender practice project"},g:"cabin"},
  {type:"img",src:"assets/arte/cabin-09.jpg",cat:{es:"Cabin in the Woods · proyecto de práctica en Blender",en:"Cabin in the Woods · Blender practice project"},g:"cabin"},
  {type:"img",src:"assets/arte/cabin-11.jpg",cat:{es:"Cabin in the Woods · proyecto de práctica en Blender",en:"Cabin in the Woods · Blender practice project"},g:"cabin"},
  {type:"img",src:"assets/arte/cabin-13.jpg",cat:{es:"Cabin in the Woods · proyecto de práctica en Blender",en:"Cabin in the Woods · Blender practice project"},g:"cabin"},
  {type:"img",src:"assets/arte/cabin-16.jpg",cat:{es:"Cabin in the Woods · proyecto de práctica en Blender",en:"Cabin in the Woods · Blender practice project"},g:"cabin"},
  {type:"img",src:"assets/arte/cabin-03.jpg",cat:{es:"Cabin in the Woods · proyecto de práctica en Blender",en:"Cabin in the Woods · Blender practice project"},g:"cabin"},
  {type:"img",src:"assets/arte/cabin-06.jpg",cat:{es:"Cabin in the Woods · proyecto de práctica en Blender",en:"Cabin in the Woods · Blender practice project"},g:"cabin"},
  {type:"img",src:"assets/arte/cabin-07.jpg",cat:{es:"Cabin in the Woods · proyecto de práctica en Blender",en:"Cabin in the Woods · Blender practice project"},g:"cabin"},
  {type:"img",src:"assets/arte/casa-03.jpg",cat:{es:"Casa Inquietante · Arte 3D, 1.er parcial",en:"Haunted House · 3D Art, midterm 1"},g:"casa"},
  {type:"img",src:"assets/arte/casa-04.jpg",cat:{es:"Casa Inquietante · Arte 3D, 1.er parcial",en:"Haunted House · 3D Art, midterm 1"},g:"casa"},
  {type:"img",src:"assets/arte/casa-05.jpg",cat:{es:"Casa Inquietante · Arte 3D, 1.er parcial",en:"Haunted House · 3D Art, midterm 1"},g:"casa"},
  {type:"img",src:"assets/arte/casa-07.jpg",cat:{es:"Casa Inquietante · Arte 3D, 1.er parcial",en:"Haunted House · 3D Art, midterm 1"},g:"casa"},
  {type:"img",src:"assets/arte/casa-08.jpg",cat:{es:"Casa Inquietante · Arte 3D, 1.er parcial",en:"Haunted House · 3D Art, midterm 1"},g:"casa"},
  {type:"img",src:"assets/arte/casa-10.jpg",cat:{es:"Casa Inquietante · Arte 3D, 1.er parcial",en:"Haunted House · 3D Art, midterm 1"},g:"casa"},
  {type:"img",src:"assets/arte/casa-11.jpg",cat:{es:"Casa Inquietante · Arte 3D, 1.er parcial",en:"Haunted House · 3D Art, midterm 1"},g:"casa"},
  {type:"img",src:"assets/arte/casa-01.jpg",cat:{es:"Casa Inquietante · Arte 3D, 1.er parcial",en:"Haunted House · 3D Art, midterm 1"},g:"casa"},
  {type:"img",src:"assets/arte/ascensum-titulo.jpg",cat:{es:"Ascensum · diseño gráfico",en:"Ascensum · graphic design"},g:"promo"},
  {type:"img",src:"assets/arte/ascensum-icono.jpg",cat:{es:"Ascensum · ícono",en:"Ascensum · icon"},g:"promo"},
  {type:"img",src:"assets/arte/radio-poster.jpg",cat:{es:"Póster · Radio On Air",en:"Poster · Radio On Air"},g:"promo"},
  {type:"img",src:"assets/arte/ateles-poster.jpg",cat:{es:"Portada · Ateles",en:"Cover · Ateles"},g:"promo"},
  {type:"img",src:"assets/arte/radio-poster-rojo.jpg",cat:{es:"Póster, versión roja · Radio On Air",en:"Poster, red version · Radio On Air"},g:"promo"},
  {type:"img",src:"assets/arte/ml-titulo.jpg",cat:{es:"Pantalla de título · Machine Learning",en:"Title screen · Machine Learning"},g:"promo"},
  {type:"img",src:"assets/arte/barq-titulo.jpg",cat:{es:"Pantalla de título · La Bitácora del Barquero",en:"Title screen · La Bitácora del Barquero"},g:"promo"},
  {type:"img",src:"assets/arte/rio-titulo.jpg",cat:{es:"Pantalla de título · Lo que queda del río",en:"Title screen · Lo que queda del río"},g:"promo"},
  {type:"img",src:"assets/arte/dlti-cabana.jpg",cat:{es:"Portada con título · Don't Let Them In",en:"Cover with title · Don't Let Them In"},g:"promo"},
  {type:"img",src:"assets/arte/dlti-titulo.jpg",cat:{es:"Logo · Don't Let Them In",en:"Logo · Don't Let Them In"},g:"promo"},
  {type:"img",src:"assets/arte/dlti-icono.jpg",cat:{es:"Ícono · Don't Let Them In",en:"Icon · Don't Let Them In"},g:"promo"},
  {type:"img",src:"assets/arte/ascensum-logo.jpg",cat:{es:"Logo · Ascensum",en:"Logo · Ascensum"},g:"promo"},
  {type:"img",src:"assets/arte/dlti-portada.jpg",cat:{es:"Portada · Don't Let Them In",en:"Cover · Don't Let Them In"},g:"promo"},
  {type:"img",src:"assets/arte/asc-gameplay.jpg",cat:{es:"Ascensum · captura editada en Canva",en:"Ascensum · screenshot edited in Canva"},g:"promo"},
  {type:"img",src:"assets/arte/figura-sombra.jpg",cat:{es:"Render 3D · Blender",en:"3D render · Blender"},g:"blender"},
  {type:"img",src:"assets/arte/figura-detalle.jpg",cat:{es:"Render 3D · Blender",en:"3D render · Blender"},g:"blender"},
  {type:"img",src:"assets/arte/mar.jpg",cat:{es:"Render 3D · Blender",en:"3D render · Blender"},g:"blender"},
  {type:"img",src:"assets/arte/rey-ajedrez.jpg",cat:{es:"Modelado 3D · Blender",en:"3D modeling · Blender"},g:"blender"},
  {type:"video",src:"assets/arte/personaje.mp4",poster:"assets/arte/personaje.jpg",cat:{es:"Animación de personaje",en:"Character animation"},g:"blender"},
  {type:"video",src:"assets/arte/pelota-plus.mp4",poster:"assets/arte/pelota-plus.jpg",cat:{es:"Animación · Pelota Plus",en:"Animation · Pelota Plus"},g:"blender"},
  {type:"video",src:"assets/arte/escena-completa.mp4",poster:"assets/arte/escena-completa.jpg",cat:{es:"Animación · escena completa",en:"Animation · full scene"},g:"blender"},
  {type:"img",src:"assets/arte/personaje-scifi.jpg",cat:{es:"Personaje sci-fi · materia de Animación",en:"Sci-fi character · Animation course"},g:"blender"},
  {type:"img",src:"assets/arte/ajedrez-1.jpg",cat:{es:"Render 3D · ajedrez · Blender",en:"3D render · chess set · Blender"},g:"blender"},
  {type:"img",src:"assets/arte/ajedrez-2.jpg",cat:{es:"Modelado 3D · ajedrez · Blender",en:"3D modeling · chess set · Blender"},g:"blender"},
  {type:"img",src:"assets/arte/dragon.jpg",cat:{es:"Fan art · Tormenta · Photoshop",en:"Fan art · Stormfly · Photoshop"},g:"dibujo"},
  {type:"img",src:"assets/arte/freddy.jpg",cat:{es:"Fan art · Freddy · Photoshop",en:"Fan art · Freddy · Photoshop"},g:"dibujo"},
  {type:"img",src:"assets/arte/bosque.jpg",cat:{es:"Fondo para Ateles · Canva",en:"Background for Ateles · Canva"},g:"dibujo"}
];
