/* Vistas del portfolio. Cada página (index, programacion, game-design, arte) carga los mismos datos (data.js)
   y esta tabla decide qué muestra: proyectos y orden, habilidades, textos del inicio y datos del CV.
   Para sumar o quitar un proyecto de una vista, editar su lista "ids". */
const COURSES = {
  es:["Introducción a la Programación","Arquitectura de Computadores y Sistemas Operativos","Desarrollo de Juegos en Tiempo Real","Paradigmas de Programación","Estructura de Datos","Programación de Sistemas de Juego","Desarrollo Avanzado de Videojuegos","Inteligencia Artificial","Optimización de Videojuegos","Programación Gráfica","Juegos en Red"],
  en:["Introduction to Programming","Computer Architecture and Operating Systems","Real-Time Game Development","Programming Paradigms","Data Structures","Game Systems Programming","Advanced Game Development","Artificial Intelligence","Game Optimization","Graphics Programming","Networked Games"]
};
const VIEWS = {
  todo: {},
  programacion: {
    ids:["futbol","barq","golf","rio","biombo","ateles"], feature:"futbol",
    skills:["prog","web","systems"], courses:true, pdf:"Programacion",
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
      es:{role:"Programación · Gameplay, sistemas y web", summary:"Estudiante de la Licenciatura en Desarrollo de Videojuegos en UADE (desde marzo de 2024). 6 proyectos con código propio en Unity, Ren'Py y web, en equipo y en solitario. Programé en C# y C++.", skills:"C# · C++ · Unity · Unreal Engine 5 · Ren'Py · Desarrollo web · Diseño de sistemas · Documentación"},
      en:{role:"Programming · Gameplay, systems and web", summary:"Student of the Bachelor's in Video Game Development at UADE (since March 2024). 6 projects with my own code in Unity, Ren'Py and web, in teams and solo. I've programmed in C# and C++.", skills:"C# · C++ · Unity · Unreal Engine 5 · Ren'Py · Web development · Systems design · Documentation"}
    }
  },
  "game-design": {
    ids:["dlti","radio","ml","asc","rio","barq","futbol","golf","biombo","ateles"], feature:"radio",
    skills:["systems","level","feel","narrative","production","loc"], pdf:"GameDesign"
  },
  arte: {
    ids:["asc","ateles","barq","futbol"], feature:"asc",
    skills:["art"], pdf:"Arte", gallery:true,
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
const ART = [
  {type:"img",src:"assets/arte/figura-sombra.jpg",cat:{es:"Render 3D · Blender",en:"3D render · Blender"}},
  {type:"img",src:"assets/arte/figura-detalle.jpg",cat:{es:"Render 3D · Blender",en:"3D render · Blender"}},
  {type:"img",src:"assets/arte/mar.jpg",cat:{es:"Render 3D · Blender",en:"3D render · Blender"}},
  {type:"img",src:"assets/arte/rey-ajedrez.jpg",cat:{es:"Modelado 3D · Blender",en:"3D modeling · Blender"}},
  {type:"video",src:"assets/arte/personaje.mp4",poster:"assets/arte/personaje.jpg",cat:{es:"Animación de personaje",en:"Character animation"}},
  {type:"video",src:"assets/arte/pelota-plus.mp4",poster:"assets/arte/pelota-plus.jpg",cat:{es:"Animación · Pelota Plus",en:"Animation · Pelota Plus"}},
  {type:"video",src:"assets/arte/escena-completa.mp4",poster:"assets/arte/escena-completa.jpg",cat:{es:"Animación · escena completa",en:"Animation · full scene"}},
  {type:"img",src:"assets/arte/dragon.jpg",cat:{es:"Dibujo digital",en:"Digital drawing"}},
  {type:"img",src:"assets/arte/freddy.jpg",cat:{es:"Dibujo digital",en:"Digital drawing"}},
  {type:"img",src:"assets/arte/bosque.jpg",cat:{es:"Fondo 2D en capas",en:"Layered 2D background"}},
  {type:"img",src:"assets/arte/ascensum-titulo.jpg",cat:{es:"Ascensum · diseño gráfico",en:"Ascensum · graphic design"}},
  {type:"img",src:"assets/arte/ascensum-icono.jpg",cat:{es:"Ascensum · ícono",en:"Ascensum · icon"}}
];
