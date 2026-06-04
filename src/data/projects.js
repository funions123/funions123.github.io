export const majorProjects = [
  {
    id: 'project-1',
    title: 'The Long Century',
    shortDescription: 'In-development 19th century grand strategy simulation game',
    longDescription: 'My main long-term project by me and another developer, worked on for over 3 years. The game runs on a custom C++ engine and partially (for now) implements a 19th century economy simulation with highly realistic population distributions, migration and growth dynamics, and industries ranging from agriculture to steelworks. It also implements a realistic military simulation with supply lines, pillaging, attrition, and a division designer so players can organize their army down to the regiment. It implements angelscript as a modding language and is incredibly moddable with dev tools that make it easy to manipulate the scenario.',
    screenshots: [
      '/Screenshot_18.png',
      '/Screenshot_19.png',
      '/Screenshot_20.png',
    ],
    link: '',
  },
  {
    id: 'project-2',
    title: 'EarthMapCreator',
    shortDescription: 'Mod for Vintage Story that converts GIS data into in-game maps of real world areas',
    longDescription: 'Fork and refactor of an existing project that used shell scripts. I implemented several new features and refactored the shell scripts into python. It uses GIS and libraries like GDAL to convert publically available shapefile data across several mapping domains into images that are imported into vintage story and used to run a fully custom replacement of the world generation logic. Working but currently in a mothballed state due to my focus on other projects.',
    screenshots: [
      '/earthmapcreator1.png',
      '/earthmapcreator2.png',
    ],
    link: 'https://github.com/funions123/vs-EarthMapCreator-O',
  },
  {
    id: 'project-3',
    title: 'UK Online Retail Datamining',
    shortDescription: 'A sales datamining project implemented in Jupyter Notebooks',
    longDescription: 'A 4-notebook datamining project that implements various advanced techniques to extract actionable business insights from the invoice history of a UK online retailer. My first major python project.',
    screenshots: [
      '/Screenshot_21.png',
      '/Screenshot_22.png',
    ],
    link: 'https://github.com/funions123/CS4412-Online-Retail-Datamining',
  },
  {
    id: 'project-4',
    title: 'SPSU Bathtub Racing',
    shortDescription: 'Multiplayer racing game for KSU; Won 1st place at the Spring 2026 C-Day',
    longDescription: 'I worked as one of two developers implementing multiplayer via GoNET. We were able to successfully implement a multiplayer gamemode into the existing singleplayer game. It connects over Steam Relay and uses GoNET to handle synchronization.',
    screenshots: [
      '/Screenshot_23.png',
      '/Screenshot_24.png',
    ],
    link: 'https://github.com/SpongyFall/Bathtub-Racing-Game',
  },
]

export const minorProjects = [
  {
    id: 'minor-1',
    title: 'Fishery Simulator',
    description: 'A native C++ app that implements a fishery simulator on the command line. Parses simulation parameters from a JSON file and generates a CSV file with the results.',
    link: 'https://github.com/funions123/FisherySimulation',
    modLink: '',
  },
  {
    id: 'minor-2',
    title: 'Vintage Story Advanced Geology',
    description: 'A mod for the game Vintage Story that adds various geological features and implements load-time post-patching to allow for compatibility with several other similar mods by deduplicating assets and standardizing balance.',
    link: 'https://github.com/funions123/vs-AdvancedGeology',
    modLink: 'https://mods.vintagestory.at/advancedgeology',
  },
  {
    id: 'minor-3',
    title: 'Mom and Pop Pizza',
    description: 'A demo website project implementing a full C# backend controlling data models for a SQLite database using the ASP.NET Core framework.',
    link: 'https://github.com/funions123/Mom-PopPizza',
    modLink: '',
  },
]
