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
  gd:{ title:{es:"Game Design",en:"Game Design"}, anchor:"area-gd", docs:true,
    intro:{es:"Es mi rol principal. Diseño sistemas, niveles y narrativa para que el jugador entienda las reglas jugando. Lideré producción y diseño en Ascensum y fui Lead Game Designer en Don't Let Them In.",
           en:"This is my main role. I design systems, levels and narrative so players learn the rules by playing. I led production and design on Ascensum and was Lead Game Designer on Don't Let Them In."},
    ids:["dlti","radio","ml","asc","rio","barq","borrador","futbol","golf","biombo","ateles"], principles:true,
    chips:{skills:["systems","level","feel","narrative","production","loc"]} },
  prog:{ title:{es:"Programación",en:"Programming"}, anchor:"area-prog",
    intro:{es:"Programo en C# y C++ (Unity y Unreal Engine 5), Ren'Py y web. Hice el código de juegos en solitario y en equipo, desde un juego de terror para navegador hasta una web de juegos diarios de fútbol.",
           en:"I program in C# and C++ (Unity and Unreal Engine 5), Ren'Py and web. I wrote the code of games solo and in teams, from a browser horror game to a daily football games website."},
    ids:["futbol","barq","borrador","golf","rio","biombo","ateles","asc","radio"],
    chips:{list:{es:["C#","C++","Unity","Unreal Engine 5","Ren'Py","Desarrollo web","Diseño de sistemas"],en:["C#","C++","Unity","Unreal Engine 5","Ren'Py","Web development","Systems design"]}} },
  soft:{ title:{es:"Sistemas y web",en:"Systems and web"}, anchor:"area-soft",
    intro:{es:"Programo el código de mis proyectos: reglas, progreso y economía de juego, y productos web que se usan desde el navegador. Trabajé en solitario y en equipos de hasta 8 personas, con C#, JavaScript y Unity.",
           en:"I write the code of my projects: game rules, progression and economy, and web products that run in the browser. I worked solo and in teams of up to 8 people, with C#, JavaScript and Unity."},
    ids:["futbol","borrador","barq","rio","asc","radio","golf","ateles","biombo"],
    chips:{list:{es:["C#","JavaScript","Unity","Desarrollo web","Diseño de sistemas","Documentación","C++","Unreal Engine 5","Ren'Py","Construct"],en:["C#","JavaScript","Unity","Web development","Systems design","Documentation","C++","Unreal Engine 5","Ren'Py","Construct"]}} },
  arte:{ title:{es:"Arte",en:"Art"}, anchor:"area-arte",
    intro:{es:"Modelado y animación 3D en Blender, animación en After Effects, dibujo digital 2D en Photoshop e Illustrator y diseño en Canva. También hice el arte de varios proyectos de juego.",
           en:"3D modeling and animation in Blender, animation in After Effects, 2D digital drawing in Photoshop and Illustrator and design in Canva. I also made the art for several game projects."},
    ids:["asc","ateles","biombo","ml","radio","dlti","barq","rio","futbol","golf"], preview:true,
    chips:{list:{es:["Blender","After Effects","Photoshop","Illustrator","Canva"],en:["Blender","After Effects","Photoshop","Illustrator","Canva"]}} }
};
const VIEWS = {
  todo: {areas:["gd","prog","arte"], courses:["gd","prog","arte"]},
  programacion: {
    ids:["futbol","barq","borrador","golf","rio","biombo","ateles","asc","radio"], feature:"futbol",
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
      es:{role:"Programación · Gameplay, sistemas y web", summary:"Estudiante de la Licenciatura en Desarrollo de Videojuegos en UADE (desde marzo de 2024). 9 proyectos con código propio en Unity, Ren'Py y web, en equipo y en solitario. Programé en C# y C++.", skills:"C# · C++ · Unity · Unreal Engine 5 · Ren'Py · Desarrollo web · Diseño de sistemas · Documentación"},
      en:{role:"Programming · Gameplay, systems and web", summary:"Student of the Bachelor's in Video Game Development at UADE (since March 2024). 9 projects with my own code in Unity, Ren'Py and web, in teams and solo. I've programmed in C# and C++.", skills:"C# · C++ · Unity · Unreal Engine 5 · Ren'Py · Web development · Systems design · Documentation"}
    }
  },
  software: {
    ids:["futbol","borrador","barq","rio","asc","radio","golf","ateles","biombo"], feature:"futbol",
    skills:["prog","web","systems"], areas:["soft"], courses:["prog"], pdf:"Software", offer:true,
    t:{
      es:{"hero.role":"Desarrollador de software","hero.rolesub":"· Sistemas y web",
          "hero.lede":"Sistemas con reglas, progreso y usuarios. Estudio Desarrollo de Videojuegos en <strong>UADE</strong>. <strong>{n} proyectos</strong> con código propio, {play} jugables en el navegador.",
          "fact.2":"jugables en el navegador","s5.sub":"Escribime y vemos qué necesita tu negocio."},
      en:{"hero.role":"Software developer","hero.rolesub":"· Systems and web",
          "hero.lede":"Systems with rules, progression and users. Video Game Development student at <strong>UADE</strong>. <strong>{n} projects</strong> with my own code, {play} playable in the browser.",
          "fact.2":"playable in the browser","s5.sub":"Write to me and let's see what your business needs."}
    },
    cv:{
      noHighlights:true,
      es:{role:"Desarrollador de software · Sistemas y web", summary:"Estudiante de la Licenciatura en Desarrollo de Videojuegos en UADE (desde marzo de 2024). 9 proyectos con código propio, en solitario y en equipos de hasta 8 personas, {play} jugables en el navegador. Sistemas con reglas, progreso y usuarios.",
          skills:"C# · JavaScript · Desarrollo web · Unity · C++ (materias de la carrera) · Diseño de sistemas · Reglas de negocio · Documentación · Localización · Trabajo en equipo",
          tools:"Unity · Unreal Engine 5 · Ren'Py · Construct · HTML5 Canvas · itch.io"},
      en:{role:"Software developer · Systems and web", summary:"Student of the Bachelor's in Video Game Development at UADE (since March 2024). 9 projects with my own code, solo and in teams of up to 8 people, {play} playable in the browser. Systems with rules, progression and users.",
          skills:"C# · JavaScript · Web development · Unity · C++ (university courses) · Systems design · Business rules · Documentation · Localization · Teamwork",
          tools:"Unity · Unreal Engine 5 · Ren'Py · Construct · HTML5 Canvas · itch.io"},
      proj:{
        futbol:{es:["Diseño y desarrollo completo · En solitario · Web · En desarrollo","Plataforma web con más de 13 juegos diarios de fútbol, duelos 1 vs 1, modo carrera y modo DT, en español, portugués e inglés. Sistemas de retención: ligas semanales, álbum de figuritas, tienda y reputación. Se juega en el navegador."],
                en:["Full design and development · Solo · Web · In development","Web platform with 13+ daily football games, 1v1 duels, career and manager modes, in Spanish, Portuguese and English. Retention systems: weekly leagues, sticker album, shop and reputation. Plays in the browser."]},
        borrador:{es:["Diseño y programación · En solitario · HTML5 Canvas + JavaScript · En desarrollo","Plataformas de precisión de 48 páginas en 8 mundos, programado sin motores ni librerías. Demo gratis jugable en el navegador; juego completo el 5 de enero de 2027."],
                  en:["Design and programming · Solo · HTML5 Canvas + JavaScript · In development","Precision platformer with 48 pages across 8 worlds, built with no engines or libraries. Free demo playable in the browser; full game on January 5, 2027."]},
        barq:{es:["Diseño, programación y arte · En solitario · Unity (WebGL) · Game jam 2026","Horror en primera persona para la jam Month of Horror #3: ocho reglas, cinco noches y recursos limitados. Jugable en el navegador."],
              en:["Design, programming and art · Solo · Unity (WebGL) · Game jam 2026","First-person horror for the Month of Horror #3 jam: eight rules, five nights and limited resources. Playable in the browser."]},
        rio:{es:["Diseño, programación y arte · Equipo de 3 · Unity (WebGL) · Game jam 2026","Simulación narrativa para la jam Liberen el Paraná: pescar, vender y elegir qué gastos pagar mientras el río se apaga. Jugable en el navegador."],
             en:["Design, programming and art · Team of 3 · Unity (WebGL) · Game jam 2026","Narrative sim for the Liberen el Paraná jam: fish, sell and choose which expenses to pay as the river fades. Playable in the browser."]},
        asc:{es:["Producción, diseño, arte y programación · Equipo de 3 · Unity · 2025 – actualidad","Plataformas 2D cooperativo local: salto variable, wall-jump, contador de muertes por jugador, soporte de mando y localización a 5 idiomas. Jugable en el navegador; presentado en la Campus Party."],
             en:["Production, design, art and programming · Team of 3 · Unity · 2025 – present","2D local co-op platformer: variable jump, wall-jump, per-player death counter, gamepad support and localization into 5 languages. Playable in the browser; shown at Campus Party."]},
        radio:{es:["Diseño, arte y programación · Equipo indie de 8 · Unity · Mar 2026 – actualidad","Simulación narrativa 3D: un operador de radio en 1986 verifica documentos y decide qué sale al aire. Sistema de verificación y su impacto en la historia. Demo pública v0.33."],
               en:["Design, art and programming · Indie team of 8 · Unity · Mar 2026 – present","3D narrative simulation: a 1986 radio operator verifies documents and decides what goes on air. Verification system and its impact on the story. Public demo v0.33."]},
        golf:{es:["Diseño y programación · Equipo de 2 · Unity · Sep – Oct 2025","Minigolf 2D cenital: loop principal, progresión de niveles e interfaz."],
              en:["Design and programming · Team of 2 · Unity · Sep – Oct 2025","Top-down 2D minigolf: core loop, level progression and interface."]}
      }
    }
  },
  "game-design": {
    ids:["dlti","radio","ml","asc","rio","barq","borrador","futbol","golf","biombo","ateles"], feature:"radio",
    skills:["systems","level","feel","narrative","production","loc"], areas:["gd"], courses:["gd"], pdf:"GameDesign"
  },
  arte: {
    ids:["asc","ateles","biombo","ml","radio","dlti","barq","borrador","rio","futbol","golf"], feature:"asc",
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
  {type:"img",src:"assets/arte/ateles-gdd-portada.jpg",cat:{es:"Portada del GDD · Ateles",en:"GDD cover · Ateles"},g:"promo"},
  {type:"img",src:"assets/arte/radio-poster-rojo.jpg",cat:{es:"Póster, versión roja · Radio On Air",en:"Poster, red version · Radio On Air"},g:"promo"},
  {type:"img",src:"assets/arte/ml-titulo.jpg",cat:{es:"Pantalla de título · Machine Learning",en:"Title screen · Machine Learning"},g:"promo"},
  {type:"img",src:"assets/arte/barq-titulo.jpg",cat:{es:"Pantalla de título · La Bitácora del Barquero",en:"Title screen · La Bitácora del Barquero"},g:"promo"},
  {type:"img",src:"assets/arte/rio-titulo.jpg",cat:{es:"Pantalla de título · Lo que queda del río",en:"Title screen · Lo que queda del río"},g:"promo"},
  {type:"img",src:"assets/arte/dlti-cabana.jpg",cat:{es:"Portada con título · Don't Let Them In",en:"Cover with title · Don't Let Them In"},g:"promo"},
  {type:"img",src:"assets/arte/dlti-titulo.jpg",cat:{es:"Logo · Don't Let Them In",en:"Logo · Don't Let Them In"},g:"promo"},
  {type:"img",src:"assets/arte/dlti-titulo-bosque.jpg",cat:{es:"Título sobre el bosque · Don't Let Them In",en:"Title over the forest · Don't Let Them In"},g:"promo"},
  {type:"img",src:"assets/arte/biombo-portada.jpg",cat:{es:"Portada · El Biombo del Infierno",en:"Cover · El Biombo del Infierno"},g:"promo"},
  {type:"img",src:"assets/arte/biombo-cuadrada.jpg",cat:{es:"Portada cuadrada · El Biombo del Infierno",en:"Square cover · El Biombo del Infierno"},g:"promo"},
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

/* ---------------- juegos jugables, clips, pitches y documentos ---------------- */
Object.assign(T.es,{
  "ds.playhere":"Jugar acá","ds.playload":"Cargando el juego…","ds.playnote":"Corre en tu navegador, sin instalar nada. Si no arranca, abrilo en itch.io.",
  "ds.clips":"Gameplay","ds.pitch1":"Pitch en una página","ds.playbadge":"Jugable acá",
  "ar.docs":"Documentos de diseño","ar.docs.d":"Portadas y pitches de mis proyectos. Tocá uno para abrir la ficha.",
  "doc.gdd":"GDD · portada","doc.pitch":"Pitch","doc.onepager":"Pitch en una página"
});
Object.assign(T.en,{
  "ds.playhere":"Play here","ds.playload":"Loading the game…","ds.playnote":"Runs in your browser, nothing to install. If it won't start, open it on itch.io.",
  "ds.clips":"Gameplay","ds.pitch1":"One-page pitch","ds.playbadge":"Playable here",
  "ar.docs":"Design documents","ar.docs.d":"Covers and pitches from my projects. Tap one to open its sheet.",
  "doc.gdd":"GDD · cover","doc.pitch":"Pitch","doc.onepager":"One-page pitch"
});

/* id = upload HTML5 de itch.io; w/h = tamaño nativo; clips = gameplay en loop */
const PLAY = {
  asc:   {embed:{id:20600188,w:980,h:620}, clips:["assets/juegos/asc-1","assets/juegos/asc-2"]},
  barq:  {embed:{id:21563937,w:980,h:620}, clips:["assets/juegos/barq-2","assets/juegos/barq-3","assets/juegos/barq-1"]},
  rio:   {embed:{id:20985215,w:640,h:360}, clips:["assets/juegos/rio-1","assets/juegos/rio-2","assets/juegos/rio-3"]},
  futbol:{embed:{id:21028225,w:480,h:860}, clips:["assets/juegos/futbol-1"]},
  ml:    {embed:{id:15966384,w:1280,h:720}, clips:["assets/juegos/ml-1"]},
  borrador:{embed:{id:21527938,w:960,h:540}, clips:["assets/juegos/borrador-1"]}
};

/* One-pagers: solo con datos de los pitch decks propios */
const ONEPAGER = {
 rio:{
  es:{ kicker:"Juego narrativo en primera persona · Game Jam Paraná · UADE 26.2 · Unity 6",
       hook:"Cinco días de pesca en el Paraná, contados por el río.",
       lead:"Cada mañana salís a pescar para mantener a tu familia. Cada noche vendés lo que sacaste y decidís qué cuentas pagar. Y cada día, el río tiene menos para darte.",
       stats:[["5","jornadas","Del río sano y lleno de vida al río agotado."],["6","especies nativas","Sábalo, boga, bagre, pacú, surubí y dorado."],["1","solo final","Hagas lo que hagas, el río termina igual. Lo que cambia es cómo lo viviste."]],
       stepsH:"Un día, cinco momentos",
       steps:[["Amanecer","El río habla. Caminás hasta el muelle."],["Pesca","Lanzás, esperás el pique y peleás con el pez."],["Atardecer","El sol cae: es el único reloj del juego."],["Venta","De noche, en el puesto, vendés lo que sacaste."],["Gastos","En casa elegís qué pagar. Nunca alcanza para todo."]],
       blocks:[["Nunca alcanza para todo","Pagarlo todo cuesta $6.300 por noche (comida, luz, remedios, útiles y techo). En una partida de prueba, la pesca de cada día dio entre $600 y $3.500. Cada gasto que no pagás se nota en la casa."],
               ["El río se apaga","Del día 1 al 5: peces de 16 a 5, aves de 14 a 0, basura flotando de 0 a 20, el agua pasa de verse hasta el fondo a marrón y opaca. Las causas se ven, no se explican: barcazas, dragado, descargas y basura."],
               ["La decisión de diseño más importante","El pescador no es el villano, es otra víctima. En las primeras versiones el río culpaba al pescador por sacar demasiado. Lo cambiamos: el juego no castiga a quien vive del río, señala a quienes lo usan como recurso comercial."],
               ["Quién narra","El narrador es el río: habla como un subtítulo sobre el paisaje, sin detener nada. Su voz se apaga con él: cada día el texto es más chico y más transparente. El día 1 dice “Yo doy. Es lo único que sé hacer.” El día 5, solo “Perdoná.”"]],
       quote:"“Todavía estoy acá. Todavía me pueden cuidar.”", quoteBy:"El mensaje del juego",
       tech:"Unity 6 y URP · Windows y navegador (itch.io) · textos, precios, especies y jornadas en un solo archivo, en español e inglés." },
  en:{ kicker:"First-person narrative game · Game Jam Paraná · UADE 26.2 · Unity 6",
       hook:"Five days of fishing on the Paraná, told by the river.",
       lead:"Every morning you go fishing to support your family. Every night you sell your catch and decide which bills to pay. And every day, the river has less to give.",
       stats:[["5","days","From a healthy, living river to an exhausted one."],["6","native species","Sábalo, boga, bagre, pacú, surubí and dorado."],["1","single ending","Whatever you do, the river ends the same. What changes is how you lived it."]],
       stepsH:"One day, five moments",
       steps:[["Dawn","The river speaks. You walk to the pier."],["Fishing","Cast, wait for the bite and fight the fish."],["Dusk","The sun sets: it is the only clock in the game."],["Selling","At night, at the stall, you sell your catch."],["Expenses","At home you choose what to pay. It never covers everything."]],
       blocks:[["It never covers everything","Paying for everything costs $6,300 a night (food, power, medicine, school supplies and roof). In a test run, each day's catch was between $600 and $3,500. Every bill you skip shows in the house."],
               ["The river fades","From day 1 to 5: fish drop from 16 to 5, birds from 14 to 0, floating trash goes from 0 to 20, and the water goes from clear to the bottom to brown and opaque. Causes are shown, not explained: barges, dredging, discharges and trash."],
               ["The most important design decision","The fisherman isn't the villain, he's another victim. In early versions the river blamed the fisherman for taking too much. We changed it: the game doesn't punish those who live off the river, it points at those who use it as a commercial resource."],
               ["Who narrates","The narrator is the river: it speaks like a subtitle over the landscape without stopping anything. Its voice fades with it: each day the text is smaller and more transparent. Day 1 says “I give. It's all I know how to do.” Day 5 only “Forgive me.”"]],
       quote:"“I'm still here. You can still take care of me.”", quoteBy:"The game's message",
       tech:"Unity 6 and URP · Windows and browser (itch.io) · texts, prices, species and days live in a single file, in Spanish and English." }
 },
 asc:{
  es:{ kicker:"Plataformas 2D cooperativo local · PC · Unity",
       hook:"Dos jugadores, una torre. Si uno se queda atrás, pierden los dos.",
       lead:"Ascensum es un plataformero cooperativo 2D donde dos jugadores deben ascender juntos sorteando obstáculos mortales. La clave está en la coordinación precisa.",
       stats:[["2","jugadores","Un solo objetivo: llegar juntos a las “Puertas del egreso”."]],
       stepsH:"Mecánicas principales",
       steps:[["Saltos + wall jump","Moverse por la torre rebotando en las paredes."],["Perder juntos","Si uno se queda atrás, pierden ambos."],["Obstáculos letales","Variados, para exigir coordinación."],["Puntos del nivel","Se recolectan para desbloquear contenido y rejugar."]],
       blocks:[["Por qué es distinto","Cooperación y no competencia: cada jugador necesita del otro para lograr el objetivo. Niveles frenéticos y desafiantes. Un producto más accesible que la competencia."],
               ["Para quién","Alguien que quiere jugar y divertirse junto a alguien. Co-op local, ideal para sesiones casuales entre amigos."],
               ["Referentes","Leap Day: el salto desde las paredes, los tipos de puzzles y el nivel lineal. Chained Together: que un jugador dependa del otro para ganar. Split Fiction: una experiencia cooperativa muy disfrutable."],
               ["Distribución","Venta de licencias de uso del juego, publicado en itch.io."]],
       quote:"La cooperación no es opcional.", quoteBy:"Regla central",
       tech:"Pitch deck del equipo (nov. 2025) · diseño y niveles: Juan Manuel Hruby." },
  en:{ kicker:"2D local co-op platformer · PC · Unity",
       hook:"Two players, one tower. If one falls behind, both lose.",
       lead:"Ascensum is a 2D co-op platformer where two players must climb together past deadly obstacles. The key is precise coordination.",
       stats:[["2","players","One goal: reach the “Exit gates” together."]],
       stepsH:"Core mechanics",
       steps:[["Jumps + wall jump","Move up the tower by bouncing off walls."],["Lose together","If one falls behind, both lose."],["Deadly obstacles","Varied, to demand coordination."],["Level points","Collected to unlock content and replay."]],
       blocks:[["What makes it different","Cooperation, not competition: each player needs the other to reach the goal. Frantic, challenging levels. A product more accessible than its competition."],
               ["Who it's for","Someone who wants to play and have fun alongside someone else. Local co-op, ideal for casual sessions between friends."],
               ["References","Leap Day: wall-jumping, puzzle types and the linear level. Chained Together: one player depending on the other to win. Split Fiction: a very enjoyable co-op experience."],
               ["Distribution","Sold as game-use licenses, published on itch.io."]],
       quote:"Co-op isn't optional.", quoteBy:"Core rule",
       tech:"Team pitch deck (Nov 2025) · design and levels: Juan Manuel Hruby." }
 }
};

/* Documentos de diseño: solo portadas y pitches (no GDD completos) */
const DOCS = [
  {pid:"ateles", img:"assets/arte/ateles-gdd-portada.jpg", k:"doc.gdd",  tall:true},
  {pid:"ateles", img:"assets/arte/ateles-pitch-1.jpg",      k:"doc.pitch", logo:true},
  {pid:"rio",    img:"assets/rio-2.jpg",                    k:"doc.onepager", op:true},
  {pid:"asc",    img:"assets/asc-cover.png",                k:"doc.onepager", op:true, logo:true}
];

/* Íconos chicos (portadas de itch.io) */
const ICONS = Object.fromEntries(["asc","ateles","barq","borrador","futbol","golf","rio","ml","radio","dlti","biombo"].map(k=>[k,"assets/icons/"+k+".jpg"]));

/* Vista de software: bloque "qué puedo hacer" */
const OFFER = {
  title:{es:"Qué puedo hacer por tu negocio",en:"What I can do for your business"},
  sub:{es:"Lo que ya hice en mis proyectos, aplicado a un negocio chico.",en:"What I already did in my projects, applied to a small business."},
  items:[
    {t:{es:"Sistemas con reglas y progreso",en:"Systems with rules and progression"},
     d:{es:"Programo la lógica de un producto: reglas, progreso, recompensas y rankings. Ejemplo: las ligas semanales, el álbum y la tienda de Fútbol de Primera.",en:"I program a product's logic: rules, progression, rewards and rankings. Example: the weekly leagues, album and shop of Fútbol de Primera."}},
    {t:{es:"Productos web que se usan desde el navegador",en:"Web products that run in the browser"},
     d:{es:"Sitios y juegos que funcionan en el navegador y en el celular, sin instalar nada y en varios idiomas. Ejemplo: Fútbol de Primera, en español, portugués e inglés.",en:"Sites and games that work in the browser and on phones, with nothing to install and in several languages. Example: Fútbol de Primera, in Spanish, Portuguese and English."}},
    {t:{es:"Prototipos funcionales rápidos",en:"Fast working prototypes"},
     d:{es:"Armo versiones jugables o navegables para probar una idea antes de invertir más. Ejemplo: dos game jams en 2026, con juegos terminados que se juegan en el navegador.",en:"I build playable or browsable versions to test an idea before investing more. Example: two game jams in 2026, with finished games that play in the browser."}},
    {t:{es:"Documentación y trabajo en equipo",en:"Documentation and teamwork"},
     d:{es:"Documento lo que diseño y trabajo en equipos de 2 a 8 personas. Ejemplo: localización de Ascensum a 5 idiomas.",en:"I document what I design and work in teams of 2 to 8 people. Example: localizing Ascensum into 5 languages."}}
  ],
  cta:{es:"Escribime",en:"Write to me"}, ex:{es:"Ver Fútbol de Primera",en:"See Fútbol de Primera"}
};
