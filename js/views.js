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
    ids:["barq","asc","futbol","ateles"], feature:"asc",
    skills:["art"], pdf:"Arte",
    t:{
      es:{"hero.role":"Arte","hero.rolesub":"· en preparación",
          "hero.lede":"Estudio Desarrollo de Videojuegos en <strong>UADE</strong>. Proyectos donde hice arte: <strong>{n}</strong>.",
          "s5.sub":"Busco sumarme a un equipo."},
      en:{"hero.role":"Art","hero.rolesub":"· work in progress",
          "hero.lede":"Video Game Development student at <strong>UADE</strong>. Projects where I did the art: <strong>{n}</strong>.",
          "s5.sub":"Looking to join a team."}
    },
    cv:{
      noHighlights:true,
      es:{role:"Arte", summary:"Estudiante de la Licenciatura en Desarrollo de Videojuegos en UADE (desde marzo de 2024). Proyectos donde hice arte: 4.", skills:"Arte 2D · Interfaces"},
      en:{role:"Art", summary:"Student of the Bachelor's in Video Game Development at UADE (since March 2024). Projects where I did the art: 4.", skills:"2D art · UI"}
    }
  }
};
