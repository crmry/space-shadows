/* Photo-only educational collection. See CREDITS.md. */
const SPACE_OBJECTS=[
  {
    "id": "sun",
    "name": "Sun",
    "clue": "I am the star at the center of our solar system.",
    "fact": "The Sun provides the light and heat that reach Earth.",
    "category": "star",
    "family": "star",
    "source": "https://science.nasa.gov/solar-system/",
    "photo": {
      "url": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia26/pia26681/PIA26681.jpg?fit=clip&h=150&w=150",
      "source": "https://science.nasa.gov/photojournal/image-of-sun-from-nasas-solar-dynamics-observatory/",
      "credit": "NASA/GSFC/Solar Dynamics Observatory"
    },
    "image": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia26/pia26681/PIA26681.jpg?fit=clip&h=150&w=150"
  },
  {
    "id": "mercury",
    "name": "Mercury",
    "clue": "I am the closest planet to the Sun.",
    "fact": "Mercury is the smallest of the eight planets.",
    "category": "planet",
    "family": "round",
    "source": "https://science.nasa.gov/solar-system/",
    "photo": {
      "url": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia10/pia10398/PIA10398.jpg?fit=clip&h=150&w=150",
      "source": "https://science.nasa.gov/photojournal/mercury-shows-its-true-colors/",
      "credit": "NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington"
    },
    "image": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia10/pia10398/PIA10398.jpg?fit=clip&h=150&w=150"
  },
  {
    "id": "venus",
    "name": "Venus",
    "clue": "I am the second planet from the Sun.",
    "fact": "Venus is hotter than Mercury because its thick atmosphere traps heat.",
    "category": "planet",
    "family": "round",
    "source": "https://science.nasa.gov/solar-system/",
    "photo": {
      "url": "https://science.nasa.gov/wp-content/uploads/2024/03/venus-mariner-10-pia23791-fig2.jpg",
      "source": "https://science.nasa.gov/image-detail/venus-mariner-10-pia23791-fig2-2/",
      "credit": "NASA/JPL-Caltech"
    },
    "image": "https://science.nasa.gov/wp-content/uploads/2024/03/venus-mariner-10-pia23791-fig2.jpg"
  },
  {
    "id": "earth",
    "name": "Earth",
    "clue": "I am the planet where we live.",
    "fact": "Earth has liquid oceans and is the only planet known to have life.",
    "category": "planet",
    "family": "round",
    "source": "https://science.nasa.gov/solar-system/",
    "photo": {
      "url": "https://images-assets.nasa.gov/image/as17-148-22727/as17-148-22727~medium.jpg",
      "source": "https://science.nasa.gov/resource/the-blue-marble/",
      "credit": "NASA Johnson Space Center"
    },
    "image": "https://images-assets.nasa.gov/image/as17-148-22727/as17-148-22727~medium.jpg"
  },
  {
    "id": "mars",
    "name": "Mars",
    "clue": "I am the fourth planet from the Sun.",
    "fact": "Mars looks reddish because of iron-rich dust.",
    "category": "planet",
    "family": "round",
    "source": "https://science.nasa.gov/solar-system/",
    "photo": {
      "url": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia02/pia02981/PIA02981.jpg?fit=clip&h=150&w=150",
      "source": "https://science.nasa.gov/photojournal/mars-full-disk-approach-view-from-mariner-7/",
      "credit": "NASA/JPL"
    },
    "image": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia02/pia02981/PIA02981.jpg?fit=clip&h=150&w=150"
  },
  {
    "id": "jupiter",
    "name": "Jupiter",
    "clue": "I am the largest planet in our solar system.",
    "fact": "Jupiter has a giant storm called the Great Red Spot.",
    "category": "planet",
    "family": "round",
    "source": "https://science.nasa.gov/solar-system/",
    "photo": {
      "url": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia01/pia01509/PIA01509.jpg?fit=clip&h=150&w=150",
      "source": "https://science.nasa.gov/photojournal/jupiter-full-disk-with-great-red-spot/",
      "credit": "NASA/JPL"
    },
    "image": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia01/pia01509/PIA01509.jpg?fit=clip&h=150&w=150"
  },
  {
    "id": "saturn",
    "name": "Saturn",
    "clue": "I am famous for my wide, bright rings.",
    "fact": "Saturn's rings contain pieces of ice and rock.",
    "category": "planet",
    "family": "ringed",
    "source": "https://science.nasa.gov/solar-system/",
    "photo": {
      "url": "https://assets.science.nasa.gov/dynamicimage/assets/science/cds/general/images/2024/03/saturn-farewell-pia21345.jpg",
      "source": "https://science.nasa.gov/image-detail/amf-cda9ff2b-35bd-4a6f-9c87-de73faf68c94/",
      "credit": "NASA/JPL-Caltech/Space Science Institute"
    },
    "image": "https://assets.science.nasa.gov/dynamicimage/assets/science/cds/general/images/2024/03/saturn-farewell-pia21345.jpg"
  },
  {
    "id": "uranus",
    "name": "Uranus",
    "clue": "I am a giant planet that spins on its side.",
    "fact": "Uranus has a blue-green atmosphere and faint rings.",
    "category": "planet",
    "family": "ringed",
    "source": "https://science.nasa.gov/solar-system/",
    "photo": {
      "url": "https://images-assets.nasa.gov/image/PIA18182/PIA18182~orig.jpg?crop=faces%2Cfocalpoint&fit=clip&h=1720&w=1720",
      "source": "https://science.nasa.gov/image-detail/amf-pia18182/",
      "credit": "NASA/JPL"
    },
    "image": "https://images-assets.nasa.gov/image/PIA18182/PIA18182~orig.jpg?crop=faces%2Cfocalpoint&fit=clip&h=1720&w=1720"
  },
  {
    "id": "neptune",
    "name": "Neptune",
    "clue": "I am the farthest of the eight planets from the Sun.",
    "fact": "Neptune has very fast winds.",
    "category": "planet",
    "family": "round",
    "source": "https://science.nasa.gov/solar-system/",
    "photo": {
      "url": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar/2023/09/p/i/a/0/PIA01492-1.jpg?fit=clip&h=2185&w=2188",
      "source": "https://science.nasa.gov/image-detail/amf-2a9a3aef-acf0-4334-b13e-9adb839cf331/",
      "credit": "NASA/JPL"
    },
    "image": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar/2023/09/p/i/a/0/PIA01492-1.jpg?fit=clip&h=2185&w=2188"
  },
  {
    "id": "ceres",
    "name": "Ceres",
    "clue": "I am the dwarf planet in the asteroid belt.",
    "fact": "Ceres was the first dwarf planet visited by a spacecraft.",
    "category": "dwarf planet",
    "family": "round",
    "source": "https://science.nasa.gov/solar-system/",
    "photo": {
      "url": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia18/pia18923/PIA18923.jpg?fit=clip&h=150&w=150",
      "source": "https://science.nasa.gov/photojournal/cratered-surface-of-ceres/",
      "credit": "NASA/JPL-Caltech/UCLA/MPS/DLR/IDA"
    },
    "image": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia18/pia18923/PIA18923.jpg?fit=clip&h=150&w=150"
  },
  {
    "id": "pluto",
    "name": "Pluto",
    "clue": "I am a dwarf planet with a large heart-shaped bright region.",
    "fact": "Pluto has mountains made of water ice.",
    "category": "dwarf planet",
    "family": "round",
    "source": "https://science.nasa.gov/solar-system/",
    "photo": {
      "url": "https://images-assets.nasa.gov/image/PIA19702/PIA19702~large.jpg?crop=faces%2Cfocalpoint&fit=clip&h=1920&w=1920",
      "source": "https://science.nasa.gov/image-detail/amf-pia19702/",
      "credit": "NASA/JHUAPL/SwRI"
    },
    "image": "https://images-assets.nasa.gov/image/PIA19702/PIA19702~large.jpg?crop=faces%2Cfocalpoint&fit=clip&h=1920&w=1920"
  },
  {
    "id": "vesta",
    "name": "Vesta",
    "clue": "I am asteroid number 4, a small object orbiting the Sun.",
    "fact": "Vesta was studied up close by NASA’s Dawn spacecraft.",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/",
    "photo": {
      "url": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia14/pia14317/PIA14317.jpg?fit=clip&h=150&w=150",
      "source": "https://science.nasa.gov/photojournal/full-frame-image-of-vesta/",
      "credit": "NASA/JPL-Caltech/UCLA/MPS/DLR/IDA"
    },
    "image": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia14/pia14317/PIA14317.jpg?fit=clip&h=150&w=150"
  }
];
if(typeof module!=='undefined')module.exports=SPACE_OBJECTS;
