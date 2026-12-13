/* 500 educational records; verified photo references are explicitly marked. */
const SPACE_OBJECTS=[
  {
    "id": "sun",
    "name": "Sun",
    "clue": "I am the star at the center of our solar system.",
    "fact": "The Sun provides the light and heat that reach Earth.",
    "image": "images/sun.svg",
    "category": "star",
    "family": "star",
    "source": "https://science.nasa.gov/solar-system/",
    "photo": {
      "url": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia26/pia26681/PIA26681.jpg?fit=clip&h=150&w=150",
      "source": "https://science.nasa.gov/photojournal/image-of-sun-from-nasas-solar-dynamics-observatory/",
      "credit": "NASA/GSFC/Solar Dynamics Observatory"
    }
  },
  {
    "id": "mercury",
    "name": "Mercury",
    "clue": "I am the closest planet to the Sun.",
    "fact": "Mercury is the smallest of the eight planets.",
    "image": "images/mercury.svg",
    "category": "planet",
    "family": "round",
    "source": "https://science.nasa.gov/solar-system/",
    "photo": {
      "url": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia10/pia10398/PIA10398.jpg?fit=clip&h=150&w=150",
      "source": "https://science.nasa.gov/photojournal/mercury-shows-its-true-colors/",
      "credit": "NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington"
    }
  },
  {
    "id": "venus",
    "name": "Venus",
    "clue": "I am the second planet from the Sun.",
    "fact": "Venus is hotter than Mercury because its thick atmosphere traps heat.",
    "image": "images/venus.svg",
    "category": "planet",
    "family": "round",
    "source": "https://science.nasa.gov/solar-system/",
    "photo": {
      "url": "https://science.nasa.gov/wp-content/uploads/2024/03/venus-mariner-10-pia23791-fig2.jpg",
      "source": "https://science.nasa.gov/image-detail/venus-mariner-10-pia23791-fig2-2/",
      "credit": "NASA/JPL-Caltech"
    }
  },
  {
    "id": "earth",
    "name": "Earth",
    "clue": "I am the planet where we live.",
    "fact": "Earth has liquid oceans and is the only planet known to have life.",
    "image": "images/earth.svg",
    "category": "planet",
    "family": "round",
    "source": "https://science.nasa.gov/solar-system/",
    "photo": {
      "url": "https://images-assets.nasa.gov/image/as17-148-22727/as17-148-22727~medium.jpg",
      "source": "https://science.nasa.gov/resource/the-blue-marble/",
      "credit": "NASA Johnson Space Center"
    }
  },
  {
    "id": "mars",
    "name": "Mars",
    "clue": "I am the fourth planet from the Sun.",
    "fact": "Mars looks reddish because of iron-rich dust.",
    "image": "images/mars.svg",
    "category": "planet",
    "family": "round",
    "source": "https://science.nasa.gov/solar-system/",
    "photo": {
      "url": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia02/pia02981/PIA02981.jpg?fit=clip&h=150&w=150",
      "source": "https://science.nasa.gov/photojournal/mars-full-disk-approach-view-from-mariner-7/",
      "credit": "NASA/JPL"
    }
  },
  {
    "id": "jupiter",
    "name": "Jupiter",
    "clue": "I am the largest planet in our solar system.",
    "fact": "Jupiter has a giant storm called the Great Red Spot.",
    "image": "images/jupiter.svg",
    "category": "planet",
    "family": "round",
    "source": "https://science.nasa.gov/solar-system/",
    "photo": {
      "url": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia01/pia01509/PIA01509.jpg?fit=clip&h=150&w=150",
      "source": "https://science.nasa.gov/photojournal/jupiter-full-disk-with-great-red-spot/",
      "credit": "NASA/JPL"
    }
  },
  {
    "id": "saturn",
    "name": "Saturn",
    "clue": "I am famous for my wide, bright rings.",
    "fact": "Saturn's rings contain pieces of ice and rock.",
    "image": "images/saturn.svg",
    "category": "planet",
    "family": "ringed",
    "source": "https://science.nasa.gov/solar-system/",
    "photo": {
      "url": "https://assets.science.nasa.gov/dynamicimage/assets/science/cds/general/images/2024/03/saturn-farewell-pia21345.jpg",
      "source": "https://science.nasa.gov/image-detail/amf-cda9ff2b-35bd-4a6f-9c87-de73faf68c94/",
      "credit": "NASA/JPL-Caltech/Space Science Institute"
    }
  },
  {
    "id": "uranus",
    "name": "Uranus",
    "clue": "I am a giant planet that spins on its side.",
    "fact": "Uranus has a blue-green atmosphere and faint rings.",
    "image": "images/uranus.svg",
    "category": "planet",
    "family": "ringed",
    "source": "https://science.nasa.gov/solar-system/",
    "photo": {
      "url": "https://images-assets.nasa.gov/image/PIA18182/PIA18182~orig.jpg?crop=faces%2Cfocalpoint&fit=clip&h=1720&w=1720",
      "source": "https://science.nasa.gov/image-detail/amf-pia18182/",
      "credit": "NASA/JPL"
    }
  },
  {
    "id": "neptune",
    "name": "Neptune",
    "clue": "I am the farthest of the eight planets from the Sun.",
    "fact": "Neptune has very fast winds.",
    "image": "images/neptune.svg",
    "category": "planet",
    "family": "round",
    "source": "https://science.nasa.gov/solar-system/",
    "photo": {
      "url": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar/2023/09/p/i/a/0/PIA01492-1.jpg?fit=clip&h=2185&w=2188",
      "source": "https://science.nasa.gov/image-detail/amf-2a9a3aef-acf0-4334-b13e-9adb839cf331/",
      "credit": "NASA/JPL"
    }
  },
  {
    "id": "ceres",
    "name": "Ceres",
    "clue": "I am the dwarf planet in the asteroid belt.",
    "fact": "Ceres was the first dwarf planet visited by a spacecraft.",
    "image": "images/ceres.svg",
    "category": "dwarf planet",
    "family": "round",
    "source": "https://science.nasa.gov/solar-system/",
    "photo": {
      "url": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia18/pia18923/PIA18923.jpg?fit=clip&h=150&w=150",
      "source": "https://science.nasa.gov/photojournal/cratered-surface-of-ceres/",
      "credit": "NASA/JPL-Caltech/UCLA/MPS/DLR/IDA"
    }
  },
  {
    "id": "pluto",
    "name": "Pluto",
    "clue": "I am a dwarf planet with a large heart-shaped bright region.",
    "fact": "Pluto has mountains made of water ice.",
    "image": "images/pluto.svg",
    "category": "dwarf planet",
    "family": "round",
    "source": "https://science.nasa.gov/solar-system/",
    "photo": {
      "url": "https://images-assets.nasa.gov/image/PIA19702/PIA19702~large.jpg?crop=faces%2Cfocalpoint&fit=clip&h=1920&w=1920",
      "source": "https://science.nasa.gov/image-detail/amf-pia19702/",
      "credit": "NASA/JHUAPL/SwRI"
    }
  },
  {
    "id": "haumea",
    "name": "Haumea",
    "clue": "I am a fast-spinning, stretched-out dwarf planet.",
    "fact": "Haumea has a ring and two known moons.",
    "image": "images/haumea.svg",
    "category": "dwarf planet",
    "family": "ringed",
    "source": "https://science.nasa.gov/solar-system/"
  },
  {
    "id": "makemake",
    "name": "Makemake",
    "clue": "I am a dwarf planet named after a Rapa Nui creator deity.",
    "fact": "Makemake travels far beyond Neptune.",
    "image": "images/makemake.svg",
    "category": "dwarf planet",
    "family": "round",
    "source": "https://science.nasa.gov/solar-system/"
  },
  {
    "id": "eris",
    "name": "Eris",
    "clue": "I am a dwarf planet with a moon called Dysnomia.",
    "fact": "Eris is one of the most massive known dwarf planets.",
    "image": "images/eris.svg",
    "category": "dwarf planet",
    "family": "round",
    "source": "https://science.nasa.gov/solar-system/"
  },
  {
    "id": "moon",
    "name": "Moon",
    "clue": "I orbit Earth and people have walked on my surface.",
    "fact": "The Moon is Earth’s natural satellite. People first walked on it in 1969.",
    "image": "images/moon.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "phobos",
    "name": "Phobos",
    "clue": "I am the larger of the two moons of Mars.",
    "fact": "Phobos is the larger of Mars’s two moons.",
    "image": "images/phobos.svg",
    "category": "moon",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "deimos",
    "name": "Deimos",
    "clue": "I am the smaller of the two moons of Mars.",
    "fact": "Deimos is the smaller of Mars’s two moons.",
    "image": "images/deimos.svg",
    "category": "moon",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "io",
    "name": "Io",
    "clue": "I orbit Jupiter and have many active volcanoes.",
    "fact": "Io has many active volcanoes.",
    "image": "images/io.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "europa",
    "name": "Europa",
    "clue": "I orbit Jupiter and may hide an ocean beneath my ice.",
    "fact": "Europa likely has a salty ocean under its icy surface.",
    "image": "images/europa.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "ganymede",
    "name": "Ganymede",
    "clue": "I orbit Jupiter and am the largest moon in the solar system.",
    "fact": "Ganymede is the largest moon in our solar system.",
    "image": "images/ganymede.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "callisto",
    "name": "Callisto",
    "clue": "I orbit Jupiter and have a heavily cratered surface.",
    "fact": "Callisto is covered with many impact craters.",
    "image": "images/callisto.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "amalthea",
    "name": "Amalthea",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Amalthea is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/amalthea.svg",
    "category": "moon",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "himalia",
    "name": "Himalia",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Himalia is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/himalia.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "elara",
    "name": "Elara",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Elara is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/elara.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "pasiphae",
    "name": "Pasiphae",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Pasiphae is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/pasiphae.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "sinope",
    "name": "Sinope",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Sinope is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/sinope.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "lysithea",
    "name": "Lysithea",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Lysithea is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/lysithea.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "carme",
    "name": "Carme",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Carme is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/carme.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "ananke",
    "name": "Ananke",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Ananke is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/ananke.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "leda",
    "name": "Leda",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Leda is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/leda.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "thebe",
    "name": "Thebe",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Thebe is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/thebe.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "adrastea",
    "name": "Adrastea",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Adrastea is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/adrastea.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "metis",
    "name": "Metis",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Metis is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/metis.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "callirrhoe",
    "name": "Callirrhoe",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Callirrhoe is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/callirrhoe.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "themisto",
    "name": "Themisto",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Themisto is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/themisto.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "megaclite",
    "name": "Megaclite",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Megaclite is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/megaclite.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "taygete",
    "name": "Taygete",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Taygete is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/taygete.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "chaldene",
    "name": "Chaldene",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Chaldene is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/chaldene.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "harpalyke",
    "name": "Harpalyke",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Harpalyke is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/harpalyke.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "kalyke",
    "name": "Kalyke",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Kalyke is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/kalyke.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "iocaste",
    "name": "Iocaste",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Iocaste is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/iocaste.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "erinome",
    "name": "Erinome",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Erinome is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/erinome.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "isonoe",
    "name": "Isonoe",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Isonoe is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/isonoe.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "praxidike",
    "name": "Praxidike",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Praxidike is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/praxidike.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "autonoe",
    "name": "Autonoe",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Autonoe is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/autonoe.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "thyone",
    "name": "Thyone",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Thyone is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/thyone.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "hermippe",
    "name": "Hermippe",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Hermippe is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/hermippe.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "aitne",
    "name": "Aitne",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Aitne is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/aitne.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "eurydome",
    "name": "Eurydome",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Eurydome is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/eurydome.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "euanthe",
    "name": "Euanthe",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Euanthe is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/euanthe.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "euporie",
    "name": "Euporie",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Euporie is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/euporie.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "orthosie",
    "name": "Orthosie",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Orthosie is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/orthosie.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "sponde",
    "name": "Sponde",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Sponde is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/sponde.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "kale",
    "name": "Kale",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Kale is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/kale.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "pasithee",
    "name": "Pasithee",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Pasithee is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/pasithee.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "hegemone",
    "name": "Hegemone",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Hegemone is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/hegemone.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "mneme",
    "name": "Mneme",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Mneme is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/mneme.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "aoede",
    "name": "Aoede",
    "clue": "I am a natural moon of Jupiter.",
    "fact": "Aoede is a natural satellite of Jupiter. A natural satellite travels around another space object.",
    "image": "images/aoede.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "mimas",
    "name": "Mimas",
    "clue": "I orbit Saturn and have a very large crater.",
    "fact": "Mimas has a huge crater called Herschel.",
    "image": "images/mimas.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "enceladus",
    "name": "Enceladus",
    "clue": "I orbit Saturn and spray water-rich material into space.",
    "fact": "Enceladus sprays water-rich material into space from cracks near its south pole.",
    "image": "images/enceladus.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "tethys",
    "name": "Tethys",
    "clue": "I am a natural moon of Saturn.",
    "fact": "Tethys is a natural satellite of Saturn. A natural satellite travels around another space object.",
    "image": "images/tethys.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "dione",
    "name": "Dione",
    "clue": "I am a natural moon of Saturn.",
    "fact": "Dione is a natural satellite of Saturn. A natural satellite travels around another space object.",
    "image": "images/dione.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "rhea",
    "name": "Rhea",
    "clue": "I am a natural moon of Saturn.",
    "fact": "Rhea is a natural satellite of Saturn. A natural satellite travels around another space object.",
    "image": "images/rhea.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "titan",
    "name": "Titan",
    "clue": "I orbit Saturn and have a thick atmosphere.",
    "fact": "Titan has a thick atmosphere and lakes of liquid methane and ethane.",
    "image": "images/titan.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "hyperion",
    "name": "Hyperion",
    "clue": "I orbit Saturn and have a sponge-like surface.",
    "fact": "Hyperion has an unusual, sponge-like appearance.",
    "image": "images/hyperion.svg",
    "category": "moon",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "iapetus",
    "name": "Iapetus",
    "clue": "I orbit Saturn and have a dark side and a bright side.",
    "fact": "Iapetus has a very dark side and a much brighter side.",
    "image": "images/iapetus.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "phoebe",
    "name": "Phoebe",
    "clue": "I am a natural moon of Saturn.",
    "fact": "Phoebe is a natural satellite of Saturn. A natural satellite travels around another space object.",
    "image": "images/phoebe.svg",
    "category": "moon",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "janus",
    "name": "Janus",
    "clue": "I am a natural moon of Saturn.",
    "fact": "Janus is a natural satellite of Saturn. A natural satellite travels around another space object.",
    "image": "images/janus.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "epimetheus",
    "name": "Epimetheus",
    "clue": "I am a natural moon of Saturn.",
    "fact": "Epimetheus is a natural satellite of Saturn. A natural satellite travels around another space object.",
    "image": "images/epimetheus.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "helene",
    "name": "Helene",
    "clue": "I am a natural moon of Saturn.",
    "fact": "Helene is a natural satellite of Saturn. A natural satellite travels around another space object.",
    "image": "images/helene.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "telesto",
    "name": "Telesto",
    "clue": "I am a natural moon of Saturn.",
    "fact": "Telesto is a natural satellite of Saturn. A natural satellite travels around another space object.",
    "image": "images/telesto.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "calypso",
    "name": "Calypso",
    "clue": "I am a natural moon of Saturn.",
    "fact": "Calypso is a natural satellite of Saturn. A natural satellite travels around another space object.",
    "image": "images/calypso.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "atlas",
    "name": "Atlas",
    "clue": "I am a natural moon of Saturn.",
    "fact": "Atlas is a natural satellite of Saturn. A natural satellite travels around another space object.",
    "image": "images/atlas.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "prometheus",
    "name": "Prometheus",
    "clue": "I am a natural moon of Saturn.",
    "fact": "Prometheus is a natural satellite of Saturn. A natural satellite travels around another space object.",
    "image": "images/prometheus.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "pandora",
    "name": "Pandora",
    "clue": "I am a natural moon of Saturn.",
    "fact": "Pandora is a natural satellite of Saturn. A natural satellite travels around another space object.",
    "image": "images/pandora.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "pan",
    "name": "Pan",
    "clue": "I orbit inside a gap in Saturn’s rings.",
    "fact": "Pan orbits inside a gap in Saturn’s rings.",
    "image": "images/pan.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "ymir",
    "name": "Ymir",
    "clue": "I am a natural moon of Saturn.",
    "fact": "Ymir is a natural satellite of Saturn. A natural satellite travels around another space object.",
    "image": "images/ymir.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "paaliaq",
    "name": "Paaliaq",
    "clue": "I am a natural moon of Saturn.",
    "fact": "Paaliaq is a natural satellite of Saturn. A natural satellite travels around another space object.",
    "image": "images/paaliaq.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "tarvos",
    "name": "Tarvos",
    "clue": "I am a natural moon of Saturn.",
    "fact": "Tarvos is a natural satellite of Saturn. A natural satellite travels around another space object.",
    "image": "images/tarvos.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "ijiraq",
    "name": "Ijiraq",
    "clue": "I am a natural moon of Saturn.",
    "fact": "Ijiraq is a natural satellite of Saturn. A natural satellite travels around another space object.",
    "image": "images/ijiraq.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "suttungr",
    "name": "Suttungr",
    "clue": "I am a natural moon of Saturn.",
    "fact": "Suttungr is a natural satellite of Saturn. A natural satellite travels around another space object.",
    "image": "images/suttungr.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "kiviuq",
    "name": "Kiviuq",
    "clue": "I am a natural moon of Saturn.",
    "fact": "Kiviuq is a natural satellite of Saturn. A natural satellite travels around another space object.",
    "image": "images/kiviuq.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "mundilfari",
    "name": "Mundilfari",
    "clue": "I am a natural moon of Saturn.",
    "fact": "Mundilfari is a natural satellite of Saturn. A natural satellite travels around another space object.",
    "image": "images/mundilfari.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "albiorix",
    "name": "Albiorix",
    "clue": "I am a natural moon of Saturn.",
    "fact": "Albiorix is a natural satellite of Saturn. A natural satellite travels around another space object.",
    "image": "images/albiorix.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "skathi",
    "name": "Skathi",
    "clue": "I am a natural moon of Saturn.",
    "fact": "Skathi is a natural satellite of Saturn. A natural satellite travels around another space object.",
    "image": "images/skathi.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "erriapus",
    "name": "Erriapus",
    "clue": "I am a natural moon of Saturn.",
    "fact": "Erriapus is a natural satellite of Saturn. A natural satellite travels around another space object.",
    "image": "images/erriapus.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "siarnaq",
    "name": "Siarnaq",
    "clue": "I am a natural moon of Saturn.",
    "fact": "Siarnaq is a natural satellite of Saturn. A natural satellite travels around another space object.",
    "image": "images/siarnaq.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "thrymr",
    "name": "Thrymr",
    "clue": "I am a natural moon of Saturn.",
    "fact": "Thrymr is a natural satellite of Saturn. A natural satellite travels around another space object.",
    "image": "images/thrymr.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "narvi",
    "name": "Narvi",
    "clue": "I am a natural moon of Saturn.",
    "fact": "Narvi is a natural satellite of Saturn. A natural satellite travels around another space object.",
    "image": "images/narvi.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "methone",
    "name": "Methone",
    "clue": "I am a natural moon of Saturn.",
    "fact": "Methone is a natural satellite of Saturn. A natural satellite travels around another space object.",
    "image": "images/methone.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "pallene",
    "name": "Pallene",
    "clue": "I am a natural moon of Saturn.",
    "fact": "Pallene is a natural satellite of Saturn. A natural satellite travels around another space object.",
    "image": "images/pallene.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "polydeuces",
    "name": "Polydeuces",
    "clue": "I am a natural moon of Saturn.",
    "fact": "Polydeuces is a natural satellite of Saturn. A natural satellite travels around another space object.",
    "image": "images/polydeuces.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "daphnis",
    "name": "Daphnis",
    "clue": "I make waves in the edges of a gap in Saturn’s rings.",
    "fact": "Daphnis makes waves along the edges of a gap in Saturn’s rings.",
    "image": "images/daphnis.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "anthe",
    "name": "Anthe",
    "clue": "I am a natural moon of Saturn.",
    "fact": "Anthe is a natural satellite of Saturn. A natural satellite travels around another space object.",
    "image": "images/anthe.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "aegaeon",
    "name": "Aegaeon",
    "clue": "I am a natural moon of Saturn.",
    "fact": "Aegaeon is a natural satellite of Saturn. A natural satellite travels around another space object.",
    "image": "images/aegaeon.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "miranda",
    "name": "Miranda",
    "clue": "I orbit Uranus and have a patchwork surface.",
    "fact": "Miranda has enormous cliffs and a patchwork surface.",
    "image": "images/miranda.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "ariel",
    "name": "Ariel",
    "clue": "I am a natural moon of Uranus.",
    "fact": "Ariel is a natural satellite of Uranus. A natural satellite travels around another space object.",
    "image": "images/ariel.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "umbriel",
    "name": "Umbriel",
    "clue": "I am a natural moon of Uranus.",
    "fact": "Umbriel is a natural satellite of Uranus. A natural satellite travels around another space object.",
    "image": "images/umbriel.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "titania",
    "name": "Titania",
    "clue": "I am a natural moon of Uranus.",
    "fact": "Titania is a natural satellite of Uranus. A natural satellite travels around another space object.",
    "image": "images/titania.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "oberon",
    "name": "Oberon",
    "clue": "I am a natural moon of Uranus.",
    "fact": "Oberon is a natural satellite of Uranus. A natural satellite travels around another space object.",
    "image": "images/oberon.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "triton",
    "name": "Triton",
    "clue": "I orbit Neptune backwards compared with its rotation.",
    "fact": "Triton orbits Neptune in the opposite direction to Neptune’s rotation.",
    "image": "images/triton.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "nereid",
    "name": "Nereid",
    "clue": "I am a natural moon of Neptune.",
    "fact": "Nereid is a natural satellite of Neptune. A natural satellite travels around another space object.",
    "image": "images/nereid.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "proteus",
    "name": "Proteus",
    "clue": "I am a natural moon of Neptune.",
    "fact": "Proteus is a natural satellite of Neptune. A natural satellite travels around another space object.",
    "image": "images/proteus.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "charon",
    "name": "Charon",
    "clue": "I am the largest moon of Pluto.",
    "fact": "Charon is Pluto’s largest moon.",
    "image": "images/charon.svg",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "nix",
    "name": "Nix",
    "clue": "I am a natural moon of Pluto.",
    "fact": "Nix is a natural satellite of Pluto. A natural satellite travels around another space object.",
    "image": "images/nix.svg",
    "category": "moon",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "kerberos",
    "name": "Kerberos",
    "clue": "I am a natural moon of Pluto.",
    "fact": "Kerberos is a natural satellite of Pluto. A natural satellite travels around another space object.",
    "image": "images/kerberos.svg",
    "category": "moon",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "styx",
    "name": "Styx",
    "clue": "I am a natural moon of Pluto.",
    "fact": "Styx is a natural satellite of Pluto. A natural satellite travels around another space object.",
    "image": "images/styx.svg",
    "category": "moon",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html"
  },
  {
    "id": "andromeda",
    "name": "Andromeda",
    "clue": "I am a constellation traditionally represented by the princess.",
    "fact": "Andromeda is one of the 88 official constellations. Its traditional figure is the princess.",
    "image": "images/andromeda.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "antlia",
    "name": "Antlia",
    "clue": "I am a constellation traditionally represented by the air pump.",
    "fact": "Antlia is one of the 88 official constellations. Its traditional figure is the air pump.",
    "image": "images/antlia.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "apus",
    "name": "Apus",
    "clue": "I am a constellation traditionally represented by the bird of paradise.",
    "fact": "Apus is one of the 88 official constellations. Its traditional figure is the bird of paradise.",
    "image": "images/apus.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "aquarius",
    "name": "Aquarius",
    "clue": "I am a constellation traditionally represented by the water bearer.",
    "fact": "Aquarius is one of the 88 official constellations. Its traditional figure is the water bearer.",
    "image": "images/aquarius.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "aquila",
    "name": "Aquila",
    "clue": "I am a constellation traditionally represented by the eagle.",
    "fact": "Aquila is one of the 88 official constellations. Its traditional figure is the eagle.",
    "image": "images/aquila.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "ara",
    "name": "Ara",
    "clue": "I am a constellation traditionally represented by the altar.",
    "fact": "Ara is one of the 88 official constellations. Its traditional figure is the altar.",
    "image": "images/ara.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "aries",
    "name": "Aries",
    "clue": "I am a constellation traditionally represented by the ram.",
    "fact": "Aries is one of the 88 official constellations. Its traditional figure is the ram.",
    "image": "images/aries.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "auriga",
    "name": "Auriga",
    "clue": "I am a constellation traditionally represented by the charioteer.",
    "fact": "Auriga is one of the 88 official constellations. Its traditional figure is the charioteer.",
    "image": "images/auriga.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "bo-tes",
    "name": "Boötes",
    "clue": "I am a constellation traditionally represented by the herdsman.",
    "fact": "Boötes is one of the 88 official constellations. Its traditional figure is the herdsman.",
    "image": "images/bo-tes.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "caelum",
    "name": "Caelum",
    "clue": "I am a constellation traditionally represented by the chisel.",
    "fact": "Caelum is one of the 88 official constellations. Its traditional figure is the chisel.",
    "image": "images/caelum.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "camelopardalis",
    "name": "Camelopardalis",
    "clue": "I am a constellation traditionally represented by the giraffe.",
    "fact": "Camelopardalis is one of the 88 official constellations. Its traditional figure is the giraffe.",
    "image": "images/camelopardalis.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "cancer",
    "name": "Cancer",
    "clue": "I am a constellation traditionally represented by the crab.",
    "fact": "Cancer is one of the 88 official constellations. Its traditional figure is the crab.",
    "image": "images/cancer.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "canes-venatici",
    "name": "Canes Venatici",
    "clue": "I am a constellation traditionally represented by the hunting dogs.",
    "fact": "Canes Venatici is one of the 88 official constellations. Its traditional figure is the hunting dogs.",
    "image": "images/canes-venatici.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "canis-major",
    "name": "Canis Major",
    "clue": "I am a constellation traditionally represented by the greater dog.",
    "fact": "Canis Major is one of the 88 official constellations. Its traditional figure is the greater dog.",
    "image": "images/canis-major.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "canis-minor",
    "name": "Canis Minor",
    "clue": "I am a constellation traditionally represented by the lesser dog.",
    "fact": "Canis Minor is one of the 88 official constellations. Its traditional figure is the lesser dog.",
    "image": "images/canis-minor.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "capricornus",
    "name": "Capricornus",
    "clue": "I am a constellation traditionally represented by the sea goat.",
    "fact": "Capricornus is one of the 88 official constellations. Its traditional figure is the sea goat.",
    "image": "images/capricornus.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "carina",
    "name": "Carina",
    "clue": "I am a constellation traditionally represented by the keel.",
    "fact": "Carina is one of the 88 official constellations. Its traditional figure is the keel.",
    "image": "images/carina.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "cassiopeia",
    "name": "Cassiopeia",
    "clue": "I am a constellation traditionally represented by the queen.",
    "fact": "Cassiopeia is one of the 88 official constellations. Its traditional figure is the queen.",
    "image": "images/cassiopeia.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "centaurus",
    "name": "Centaurus",
    "clue": "I am a constellation traditionally represented by the centaur.",
    "fact": "Centaurus is one of the 88 official constellations. Its traditional figure is the centaur.",
    "image": "images/centaurus.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "cepheus",
    "name": "Cepheus",
    "clue": "I am a constellation traditionally represented by the king.",
    "fact": "Cepheus is one of the 88 official constellations. Its traditional figure is the king.",
    "image": "images/cepheus.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "cetus",
    "name": "Cetus",
    "clue": "I am a constellation traditionally represented by the sea monster.",
    "fact": "Cetus is one of the 88 official constellations. Its traditional figure is the sea monster.",
    "image": "images/cetus.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "chamaeleon",
    "name": "Chamaeleon",
    "clue": "I am a constellation traditionally represented by the chameleon.",
    "fact": "Chamaeleon is one of the 88 official constellations. Its traditional figure is the chameleon.",
    "image": "images/chamaeleon.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "circinus",
    "name": "Circinus",
    "clue": "I am a constellation traditionally represented by the compasses.",
    "fact": "Circinus is one of the 88 official constellations. Its traditional figure is the compasses.",
    "image": "images/circinus.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "columba",
    "name": "Columba",
    "clue": "I am a constellation traditionally represented by the dove.",
    "fact": "Columba is one of the 88 official constellations. Its traditional figure is the dove.",
    "image": "images/columba.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "coma-berenices",
    "name": "Coma Berenices",
    "clue": "I am a constellation traditionally represented by the berenice’s hair.",
    "fact": "Coma Berenices is one of the 88 official constellations. Its traditional figure is the berenice’s hair.",
    "image": "images/coma-berenices.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "corona-australis",
    "name": "Corona Australis",
    "clue": "I am a constellation traditionally represented by the southern crown.",
    "fact": "Corona Australis is one of the 88 official constellations. Its traditional figure is the southern crown.",
    "image": "images/corona-australis.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "corona-borealis",
    "name": "Corona Borealis",
    "clue": "I am a constellation traditionally represented by the northern crown.",
    "fact": "Corona Borealis is one of the 88 official constellations. Its traditional figure is the northern crown.",
    "image": "images/corona-borealis.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "corvus",
    "name": "Corvus",
    "clue": "I am a constellation traditionally represented by the crow.",
    "fact": "Corvus is one of the 88 official constellations. Its traditional figure is the crow.",
    "image": "images/corvus.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "crater",
    "name": "Crater",
    "clue": "I am a constellation traditionally represented by the cup.",
    "fact": "Crater is one of the 88 official constellations. Its traditional figure is the cup.",
    "image": "images/crater.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "crux",
    "name": "Crux",
    "clue": "I am a constellation traditionally represented by the southern cross.",
    "fact": "Crux is one of the 88 official constellations. Its traditional figure is the southern cross.",
    "image": "images/crux.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "cygnus",
    "name": "Cygnus",
    "clue": "I am a constellation traditionally represented by the swan.",
    "fact": "Cygnus is one of the 88 official constellations. Its traditional figure is the swan.",
    "image": "images/cygnus.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "delphinus",
    "name": "Delphinus",
    "clue": "I am a constellation traditionally represented by the dolphin.",
    "fact": "Delphinus is one of the 88 official constellations. Its traditional figure is the dolphin.",
    "image": "images/delphinus.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "dorado",
    "name": "Dorado",
    "clue": "I am a constellation traditionally represented by the dolphinfish.",
    "fact": "Dorado is one of the 88 official constellations. Its traditional figure is the dolphinfish.",
    "image": "images/dorado.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "draco",
    "name": "Draco",
    "clue": "I am a constellation traditionally represented by the dragon.",
    "fact": "Draco is one of the 88 official constellations. Its traditional figure is the dragon.",
    "image": "images/draco.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "equuleus",
    "name": "Equuleus",
    "clue": "I am a constellation traditionally represented by the little horse.",
    "fact": "Equuleus is one of the 88 official constellations. Its traditional figure is the little horse.",
    "image": "images/equuleus.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "eridanus",
    "name": "Eridanus",
    "clue": "I am a constellation traditionally represented by the river.",
    "fact": "Eridanus is one of the 88 official constellations. Its traditional figure is the river.",
    "image": "images/eridanus.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "fornax",
    "name": "Fornax",
    "clue": "I am a constellation traditionally represented by the furnace.",
    "fact": "Fornax is one of the 88 official constellations. Its traditional figure is the furnace.",
    "image": "images/fornax.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "gemini",
    "name": "Gemini",
    "clue": "I am a constellation traditionally represented by the twins.",
    "fact": "Gemini is one of the 88 official constellations. Its traditional figure is the twins.",
    "image": "images/gemini.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "grus",
    "name": "Grus",
    "clue": "I am a constellation traditionally represented by the crane.",
    "fact": "Grus is one of the 88 official constellations. Its traditional figure is the crane.",
    "image": "images/grus.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "hercules",
    "name": "Hercules",
    "clue": "I am a constellation traditionally represented by the hero hercules.",
    "fact": "Hercules is one of the 88 official constellations. Its traditional figure is the hero hercules.",
    "image": "images/hercules.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "horologium",
    "name": "Horologium",
    "clue": "I am a constellation traditionally represented by the clock.",
    "fact": "Horologium is one of the 88 official constellations. Its traditional figure is the clock.",
    "image": "images/horologium.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "hydra",
    "name": "Hydra",
    "clue": "I am a constellation traditionally represented by the water snake.",
    "fact": "Hydra is one of the 88 official constellations. Its traditional figure is the water snake.",
    "image": "images/hydra.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "hydrus",
    "name": "Hydrus",
    "clue": "I am a constellation traditionally represented by the small water snake.",
    "fact": "Hydrus is one of the 88 official constellations. Its traditional figure is the small water snake.",
    "image": "images/hydrus.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "indus",
    "name": "Indus",
    "clue": "I am a constellation traditionally represented by the indian.",
    "fact": "Indus is one of the 88 official constellations. Its traditional figure is the indian.",
    "image": "images/indus.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "lacerta",
    "name": "Lacerta",
    "clue": "I am a constellation traditionally represented by the lizard.",
    "fact": "Lacerta is one of the 88 official constellations. Its traditional figure is the lizard.",
    "image": "images/lacerta.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "leo",
    "name": "Leo",
    "clue": "I am a constellation traditionally represented by the lion.",
    "fact": "Leo is one of the 88 official constellations. Its traditional figure is the lion.",
    "image": "images/leo.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "leo-minor",
    "name": "Leo Minor",
    "clue": "I am a constellation traditionally represented by the little lion.",
    "fact": "Leo Minor is one of the 88 official constellations. Its traditional figure is the little lion.",
    "image": "images/leo-minor.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "lepus",
    "name": "Lepus",
    "clue": "I am a constellation traditionally represented by the hare.",
    "fact": "Lepus is one of the 88 official constellations. Its traditional figure is the hare.",
    "image": "images/lepus.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "libra",
    "name": "Libra",
    "clue": "I am a constellation traditionally represented by the scales.",
    "fact": "Libra is one of the 88 official constellations. Its traditional figure is the scales.",
    "image": "images/libra.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "lupus",
    "name": "Lupus",
    "clue": "I am a constellation traditionally represented by the wolf.",
    "fact": "Lupus is one of the 88 official constellations. Its traditional figure is the wolf.",
    "image": "images/lupus.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "lynx",
    "name": "Lynx",
    "clue": "I am a constellation traditionally represented by the lynx.",
    "fact": "Lynx is one of the 88 official constellations. Its traditional figure is the lynx.",
    "image": "images/lynx.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "lyra",
    "name": "Lyra",
    "clue": "I am a constellation traditionally represented by the lyre.",
    "fact": "Lyra is one of the 88 official constellations. Its traditional figure is the lyre.",
    "image": "images/lyra.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "mensa",
    "name": "Mensa",
    "clue": "I am a constellation traditionally represented by the table mountain.",
    "fact": "Mensa is one of the 88 official constellations. Its traditional figure is the table mountain.",
    "image": "images/mensa.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "microscopium",
    "name": "Microscopium",
    "clue": "I am a constellation traditionally represented by the microscope.",
    "fact": "Microscopium is one of the 88 official constellations. Its traditional figure is the microscope.",
    "image": "images/microscopium.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "monoceros",
    "name": "Monoceros",
    "clue": "I am a constellation traditionally represented by the unicorn.",
    "fact": "Monoceros is one of the 88 official constellations. Its traditional figure is the unicorn.",
    "image": "images/monoceros.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "musca",
    "name": "Musca",
    "clue": "I am a constellation traditionally represented by the fly.",
    "fact": "Musca is one of the 88 official constellations. Its traditional figure is the fly.",
    "image": "images/musca.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "norma",
    "name": "Norma",
    "clue": "I am a constellation traditionally represented by the carpenter’s square.",
    "fact": "Norma is one of the 88 official constellations. Its traditional figure is the carpenter’s square.",
    "image": "images/norma.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "octans",
    "name": "Octans",
    "clue": "I am a constellation traditionally represented by the octant.",
    "fact": "Octans is one of the 88 official constellations. Its traditional figure is the octant.",
    "image": "images/octans.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "ophiuchus",
    "name": "Ophiuchus",
    "clue": "I am a constellation traditionally represented by the serpent bearer.",
    "fact": "Ophiuchus is one of the 88 official constellations. Its traditional figure is the serpent bearer.",
    "image": "images/ophiuchus.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "orion",
    "name": "Orion",
    "clue": "I am a constellation traditionally represented by the hunter.",
    "fact": "Orion is one of the 88 official constellations. Its traditional figure is the hunter.",
    "image": "images/orion.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "pavo",
    "name": "Pavo",
    "clue": "I am a constellation traditionally represented by the peacock.",
    "fact": "Pavo is one of the 88 official constellations. Its traditional figure is the peacock.",
    "image": "images/pavo.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "pegasus",
    "name": "Pegasus",
    "clue": "I am a constellation traditionally represented by the winged horse.",
    "fact": "Pegasus is one of the 88 official constellations. Its traditional figure is the winged horse.",
    "image": "images/pegasus.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "perseus",
    "name": "Perseus",
    "clue": "I am a constellation traditionally represented by the hero perseus.",
    "fact": "Perseus is one of the 88 official constellations. Its traditional figure is the hero perseus.",
    "image": "images/perseus.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "phoenix",
    "name": "Phoenix",
    "clue": "I am a constellation traditionally represented by the phoenix.",
    "fact": "Phoenix is one of the 88 official constellations. Its traditional figure is the phoenix.",
    "image": "images/phoenix.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "pictor",
    "name": "Pictor",
    "clue": "I am a constellation traditionally represented by the painter’s easel.",
    "fact": "Pictor is one of the 88 official constellations. Its traditional figure is the painter’s easel.",
    "image": "images/pictor.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "pisces",
    "name": "Pisces",
    "clue": "I am a constellation traditionally represented by the fishes.",
    "fact": "Pisces is one of the 88 official constellations. Its traditional figure is the fishes.",
    "image": "images/pisces.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "piscis-austrinus",
    "name": "Piscis Austrinus",
    "clue": "I am a constellation traditionally represented by the southern fish.",
    "fact": "Piscis Austrinus is one of the 88 official constellations. Its traditional figure is the southern fish.",
    "image": "images/piscis-austrinus.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "puppis",
    "name": "Puppis",
    "clue": "I am a constellation traditionally represented by the stern.",
    "fact": "Puppis is one of the 88 official constellations. Its traditional figure is the stern.",
    "image": "images/puppis.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "pyxis",
    "name": "Pyxis",
    "clue": "I am a constellation traditionally represented by the mariner’s compass.",
    "fact": "Pyxis is one of the 88 official constellations. Its traditional figure is the mariner’s compass.",
    "image": "images/pyxis.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "reticulum",
    "name": "Reticulum",
    "clue": "I am a constellation traditionally represented by the reticle.",
    "fact": "Reticulum is one of the 88 official constellations. Its traditional figure is the reticle.",
    "image": "images/reticulum.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "sagitta",
    "name": "Sagitta",
    "clue": "I am a constellation traditionally represented by the arrow.",
    "fact": "Sagitta is one of the 88 official constellations. Its traditional figure is the arrow.",
    "image": "images/sagitta.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "sagittarius",
    "name": "Sagittarius",
    "clue": "I am a constellation traditionally represented by the archer.",
    "fact": "Sagittarius is one of the 88 official constellations. Its traditional figure is the archer.",
    "image": "images/sagittarius.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "scorpius",
    "name": "Scorpius",
    "clue": "I am a constellation traditionally represented by the scorpion.",
    "fact": "Scorpius is one of the 88 official constellations. Its traditional figure is the scorpion.",
    "image": "images/scorpius.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "sculptor",
    "name": "Sculptor",
    "clue": "I am a constellation traditionally represented by the sculptor.",
    "fact": "Sculptor is one of the 88 official constellations. Its traditional figure is the sculptor.",
    "image": "images/sculptor.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "scutum",
    "name": "Scutum",
    "clue": "I am a constellation traditionally represented by the shield.",
    "fact": "Scutum is one of the 88 official constellations. Its traditional figure is the shield.",
    "image": "images/scutum.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "serpens",
    "name": "Serpens",
    "clue": "I am a constellation traditionally represented by the serpent.",
    "fact": "Serpens is one of the 88 official constellations. Its traditional figure is the serpent.",
    "image": "images/serpens.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "sextans",
    "name": "Sextans",
    "clue": "I am a constellation traditionally represented by the sextant.",
    "fact": "Sextans is one of the 88 official constellations. Its traditional figure is the sextant.",
    "image": "images/sextans.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "taurus",
    "name": "Taurus",
    "clue": "I am a constellation traditionally represented by the bull.",
    "fact": "Taurus is one of the 88 official constellations. Its traditional figure is the bull.",
    "image": "images/taurus.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "telescopium",
    "name": "Telescopium",
    "clue": "I am a constellation traditionally represented by the telescope.",
    "fact": "Telescopium is one of the 88 official constellations. Its traditional figure is the telescope.",
    "image": "images/telescopium.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "triangulum",
    "name": "Triangulum",
    "clue": "I am a constellation traditionally represented by the triangle.",
    "fact": "Triangulum is one of the 88 official constellations. Its traditional figure is the triangle.",
    "image": "images/triangulum.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "triangulum-australe",
    "name": "Triangulum Australe",
    "clue": "I am a constellation traditionally represented by the southern triangle.",
    "fact": "Triangulum Australe is one of the 88 official constellations. Its traditional figure is the southern triangle.",
    "image": "images/triangulum-australe.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "tucana",
    "name": "Tucana",
    "clue": "I am a constellation traditionally represented by the toucan.",
    "fact": "Tucana is one of the 88 official constellations. Its traditional figure is the toucan.",
    "image": "images/tucana.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "ursa-major",
    "name": "Ursa Major",
    "clue": "I am a constellation traditionally represented by the great bear.",
    "fact": "Ursa Major is one of the 88 official constellations. Its traditional figure is the great bear.",
    "image": "images/ursa-major.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "ursa-minor",
    "name": "Ursa Minor",
    "clue": "I am a constellation traditionally represented by the little bear.",
    "fact": "Ursa Minor is one of the 88 official constellations. Its traditional figure is the little bear.",
    "image": "images/ursa-minor.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "vela",
    "name": "Vela",
    "clue": "I am a constellation traditionally represented by the sails.",
    "fact": "Vela is one of the 88 official constellations. Its traditional figure is the sails.",
    "image": "images/vela.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "virgo",
    "name": "Virgo",
    "clue": "I am a constellation traditionally represented by the maiden.",
    "fact": "Virgo is one of the 88 official constellations. Its traditional figure is the maiden.",
    "image": "images/virgo.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "volans",
    "name": "Volans",
    "clue": "I am a constellation traditionally represented by the flying fish.",
    "fact": "Volans is one of the 88 official constellations. Its traditional figure is the flying fish.",
    "image": "images/volans.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "vulpecula",
    "name": "Vulpecula",
    "clue": "I am a constellation traditionally represented by the little fox.",
    "fact": "Vulpecula is one of the 88 official constellations. Its traditional figure is the little fox.",
    "image": "images/vulpecula.svg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"
  },
  {
    "id": "sirius",
    "name": "Sirius",
    "clue": "I am a named star in the constellation Canis Major.",
    "fact": "Sirius is the brightest star in Earth’s night sky.",
    "image": "images/sirius.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "adhara",
    "name": "Adhara",
    "clue": "I am a named star in the constellation Canis Major.",
    "fact": "Adhara is a named star in Canis Major. Stars shine by producing their own light.",
    "image": "images/adhara.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "wezen",
    "name": "Wezen",
    "clue": "I am a named star in the constellation Canis Major.",
    "fact": "Wezen is a named star in Canis Major. Stars shine by producing their own light.",
    "image": "images/wezen.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "mirzam",
    "name": "Mirzam",
    "clue": "I am a named star in the constellation Canis Major.",
    "fact": "Mirzam is a named star in Canis Major. Stars shine by producing their own light.",
    "image": "images/mirzam.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "aludra",
    "name": "Aludra",
    "clue": "I am a named star in the constellation Canis Major.",
    "fact": "Aludra is a named star in Canis Major. Stars shine by producing their own light.",
    "image": "images/aludra.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "canopus",
    "name": "Canopus",
    "clue": "I am a named star in the constellation Carina.",
    "fact": "Canopus is a named star in Carina. Stars shine by producing their own light.",
    "image": "images/canopus.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "miaplacidus",
    "name": "Miaplacidus",
    "clue": "I am a named star in the constellation Carina.",
    "fact": "Miaplacidus is a named star in Carina. Stars shine by producing their own light.",
    "image": "images/miaplacidus.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "avior",
    "name": "Avior",
    "clue": "I am a named star in the constellation Carina.",
    "fact": "Avior is a named star in Carina. Stars shine by producing their own light.",
    "image": "images/avior.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "aspidiske",
    "name": "Aspidiske",
    "clue": "I am a named star in the constellation Carina.",
    "fact": "Aspidiske is a named star in Carina. Stars shine by producing their own light.",
    "image": "images/aspidiske.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "arcturus",
    "name": "Arcturus",
    "clue": "I am a named star in the constellation Boötes.",
    "fact": "Arcturus is a named star in Boötes. Stars shine by producing their own light.",
    "image": "images/arcturus.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "izar",
    "name": "Izar",
    "clue": "I am a named star in the constellation Boötes.",
    "fact": "Izar is a named star in Boötes. Stars shine by producing their own light.",
    "image": "images/izar.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "muphrid",
    "name": "Muphrid",
    "clue": "I am a named star in the constellation Boötes.",
    "fact": "Muphrid is a named star in Boötes. Stars shine by producing their own light.",
    "image": "images/muphrid.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "nekkar",
    "name": "Nekkar",
    "clue": "I am a named star in the constellation Boötes.",
    "fact": "Nekkar is a named star in Boötes. Stars shine by producing their own light.",
    "image": "images/nekkar.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "rigil",
    "name": "Rigil",
    "clue": "I am a named star in the constellation Centaurus.",
    "fact": "Rigil is a named star in Centaurus. Stars shine by producing their own light.",
    "image": "images/rigil.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "kentaurus",
    "name": "Kentaurus",
    "clue": "I am a named star in the constellation Centaurus.",
    "fact": "Kentaurus is a named star in Centaurus. Stars shine by producing their own light.",
    "image": "images/kentaurus.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "toliman",
    "name": "Toliman",
    "clue": "I am a named star in the constellation Centaurus.",
    "fact": "Toliman is a named star in Centaurus. Stars shine by producing their own light.",
    "image": "images/toliman.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "hadar",
    "name": "Hadar",
    "clue": "I am a named star in the constellation Centaurus.",
    "fact": "Hadar is a named star in Centaurus. Stars shine by producing their own light.",
    "image": "images/hadar.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "menkent",
    "name": "Menkent",
    "clue": "I am a named star in the constellation Centaurus.",
    "fact": "Menkent is a named star in Centaurus. Stars shine by producing their own light.",
    "image": "images/menkent.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "vega",
    "name": "Vega",
    "clue": "I am a named star in the constellation Lyra.",
    "fact": "Vega is one of the three bright stars of the Summer Triangle.",
    "image": "images/vega.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "sheliak",
    "name": "Sheliak",
    "clue": "I am a named star in the constellation Lyra.",
    "fact": "Sheliak is a named star in Lyra. Stars shine by producing their own light.",
    "image": "images/sheliak.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "sulafat",
    "name": "Sulafat",
    "clue": "I am a named star in the constellation Lyra.",
    "fact": "Sulafat is a named star in Lyra. Stars shine by producing their own light.",
    "image": "images/sulafat.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "capella",
    "name": "Capella",
    "clue": "I am a named star in the constellation Auriga.",
    "fact": "Capella is a named star in Auriga. Stars shine by producing their own light.",
    "image": "images/capella.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "menkalinan",
    "name": "Menkalinan",
    "clue": "I am a named star in the constellation Auriga.",
    "fact": "Menkalinan is a named star in Auriga. Stars shine by producing their own light.",
    "image": "images/menkalinan.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "mahasim",
    "name": "Mahasim",
    "clue": "I am a named star in the constellation Auriga.",
    "fact": "Mahasim is a named star in Auriga. Stars shine by producing their own light.",
    "image": "images/mahasim.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "hassaleh",
    "name": "Hassaleh",
    "clue": "I am a named star in the constellation Auriga.",
    "fact": "Hassaleh is a named star in Auriga. Stars shine by producing their own light.",
    "image": "images/hassaleh.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "rigel",
    "name": "Rigel",
    "clue": "I am a named star in the constellation Orion.",
    "fact": "Rigel is a hot blue-white supergiant star.",
    "image": "images/rigel.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "betelgeuse",
    "name": "Betelgeuse",
    "clue": "I am a named star in the constellation Orion.",
    "fact": "Betelgeuse is a red supergiant star.",
    "image": "images/betelgeuse.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "bellatrix",
    "name": "Bellatrix",
    "clue": "I am a named star in the constellation Orion.",
    "fact": "Bellatrix is a named star in Orion. Stars shine by producing their own light.",
    "image": "images/bellatrix.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "mintaka",
    "name": "Mintaka",
    "clue": "I am a named star in the constellation Orion.",
    "fact": "Mintaka is a named star in Orion. Stars shine by producing their own light.",
    "image": "images/mintaka.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "alnilam",
    "name": "Alnilam",
    "clue": "I am a named star in the constellation Orion.",
    "fact": "Alnilam is a named star in Orion. Stars shine by producing their own light.",
    "image": "images/alnilam.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "alnitak",
    "name": "Alnitak",
    "clue": "I am a named star in the constellation Orion.",
    "fact": "Alnitak is a named star in Orion. Stars shine by producing their own light.",
    "image": "images/alnitak.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "saiph",
    "name": "Saiph",
    "clue": "I am a named star in the constellation Orion.",
    "fact": "Saiph is a named star in Orion. Stars shine by producing their own light.",
    "image": "images/saiph.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "meissa",
    "name": "Meissa",
    "clue": "I am a named star in the constellation Orion.",
    "fact": "Meissa is a named star in Orion. Stars shine by producing their own light.",
    "image": "images/meissa.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "procyon",
    "name": "Procyon",
    "clue": "I am a named star in the constellation Canis Minor.",
    "fact": "Procyon has a faint white dwarf companion.",
    "image": "images/procyon.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "gomeisa",
    "name": "Gomeisa",
    "clue": "I am a named star in the constellation Canis Minor.",
    "fact": "Gomeisa is a named star in Canis Minor. Stars shine by producing their own light.",
    "image": "images/gomeisa.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "achernar",
    "name": "Achernar",
    "clue": "I am a named star in the constellation Eridanus.",
    "fact": "Achernar is a named star in Eridanus. Stars shine by producing their own light.",
    "image": "images/achernar.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "cursa",
    "name": "Cursa",
    "clue": "I am a named star in the constellation Eridanus.",
    "fact": "Cursa is a named star in Eridanus. Stars shine by producing their own light.",
    "image": "images/cursa.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "acamar",
    "name": "Acamar",
    "clue": "I am a named star in the constellation Eridanus.",
    "fact": "Acamar is a named star in Eridanus. Stars shine by producing their own light.",
    "image": "images/acamar.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "zaurak",
    "name": "Zaurak",
    "clue": "I am a named star in the constellation Eridanus.",
    "fact": "Zaurak is a named star in Eridanus. Stars shine by producing their own light.",
    "image": "images/zaurak.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "aldebaran",
    "name": "Aldebaran",
    "clue": "I am a named star in the constellation Taurus.",
    "fact": "Aldebaran is an orange giant star.",
    "image": "images/aldebaran.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "elnath",
    "name": "Elnath",
    "clue": "I am a named star in the constellation Taurus.",
    "fact": "Elnath is a named star in Taurus. Stars shine by producing their own light.",
    "image": "images/elnath.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "alcyone",
    "name": "Alcyone",
    "clue": "I am a named star in the constellation Taurus.",
    "fact": "Alcyone is a named star in Taurus. Stars shine by producing their own light.",
    "image": "images/alcyone.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "maia",
    "name": "Maia",
    "clue": "I am a named star in the constellation Taurus.",
    "fact": "Maia is a named star in Taurus. Stars shine by producing their own light.",
    "image": "images/maia.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "electra",
    "name": "Electra",
    "clue": "I am a named star in the constellation Taurus.",
    "fact": "Electra is a named star in Taurus. Stars shine by producing their own light.",
    "image": "images/electra.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "merope",
    "name": "Merope",
    "clue": "I am a named star in the constellation Taurus.",
    "fact": "Merope is a named star in Taurus. Stars shine by producing their own light.",
    "image": "images/merope.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "taygeta",
    "name": "Taygeta",
    "clue": "I am a named star in the constellation Taurus.",
    "fact": "Taygeta is a named star in Taurus. Stars shine by producing their own light.",
    "image": "images/taygeta.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "pleione",
    "name": "Pleione",
    "clue": "I am a named star in the constellation Taurus.",
    "fact": "Pleione is a named star in Taurus. Stars shine by producing their own light.",
    "image": "images/pleione.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "antares",
    "name": "Antares",
    "clue": "I am a named star in the constellation Scorpius.",
    "fact": "Antares is a red supergiant star.",
    "image": "images/antares.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "shaula",
    "name": "Shaula",
    "clue": "I am a named star in the constellation Scorpius.",
    "fact": "Shaula is a named star in Scorpius. Stars shine by producing their own light.",
    "image": "images/shaula.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "sargas",
    "name": "Sargas",
    "clue": "I am a named star in the constellation Scorpius.",
    "fact": "Sargas is a named star in Scorpius. Stars shine by producing their own light.",
    "image": "images/sargas.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "dschubba",
    "name": "Dschubba",
    "clue": "I am a named star in the constellation Scorpius.",
    "fact": "Dschubba is a named star in Scorpius. Stars shine by producing their own light.",
    "image": "images/dschubba.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "acrab",
    "name": "Acrab",
    "clue": "I am a named star in the constellation Scorpius.",
    "fact": "Acrab is a named star in Scorpius. Stars shine by producing their own light.",
    "image": "images/acrab.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "lesath",
    "name": "Lesath",
    "clue": "I am a named star in the constellation Scorpius.",
    "fact": "Lesath is a named star in Scorpius. Stars shine by producing their own light.",
    "image": "images/lesath.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "pollux",
    "name": "Pollux",
    "clue": "I am a named star in the constellation Gemini.",
    "fact": "Pollux is a named star in Gemini. Stars shine by producing their own light.",
    "image": "images/pollux.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "castor",
    "name": "Castor",
    "clue": "I am a named star in the constellation Gemini.",
    "fact": "Castor is a named star in Gemini. Stars shine by producing their own light.",
    "image": "images/castor.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "alhena",
    "name": "Alhena",
    "clue": "I am a named star in the constellation Gemini.",
    "fact": "Alhena is a named star in Gemini. Stars shine by producing their own light.",
    "image": "images/alhena.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "wasat",
    "name": "Wasat",
    "clue": "I am a named star in the constellation Gemini.",
    "fact": "Wasat is a named star in Gemini. Stars shine by producing their own light.",
    "image": "images/wasat.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "mebsuta",
    "name": "Mebsuta",
    "clue": "I am a named star in the constellation Gemini.",
    "fact": "Mebsuta is a named star in Gemini. Stars shine by producing their own light.",
    "image": "images/mebsuta.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "mekbuda",
    "name": "Mekbuda",
    "clue": "I am a named star in the constellation Gemini.",
    "fact": "Mekbuda is a named star in Gemini. Stars shine by producing their own light.",
    "image": "images/mekbuda.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "deneb",
    "name": "Deneb",
    "clue": "I am a named star in the constellation Cygnus.",
    "fact": "Deneb is one of the three bright stars of the Summer Triangle.",
    "image": "images/deneb.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "sadr",
    "name": "Sadr",
    "clue": "I am a named star in the constellation Cygnus.",
    "fact": "Sadr is a named star in Cygnus. Stars shine by producing their own light.",
    "image": "images/sadr.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "gienah",
    "name": "Gienah",
    "clue": "I am a named star in the constellation Cygnus.",
    "fact": "Gienah is a named star in Cygnus. Stars shine by producing their own light.",
    "image": "images/gienah.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "albireo",
    "name": "Albireo",
    "clue": "I am a named star in the constellation Cygnus.",
    "fact": "Albireo is a named star in Cygnus. Stars shine by producing their own light.",
    "image": "images/albireo.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "altair",
    "name": "Altair",
    "clue": "I am a named star in the constellation Aquila.",
    "fact": "Altair spins very quickly.",
    "image": "images/altair.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "tarazed",
    "name": "Tarazed",
    "clue": "I am a named star in the constellation Aquila.",
    "fact": "Tarazed is a named star in Aquila. Stars shine by producing their own light.",
    "image": "images/tarazed.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "alshain",
    "name": "Alshain",
    "clue": "I am a named star in the constellation Aquila.",
    "fact": "Alshain is a named star in Aquila. Stars shine by producing their own light.",
    "image": "images/alshain.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "regulus",
    "name": "Regulus",
    "clue": "I am a named star in the constellation Leo.",
    "fact": "Regulus is a named star in Leo. Stars shine by producing their own light.",
    "image": "images/regulus.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "denebola",
    "name": "Denebola",
    "clue": "I am a named star in the constellation Leo.",
    "fact": "Denebola is a named star in Leo. Stars shine by producing their own light.",
    "image": "images/denebola.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "algieba",
    "name": "Algieba",
    "clue": "I am a named star in the constellation Leo.",
    "fact": "Algieba is a named star in Leo. Stars shine by producing their own light.",
    "image": "images/algieba.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "zosma",
    "name": "Zosma",
    "clue": "I am a named star in the constellation Leo.",
    "fact": "Zosma is a named star in Leo. Stars shine by producing their own light.",
    "image": "images/zosma.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "chertan",
    "name": "Chertan",
    "clue": "I am a named star in the constellation Leo.",
    "fact": "Chertan is a named star in Leo. Stars shine by producing their own light.",
    "image": "images/chertan.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "spica",
    "name": "Spica",
    "clue": "I am a named star in the constellation Virgo.",
    "fact": "Spica is a named star in Virgo. Stars shine by producing their own light.",
    "image": "images/spica.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "porrima",
    "name": "Porrima",
    "clue": "I am a named star in the constellation Virgo.",
    "fact": "Porrima is a named star in Virgo. Stars shine by producing their own light.",
    "image": "images/porrima.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "vindemiatrix",
    "name": "Vindemiatrix",
    "clue": "I am a named star in the constellation Virgo.",
    "fact": "Vindemiatrix is a named star in Virgo. Stars shine by producing their own light.",
    "image": "images/vindemiatrix.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "fomalhaut",
    "name": "Fomalhaut",
    "clue": "I am a named star in the constellation Piscis Austrinus.",
    "fact": "Fomalhaut is a named star in Piscis Austrinus. Stars shine by producing their own light.",
    "image": "images/fomalhaut.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "polaris",
    "name": "Polaris",
    "clue": "I am a named star in the constellation Ursa Minor.",
    "fact": "Polaris lies close to the north celestial pole, making it useful for finding north.",
    "image": "images/polaris.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "kochab",
    "name": "Kochab",
    "clue": "I am a named star in the constellation Ursa Minor.",
    "fact": "Kochab is a named star in Ursa Minor. Stars shine by producing their own light.",
    "image": "images/kochab.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "pherkad",
    "name": "Pherkad",
    "clue": "I am a named star in the constellation Ursa Minor.",
    "fact": "Pherkad is a named star in Ursa Minor. Stars shine by producing their own light.",
    "image": "images/pherkad.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "dubhe",
    "name": "Dubhe",
    "clue": "I am a named star in the constellation Ursa Major.",
    "fact": "Dubhe is a named star in Ursa Major. Stars shine by producing their own light.",
    "image": "images/dubhe.svg",
    "category": "star",
    "family": "star",
    "source": "https://iauarchive.eso.org/public/themes/naming_stars/"
  },
  {
    "id": "crab-nebula-m1",
    "name": "Crab Nebula (M1)",
    "clue": "I am a supernova remnant in the direction of Taurus.",
    "fact": "M1 is a supernova remnant seen in Taurus. It contains material left behind by an exploded star.",
    "image": "images/crab-nebula-m1.svg",
    "category": "nebula",
    "family": "nebula",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-2",
    "name": "Messier 2",
    "clue": "I am a globular star cluster in the direction of Aquarius.",
    "fact": "M2 is a globular star cluster seen in Aquarius. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "images/messier-2.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-3",
    "name": "Messier 3",
    "clue": "I am a globular star cluster in the direction of Canes Venatici.",
    "fact": "M3 is a globular star cluster seen in Canes Venatici. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "images/messier-3.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-4",
    "name": "Messier 4",
    "clue": "I am a globular star cluster in the direction of Scorpius.",
    "fact": "M4 is a globular star cluster seen in Scorpius. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "images/messier-4.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-5",
    "name": "Messier 5",
    "clue": "I am a globular star cluster in the direction of Serpens.",
    "fact": "M5 is a globular star cluster seen in Serpens. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "images/messier-5.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "butterfly-cluster-m6",
    "name": "Butterfly Cluster (M6)",
    "clue": "I am a open star cluster in the direction of Scorpius.",
    "fact": "M6 is a open star cluster seen in Scorpius. It is a group of stars that formed together.",
    "image": "images/butterfly-cluster-m6.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "ptolemy-s-cluster-m7",
    "name": "Ptolemy’s Cluster (M7)",
    "clue": "I am a open star cluster in the direction of Scorpius.",
    "fact": "M7 is a open star cluster seen in Scorpius. It is a group of stars that formed together.",
    "image": "images/ptolemy-s-cluster-m7.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "lagoon-nebula-m8",
    "name": "Lagoon Nebula (M8)",
    "clue": "I am a nebula in the direction of Sagittarius.",
    "fact": "M8 is a nebula seen in Sagittarius. Nebulae contain gas and dust in space.",
    "image": "images/lagoon-nebula-m8.svg",
    "category": "nebula",
    "family": "nebula",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-9",
    "name": "Messier 9",
    "clue": "I am a globular star cluster in the direction of Ophiuchus.",
    "fact": "M9 is a globular star cluster seen in Ophiuchus. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "images/messier-9.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-10",
    "name": "Messier 10",
    "clue": "I am a globular star cluster in the direction of Ophiuchus.",
    "fact": "M10 is a globular star cluster seen in Ophiuchus. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "images/messier-10.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "wild-duck-cluster-m11",
    "name": "Wild Duck Cluster (M11)",
    "clue": "I am a open star cluster in the direction of Scutum.",
    "fact": "M11 is a open star cluster seen in Scutum. It is a group of stars that formed together.",
    "image": "images/wild-duck-cluster-m11.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-12",
    "name": "Messier 12",
    "clue": "I am a globular star cluster in the direction of Ophiuchus.",
    "fact": "M12 is a globular star cluster seen in Ophiuchus. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "images/messier-12.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "hercules-globular-cluster-m13",
    "name": "Hercules Globular Cluster (M13)",
    "clue": "I am a globular star cluster in the direction of Hercules.",
    "fact": "M13 is a globular star cluster seen in Hercules. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "images/hercules-globular-cluster-m13.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-14",
    "name": "Messier 14",
    "clue": "I am a globular star cluster in the direction of Ophiuchus.",
    "fact": "M14 is a globular star cluster seen in Ophiuchus. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "images/messier-14.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-15",
    "name": "Messier 15",
    "clue": "I am a globular star cluster in the direction of Pegasus.",
    "fact": "M15 is a globular star cluster seen in Pegasus. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "images/messier-15.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "eagle-nebula-m16",
    "name": "Eagle Nebula (M16)",
    "clue": "I am a nebula in the direction of Serpens.",
    "fact": "M16 is a nebula seen in Serpens. Nebulae contain gas and dust in space.",
    "image": "images/eagle-nebula-m16.svg",
    "category": "nebula",
    "family": "nebula",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "omega-nebula-m17",
    "name": "Omega Nebula (M17)",
    "clue": "I am a nebula in the direction of Sagittarius.",
    "fact": "M17 is a nebula seen in Sagittarius. Nebulae contain gas and dust in space.",
    "image": "images/omega-nebula-m17.svg",
    "category": "nebula",
    "family": "nebula",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-18",
    "name": "Messier 18",
    "clue": "I am a open star cluster in the direction of Sagittarius.",
    "fact": "M18 is a open star cluster seen in Sagittarius. It is a group of stars that formed together.",
    "image": "images/messier-18.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-19",
    "name": "Messier 19",
    "clue": "I am a globular star cluster in the direction of Ophiuchus.",
    "fact": "M19 is a globular star cluster seen in Ophiuchus. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "images/messier-19.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "trifid-nebula-m20",
    "name": "Trifid Nebula (M20)",
    "clue": "I am a nebula in the direction of Sagittarius.",
    "fact": "M20 is a nebula seen in Sagittarius. Nebulae contain gas and dust in space.",
    "image": "images/trifid-nebula-m20.svg",
    "category": "nebula",
    "family": "nebula",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-21",
    "name": "Messier 21",
    "clue": "I am a open star cluster in the direction of Sagittarius.",
    "fact": "M21 is a open star cluster seen in Sagittarius. It is a group of stars that formed together.",
    "image": "images/messier-21.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-22",
    "name": "Messier 22",
    "clue": "I am a globular star cluster in the direction of Sagittarius.",
    "fact": "M22 is a globular star cluster seen in Sagittarius. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "images/messier-22.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-23",
    "name": "Messier 23",
    "clue": "I am a open star cluster in the direction of Sagittarius.",
    "fact": "M23 is a open star cluster seen in Sagittarius. It is a group of stars that formed together.",
    "image": "images/messier-23.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "sagittarius-star-cloud-m24",
    "name": "Sagittarius Star Cloud (M24)",
    "clue": "I am a star cloud in the direction of Sagittarius.",
    "fact": "M24 is a star cloud seen in Sagittarius. It is a view of many stars in the Milky Way.",
    "image": "images/sagittarius-star-cloud-m24.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-25",
    "name": "Messier 25",
    "clue": "I am a open star cluster in the direction of Sagittarius.",
    "fact": "M25 is a open star cluster seen in Sagittarius. It is a group of stars that formed together.",
    "image": "images/messier-25.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-26",
    "name": "Messier 26",
    "clue": "I am a open star cluster in the direction of Scutum.",
    "fact": "M26 is a open star cluster seen in Scutum. It is a group of stars that formed together.",
    "image": "images/messier-26.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "dumbbell-nebula-m27",
    "name": "Dumbbell Nebula (M27)",
    "clue": "I am a planetary nebula in the direction of Vulpecula.",
    "fact": "M27 is a planetary nebula seen in Vulpecula. It formed from material released by a dying star, not from a planet.",
    "image": "images/dumbbell-nebula-m27.svg",
    "category": "nebula",
    "family": "nebula",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-28",
    "name": "Messier 28",
    "clue": "I am a globular star cluster in the direction of Sagittarius.",
    "fact": "M28 is a globular star cluster seen in Sagittarius. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "images/messier-28.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-29",
    "name": "Messier 29",
    "clue": "I am a open star cluster in the direction of Cygnus.",
    "fact": "M29 is a open star cluster seen in Cygnus. It is a group of stars that formed together.",
    "image": "images/messier-29.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-30",
    "name": "Messier 30",
    "clue": "I am a globular star cluster in the direction of Capricornus.",
    "fact": "M30 is a globular star cluster seen in Capricornus. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "images/messier-30.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "andromeda-galaxy-m31",
    "name": "Andromeda Galaxy (M31)",
    "clue": "I am a spiral galaxy in the direction of Andromeda.",
    "fact": "M31 is a spiral galaxy seen in Andromeda. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "images/andromeda-galaxy-m31.svg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-32",
    "name": "Messier 32",
    "clue": "I am a elliptical galaxy in the direction of Andromeda.",
    "fact": "M32 is a elliptical galaxy seen in Andromeda. Elliptical galaxies have a rounded or stretched-out shape.",
    "image": "images/messier-32.svg",
    "category": "galaxy",
    "family": "galaxy",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "triangulum-galaxy-m33",
    "name": "Triangulum Galaxy (M33)",
    "clue": "I am a spiral galaxy in the direction of Triangulum.",
    "fact": "M33 is a spiral galaxy seen in Triangulum. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "images/triangulum-galaxy-m33.svg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-34",
    "name": "Messier 34",
    "clue": "I am a open star cluster in the direction of Perseus.",
    "fact": "M34 is a open star cluster seen in Perseus. It is a group of stars that formed together.",
    "image": "images/messier-34.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-35",
    "name": "Messier 35",
    "clue": "I am a open star cluster in the direction of Gemini.",
    "fact": "M35 is a open star cluster seen in Gemini. It is a group of stars that formed together.",
    "image": "images/messier-35.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-36",
    "name": "Messier 36",
    "clue": "I am a open star cluster in the direction of Auriga.",
    "fact": "M36 is a open star cluster seen in Auriga. It is a group of stars that formed together.",
    "image": "images/messier-36.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-37",
    "name": "Messier 37",
    "clue": "I am a open star cluster in the direction of Auriga.",
    "fact": "M37 is a open star cluster seen in Auriga. It is a group of stars that formed together.",
    "image": "images/messier-37.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-38",
    "name": "Messier 38",
    "clue": "I am a open star cluster in the direction of Auriga.",
    "fact": "M38 is a open star cluster seen in Auriga. It is a group of stars that formed together.",
    "image": "images/messier-38.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-39",
    "name": "Messier 39",
    "clue": "I am a open star cluster in the direction of Cygnus.",
    "fact": "M39 is a open star cluster seen in Cygnus. It is a group of stars that formed together.",
    "image": "images/messier-39.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-40",
    "name": "Messier 40",
    "clue": "I am a pair of stars in the direction of Ursa Major.",
    "fact": "M40 is a pair of stars seen in Ursa Major. The two stars appear close together in our sky.",
    "image": "images/messier-40.svg",
    "category": "star pair",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-41",
    "name": "Messier 41",
    "clue": "I am a open star cluster in the direction of Canis Major.",
    "fact": "M41 is a open star cluster seen in Canis Major. It is a group of stars that formed together.",
    "image": "images/messier-41.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "orion-nebula-m42",
    "name": "Orion Nebula (M42)",
    "clue": "I am a nebula in the direction of Orion.",
    "fact": "M42 is a nebula seen in Orion. Nebulae contain gas and dust in space.",
    "image": "images/orion-nebula-m42.svg",
    "category": "nebula",
    "family": "nebula",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "mairan-s-nebula-m43",
    "name": "Mairan’s Nebula (M43)",
    "clue": "I am a nebula in the direction of Orion.",
    "fact": "M43 is a nebula seen in Orion. Nebulae contain gas and dust in space.",
    "image": "images/mairan-s-nebula-m43.svg",
    "category": "nebula",
    "family": "nebula",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "beehive-cluster-m44",
    "name": "Beehive Cluster (M44)",
    "clue": "I am a open star cluster in the direction of Cancer.",
    "fact": "M44 is a open star cluster seen in Cancer. It is a group of stars that formed together.",
    "image": "images/beehive-cluster-m44.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "pleiades-m45",
    "name": "Pleiades (M45)",
    "clue": "I am a open star cluster in the direction of Taurus.",
    "fact": "M45 is a open star cluster seen in Taurus. It is a group of stars that formed together.",
    "image": "images/pleiades-m45.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-46",
    "name": "Messier 46",
    "clue": "I am a open star cluster in the direction of Puppis.",
    "fact": "M46 is a open star cluster seen in Puppis. It is a group of stars that formed together.",
    "image": "images/messier-46.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-47",
    "name": "Messier 47",
    "clue": "I am a open star cluster in the direction of Puppis.",
    "fact": "M47 is a open star cluster seen in Puppis. It is a group of stars that formed together.",
    "image": "images/messier-47.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-48",
    "name": "Messier 48",
    "clue": "I am a open star cluster in the direction of Hydra.",
    "fact": "M48 is a open star cluster seen in Hydra. It is a group of stars that formed together.",
    "image": "images/messier-48.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-49",
    "name": "Messier 49",
    "clue": "I am a elliptical galaxy in the direction of Virgo.",
    "fact": "M49 is a elliptical galaxy seen in Virgo. Elliptical galaxies have a rounded or stretched-out shape.",
    "image": "images/messier-49.svg",
    "category": "galaxy",
    "family": "galaxy",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-50",
    "name": "Messier 50",
    "clue": "I am a open star cluster in the direction of Monoceros.",
    "fact": "M50 is a open star cluster seen in Monoceros. It is a group of stars that formed together.",
    "image": "images/messier-50.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "whirlpool-galaxy-m51",
    "name": "Whirlpool Galaxy (M51)",
    "clue": "I am a spiral galaxy in the direction of Canes Venatici.",
    "fact": "M51 is a spiral galaxy seen in Canes Venatici. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "images/whirlpool-galaxy-m51.svg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-52",
    "name": "Messier 52",
    "clue": "I am a open star cluster in the direction of Cassiopeia.",
    "fact": "M52 is a open star cluster seen in Cassiopeia. It is a group of stars that formed together.",
    "image": "images/messier-52.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-53",
    "name": "Messier 53",
    "clue": "I am a globular star cluster in the direction of Coma Berenices.",
    "fact": "M53 is a globular star cluster seen in Coma Berenices. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "images/messier-53.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-54",
    "name": "Messier 54",
    "clue": "I am a globular star cluster in the direction of Sagittarius.",
    "fact": "M54 is a globular star cluster seen in Sagittarius. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "images/messier-54.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-55",
    "name": "Messier 55",
    "clue": "I am a globular star cluster in the direction of Sagittarius.",
    "fact": "M55 is a globular star cluster seen in Sagittarius. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "images/messier-55.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-56",
    "name": "Messier 56",
    "clue": "I am a globular star cluster in the direction of Lyra.",
    "fact": "M56 is a globular star cluster seen in Lyra. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "images/messier-56.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "ring-nebula-m57",
    "name": "Ring Nebula (M57)",
    "clue": "I am a planetary nebula in the direction of Lyra.",
    "fact": "M57 is a planetary nebula seen in Lyra. It formed from material released by a dying star, not from a planet.",
    "image": "images/ring-nebula-m57.svg",
    "category": "nebula",
    "family": "nebula",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-58",
    "name": "Messier 58",
    "clue": "I am a spiral galaxy in the direction of Virgo.",
    "fact": "M58 is a spiral galaxy seen in Virgo. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "images/messier-58.svg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-59",
    "name": "Messier 59",
    "clue": "I am a elliptical galaxy in the direction of Virgo.",
    "fact": "M59 is a elliptical galaxy seen in Virgo. Elliptical galaxies have a rounded or stretched-out shape.",
    "image": "images/messier-59.svg",
    "category": "galaxy",
    "family": "galaxy",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-60",
    "name": "Messier 60",
    "clue": "I am a elliptical galaxy in the direction of Virgo.",
    "fact": "M60 is a elliptical galaxy seen in Virgo. Elliptical galaxies have a rounded or stretched-out shape.",
    "image": "images/messier-60.svg",
    "category": "galaxy",
    "family": "galaxy",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-61",
    "name": "Messier 61",
    "clue": "I am a spiral galaxy in the direction of Virgo.",
    "fact": "M61 is a spiral galaxy seen in Virgo. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "images/messier-61.svg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-62",
    "name": "Messier 62",
    "clue": "I am a globular star cluster in the direction of Ophiuchus.",
    "fact": "M62 is a globular star cluster seen in Ophiuchus. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "images/messier-62.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "sunflower-galaxy-m63",
    "name": "Sunflower Galaxy (M63)",
    "clue": "I am a spiral galaxy in the direction of Canes Venatici.",
    "fact": "M63 is a spiral galaxy seen in Canes Venatici. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "images/sunflower-galaxy-m63.svg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "black-eye-galaxy-m64",
    "name": "Black Eye Galaxy (M64)",
    "clue": "I am a spiral galaxy in the direction of Coma Berenices.",
    "fact": "M64 is a spiral galaxy seen in Coma Berenices. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "images/black-eye-galaxy-m64.svg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-65",
    "name": "Messier 65",
    "clue": "I am a spiral galaxy in the direction of Leo.",
    "fact": "M65 is a spiral galaxy seen in Leo. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "images/messier-65.svg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-66",
    "name": "Messier 66",
    "clue": "I am a spiral galaxy in the direction of Leo.",
    "fact": "M66 is a spiral galaxy seen in Leo. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "images/messier-66.svg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-67",
    "name": "Messier 67",
    "clue": "I am a open star cluster in the direction of Cancer.",
    "fact": "M67 is a open star cluster seen in Cancer. It is a group of stars that formed together.",
    "image": "images/messier-67.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-68",
    "name": "Messier 68",
    "clue": "I am a globular star cluster in the direction of Hydra.",
    "fact": "M68 is a globular star cluster seen in Hydra. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "images/messier-68.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-69",
    "name": "Messier 69",
    "clue": "I am a globular star cluster in the direction of Sagittarius.",
    "fact": "M69 is a globular star cluster seen in Sagittarius. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "images/messier-69.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-70",
    "name": "Messier 70",
    "clue": "I am a globular star cluster in the direction of Sagittarius.",
    "fact": "M70 is a globular star cluster seen in Sagittarius. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "images/messier-70.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-71",
    "name": "Messier 71",
    "clue": "I am a globular star cluster in the direction of Sagitta.",
    "fact": "M71 is a globular star cluster seen in Sagitta. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "images/messier-71.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-72",
    "name": "Messier 72",
    "clue": "I am a globular star cluster in the direction of Aquarius.",
    "fact": "M72 is a globular star cluster seen in Aquarius. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "images/messier-72.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-73",
    "name": "Messier 73",
    "clue": "I am a asterism in the direction of Aquarius.",
    "fact": "M73 is a asterism seen in Aquarius. It is a small apparent pattern of stars, rather than a true cluster.",
    "image": "images/messier-73.svg",
    "category": "star group",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "phantom-galaxy-m74",
    "name": "Phantom Galaxy (M74)",
    "clue": "I am a spiral galaxy in the direction of Pisces.",
    "fact": "M74 is a spiral galaxy seen in Pisces. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "images/phantom-galaxy-m74.svg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-75",
    "name": "Messier 75",
    "clue": "I am a globular star cluster in the direction of Sagittarius.",
    "fact": "M75 is a globular star cluster seen in Sagittarius. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "images/messier-75.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "little-dumbbell-nebula-m76",
    "name": "Little Dumbbell Nebula (M76)",
    "clue": "I am a planetary nebula in the direction of Perseus.",
    "fact": "M76 is a planetary nebula seen in Perseus. It formed from material released by a dying star, not from a planet.",
    "image": "images/little-dumbbell-nebula-m76.svg",
    "category": "nebula",
    "family": "nebula",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-77",
    "name": "Messier 77",
    "clue": "I am a spiral galaxy in the direction of Cetus.",
    "fact": "M77 is a spiral galaxy seen in Cetus. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "images/messier-77.svg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-78",
    "name": "Messier 78",
    "clue": "I am a reflection nebula in the direction of Orion.",
    "fact": "M78 is a reflection nebula seen in Orion. Dust reflects light from nearby stars.",
    "image": "images/messier-78.svg",
    "category": "nebula",
    "family": "nebula",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-79",
    "name": "Messier 79",
    "clue": "I am a globular star cluster in the direction of Lepus.",
    "fact": "M79 is a globular star cluster seen in Lepus. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "images/messier-79.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-80",
    "name": "Messier 80",
    "clue": "I am a globular star cluster in the direction of Scorpius.",
    "fact": "M80 is a globular star cluster seen in Scorpius. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "images/messier-80.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "bode-s-galaxy-m81",
    "name": "Bode’s Galaxy (M81)",
    "clue": "I am a spiral galaxy in the direction of Ursa Major.",
    "fact": "M81 is a spiral galaxy seen in Ursa Major. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "images/bode-s-galaxy-m81.svg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "cigar-galaxy-m82",
    "name": "Cigar Galaxy (M82)",
    "clue": "I am a galaxy in the direction of Ursa Major.",
    "fact": "M82 is a galaxy seen in Ursa Major. It is famous for a burst of star formation.",
    "image": "images/cigar-galaxy-m82.svg",
    "category": "galaxy",
    "family": "galaxy",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "southern-pinwheel-galaxy-m83",
    "name": "Southern Pinwheel Galaxy (M83)",
    "clue": "I am a spiral galaxy in the direction of Hydra.",
    "fact": "M83 is a spiral galaxy seen in Hydra. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "images/southern-pinwheel-galaxy-m83.svg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-84",
    "name": "Messier 84",
    "clue": "I am a elliptical galaxy in the direction of Virgo.",
    "fact": "M84 is a elliptical galaxy seen in Virgo. Elliptical galaxies have a rounded or stretched-out shape.",
    "image": "images/messier-84.svg",
    "category": "galaxy",
    "family": "galaxy",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-85",
    "name": "Messier 85",
    "clue": "I am a lenticular galaxy in the direction of Coma Berenices.",
    "fact": "M85 is a lenticular galaxy seen in Coma Berenices. Lenticular galaxies have a disk but lack prominent spiral arms.",
    "image": "images/messier-85.svg",
    "category": "galaxy",
    "family": "galaxy",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-86",
    "name": "Messier 86",
    "clue": "I am a lenticular galaxy in the direction of Virgo.",
    "fact": "M86 is a lenticular galaxy seen in Virgo. Lenticular galaxies have a disk but lack prominent spiral arms.",
    "image": "images/messier-86.svg",
    "category": "galaxy",
    "family": "galaxy",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-87",
    "name": "Messier 87",
    "clue": "I am a elliptical galaxy in the direction of Virgo.",
    "fact": "M87 is a elliptical galaxy seen in Virgo. Elliptical galaxies have a rounded or stretched-out shape.",
    "image": "images/messier-87.svg",
    "category": "galaxy",
    "family": "galaxy",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-88",
    "name": "Messier 88",
    "clue": "I am a spiral galaxy in the direction of Coma Berenices.",
    "fact": "M88 is a spiral galaxy seen in Coma Berenices. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "images/messier-88.svg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-89",
    "name": "Messier 89",
    "clue": "I am a elliptical galaxy in the direction of Virgo.",
    "fact": "M89 is a elliptical galaxy seen in Virgo. Elliptical galaxies have a rounded or stretched-out shape.",
    "image": "images/messier-89.svg",
    "category": "galaxy",
    "family": "galaxy",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-90",
    "name": "Messier 90",
    "clue": "I am a spiral galaxy in the direction of Virgo.",
    "fact": "M90 is a spiral galaxy seen in Virgo. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "images/messier-90.svg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-91",
    "name": "Messier 91",
    "clue": "I am a spiral galaxy in the direction of Coma Berenices.",
    "fact": "M91 is a spiral galaxy seen in Coma Berenices. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "images/messier-91.svg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-92",
    "name": "Messier 92",
    "clue": "I am a globular star cluster in the direction of Hercules.",
    "fact": "M92 is a globular star cluster seen in Hercules. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "images/messier-92.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-93",
    "name": "Messier 93",
    "clue": "I am a open star cluster in the direction of Puppis.",
    "fact": "M93 is a open star cluster seen in Puppis. It is a group of stars that formed together.",
    "image": "images/messier-93.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-94",
    "name": "Messier 94",
    "clue": "I am a spiral galaxy in the direction of Canes Venatici.",
    "fact": "M94 is a spiral galaxy seen in Canes Venatici. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "images/messier-94.svg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-95",
    "name": "Messier 95",
    "clue": "I am a spiral galaxy in the direction of Leo.",
    "fact": "M95 is a spiral galaxy seen in Leo. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "images/messier-95.svg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-96",
    "name": "Messier 96",
    "clue": "I am a spiral galaxy in the direction of Leo.",
    "fact": "M96 is a spiral galaxy seen in Leo. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "images/messier-96.svg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "owl-nebula-m97",
    "name": "Owl Nebula (M97)",
    "clue": "I am a planetary nebula in the direction of Ursa Major.",
    "fact": "M97 is a planetary nebula seen in Ursa Major. It formed from material released by a dying star, not from a planet.",
    "image": "images/owl-nebula-m97.svg",
    "category": "nebula",
    "family": "nebula",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-98",
    "name": "Messier 98",
    "clue": "I am a spiral galaxy in the direction of Coma Berenices.",
    "fact": "M98 is a spiral galaxy seen in Coma Berenices. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "images/messier-98.svg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-99",
    "name": "Messier 99",
    "clue": "I am a spiral galaxy in the direction of Coma Berenices.",
    "fact": "M99 is a spiral galaxy seen in Coma Berenices. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "images/messier-99.svg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-100",
    "name": "Messier 100",
    "clue": "I am a spiral galaxy in the direction of Coma Berenices.",
    "fact": "M100 is a spiral galaxy seen in Coma Berenices. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "images/messier-100.svg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "pinwheel-galaxy-m101",
    "name": "Pinwheel Galaxy (M101)",
    "clue": "I am a spiral galaxy in the direction of Ursa Major.",
    "fact": "M101 is a spiral galaxy seen in Ursa Major. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "images/pinwheel-galaxy-m101.svg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-103",
    "name": "Messier 103",
    "clue": "I am a open star cluster in the direction of Cassiopeia.",
    "fact": "M103 is a open star cluster seen in Cassiopeia. It is a group of stars that formed together.",
    "image": "images/messier-103.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "sombrero-galaxy-m104",
    "name": "Sombrero Galaxy (M104)",
    "clue": "I am a spiral galaxy in the direction of Virgo.",
    "fact": "M104 is a spiral galaxy seen in Virgo. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "images/sombrero-galaxy-m104.svg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-105",
    "name": "Messier 105",
    "clue": "I am a elliptical galaxy in the direction of Leo.",
    "fact": "M105 is a elliptical galaxy seen in Leo. Elliptical galaxies have a rounded or stretched-out shape.",
    "image": "images/messier-105.svg",
    "category": "galaxy",
    "family": "galaxy",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-106",
    "name": "Messier 106",
    "clue": "I am a spiral galaxy in the direction of Canes Venatici.",
    "fact": "M106 is a spiral galaxy seen in Canes Venatici. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "images/messier-106.svg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-107",
    "name": "Messier 107",
    "clue": "I am a globular star cluster in the direction of Ophiuchus.",
    "fact": "M107 is a globular star cluster seen in Ophiuchus. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "images/messier-107.svg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-108",
    "name": "Messier 108",
    "clue": "I am a spiral galaxy in the direction of Ursa Major.",
    "fact": "M108 is a spiral galaxy seen in Ursa Major. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "images/messier-108.svg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-109",
    "name": "Messier 109",
    "clue": "I am a spiral galaxy in the direction of Ursa Major.",
    "fact": "M109 is a spiral galaxy seen in Ursa Major. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "images/messier-109.svg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "messier-110",
    "name": "Messier 110",
    "clue": "I am a elliptical galaxy in the direction of Andromeda.",
    "fact": "M110 is a elliptical galaxy seen in Andromeda. Elliptical galaxies have a rounded or stretched-out shape.",
    "image": "images/messier-110.svg",
    "category": "galaxy",
    "family": "galaxy",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/"
  },
  {
    "id": "pallas",
    "name": "Pallas",
    "clue": "I am asteroid number 2, a small object orbiting the Sun.",
    "fact": "Pallas has the official asteroid number 2. It travels around the Sun.",
    "image": "images/pallas.svg",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/"
  },
  {
    "id": "vesta",
    "name": "Vesta",
    "clue": "I am asteroid number 4, a small object orbiting the Sun.",
    "fact": "Vesta was studied up close by NASA’s Dawn spacecraft.",
    "image": "images/vesta.svg",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/",
    "photo": {
      "url": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia14/pia14317/PIA14317.jpg?fit=clip&h=150&w=150",
      "source": "https://science.nasa.gov/photojournal/full-frame-image-of-vesta/",
      "credit": "NASA/JPL-Caltech/UCLA/MPS/DLR/IDA"
    }
  },
  {
    "id": "astraea",
    "name": "Astraea",
    "clue": "I am asteroid number 5, a small object orbiting the Sun.",
    "fact": "Astraea has the official asteroid number 5. It travels around the Sun.",
    "image": "images/astraea.svg",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/"
  },
  {
    "id": "hebe",
    "name": "Hebe",
    "clue": "I am asteroid number 6, a small object orbiting the Sun.",
    "fact": "Hebe has the official asteroid number 6. It travels around the Sun.",
    "image": "images/hebe.svg",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/"
  },
  {
    "id": "iris",
    "name": "Iris",
    "clue": "I am asteroid number 7, a small object orbiting the Sun.",
    "fact": "Iris has the official asteroid number 7. It travels around the Sun.",
    "image": "images/iris.svg",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/"
  },
  {
    "id": "flora",
    "name": "Flora",
    "clue": "I am asteroid number 8, a small object orbiting the Sun.",
    "fact": "Flora has the official asteroid number 8. It travels around the Sun.",
    "image": "images/flora.svg",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/"
  },
  {
    "id": "hygiea",
    "name": "Hygiea",
    "clue": "I am asteroid number 10, a small object orbiting the Sun.",
    "fact": "Hygiea has the official asteroid number 10. It travels around the Sun.",
    "image": "images/hygiea.svg",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/"
  },
  {
    "id": "parthenope",
    "name": "Parthenope",
    "clue": "I am asteroid number 11, a small object orbiting the Sun.",
    "fact": "Parthenope has the official asteroid number 11. It travels around the Sun.",
    "image": "images/parthenope.svg",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/"
  },
  {
    "id": "victoria",
    "name": "Victoria",
    "clue": "I am asteroid number 12, a small object orbiting the Sun.",
    "fact": "Victoria has the official asteroid number 12. It travels around the Sun.",
    "image": "images/victoria.svg",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/"
  },
  {
    "id": "egeria",
    "name": "Egeria",
    "clue": "I am asteroid number 13, a small object orbiting the Sun.",
    "fact": "Egeria has the official asteroid number 13. It travels around the Sun.",
    "image": "images/egeria.svg",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/"
  },
  {
    "id": "irene",
    "name": "Irene",
    "clue": "I am asteroid number 14, a small object orbiting the Sun.",
    "fact": "Irene has the official asteroid number 14. It travels around the Sun.",
    "image": "images/irene.svg",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/"
  },
  {
    "id": "eunomia",
    "name": "Eunomia",
    "clue": "I am asteroid number 15, a small object orbiting the Sun.",
    "fact": "Eunomia has the official asteroid number 15. It travels around the Sun.",
    "image": "images/eunomia.svg",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/"
  },
  {
    "id": "psyche",
    "name": "Psyche",
    "clue": "I am asteroid number 16, a small object orbiting the Sun.",
    "fact": "Psyche is a metal-rich asteroid that NASA sent a spacecraft to study.",
    "image": "images/psyche.svg",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/"
  },
  {
    "id": "thetis",
    "name": "Thetis",
    "clue": "I am asteroid number 17, a small object orbiting the Sun.",
    "fact": "Thetis has the official asteroid number 17. It travels around the Sun.",
    "image": "images/thetis.svg",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/"
  },
  {
    "id": "melpomene",
    "name": "Melpomene",
    "clue": "I am asteroid number 18, a small object orbiting the Sun.",
    "fact": "Melpomene has the official asteroid number 18. It travels around the Sun.",
    "image": "images/melpomene.svg",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/"
  },
  {
    "id": "fortuna",
    "name": "Fortuna",
    "clue": "I am asteroid number 19, a small object orbiting the Sun.",
    "fact": "Fortuna has the official asteroid number 19. It travels around the Sun.",
    "image": "images/fortuna.svg",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/"
  },
  {
    "id": "massalia",
    "name": "Massalia",
    "clue": "I am asteroid number 20, a small object orbiting the Sun.",
    "fact": "Massalia has the official asteroid number 20. It travels around the Sun.",
    "image": "images/massalia.svg",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/"
  },
  {
    "id": "lutetia",
    "name": "Lutetia",
    "clue": "I am asteroid number 21, a small object orbiting the Sun.",
    "fact": "The Rosetta spacecraft flew past Lutetia in 2010.",
    "image": "images/lutetia.svg",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/"
  },
  {
    "id": "kalliope",
    "name": "Kalliope",
    "clue": "I am asteroid number 22, a small object orbiting the Sun.",
    "fact": "Kalliope has the official asteroid number 22. It travels around the Sun.",
    "image": "images/kalliope.svg",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/"
  },
  {
    "id": "thalia",
    "name": "Thalia",
    "clue": "I am asteroid number 23, a small object orbiting the Sun.",
    "fact": "Thalia has the official asteroid number 23. It travels around the Sun.",
    "image": "images/thalia.svg",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/"
  },
  {
    "id": "themis",
    "name": "Themis",
    "clue": "I am asteroid number 24, a small object orbiting the Sun.",
    "fact": "Themis has the official asteroid number 24. It travels around the Sun.",
    "image": "images/themis.svg",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/"
  },
  {
    "id": "phocaea",
    "name": "Phocaea",
    "clue": "I am asteroid number 25, a small object orbiting the Sun.",
    "fact": "Phocaea has the official asteroid number 25. It travels around the Sun.",
    "image": "images/phocaea.svg",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/"
  },
  {
    "id": "proserpina",
    "name": "Proserpina",
    "clue": "I am asteroid number 26, a small object orbiting the Sun.",
    "fact": "Proserpina has the official asteroid number 26. It travels around the Sun.",
    "image": "images/proserpina.svg",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/"
  },
  {
    "id": "euterpe",
    "name": "Euterpe",
    "clue": "I am asteroid number 27, a small object orbiting the Sun.",
    "fact": "Euterpe has the official asteroid number 27. It travels around the Sun.",
    "image": "images/euterpe.svg",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/"
  },
  {
    "id": "bellona",
    "name": "Bellona",
    "clue": "I am asteroid number 28, a small object orbiting the Sun.",
    "fact": "Bellona has the official asteroid number 28. It travels around the Sun.",
    "image": "images/bellona.svg",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/"
  },
  {
    "id": "amphitrite",
    "name": "Amphitrite",
    "clue": "I am asteroid number 29, a small object orbiting the Sun.",
    "fact": "Amphitrite has the official asteroid number 29. It travels around the Sun.",
    "image": "images/amphitrite.svg",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/"
  },
  {
    "id": "urania",
    "name": "Urania",
    "clue": "I am asteroid number 30, a small object orbiting the Sun.",
    "fact": "Urania has the official asteroid number 30. It travels around the Sun.",
    "image": "images/urania.svg",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/"
  },
  {
    "id": "harmonia",
    "name": "Harmonia",
    "clue": "I am asteroid number 40, a small object orbiting the Sun.",
    "fact": "Harmonia has the official asteroid number 40. It travels around the Sun.",
    "image": "images/harmonia.svg",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/"
  },
  {
    "id": "eros",
    "name": "Eros",
    "clue": "I am asteroid number 433, a small object orbiting the Sun.",
    "fact": "The NEAR Shoemaker spacecraft landed on Eros in 2001.",
    "image": "images/eros.svg",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/"
  },
  {
    "id": "ida",
    "name": "Ida",
    "clue": "I am asteroid number 243, a small object orbiting the Sun.",
    "fact": "Ida has a little moon named Dactyl.",
    "image": "images/ida.svg",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/"
  },
  {
    "id": "gaspra",
    "name": "Gaspra",
    "clue": "I am asteroid number 951, a small object orbiting the Sun.",
    "fact": "Galileo flew past Gaspra in 1991.",
    "image": "images/gaspra.svg",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/"
  },
  {
    "id": "itokawa",
    "name": "Itokawa",
    "clue": "I am asteroid number 25143, a small object orbiting the Sun.",
    "fact": "Japan’s Hayabusa mission returned samples from Itokawa.",
    "image": "images/itokawa.svg",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/"
  },
  {
    "id": "bennu",
    "name": "Bennu",
    "clue": "I am asteroid number 101955, a small object orbiting the Sun.",
    "fact": "NASA’s OSIRIS-REx mission brought samples of Bennu to Earth.",
    "image": "images/bennu.svg",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/"
  },
  {
    "id": "ryugu",
    "name": "Ryugu",
    "clue": "I am asteroid number 162173, a small object orbiting the Sun.",
    "fact": "Japan’s Hayabusa2 mission returned samples from Ryugu.",
    "image": "images/ryugu.svg",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/"
  },
  {
    "id": "didymos",
    "name": "Didymos",
    "clue": "I am asteroid number 65803, a small object orbiting the Sun.",
    "fact": "Didymos has a small moon named Dimorphos.",
    "image": "images/didymos.svg",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/"
  },
  {
    "id": "apophis",
    "name": "Apophis",
    "clue": "I am asteroid number 99942, a small object orbiting the Sun.",
    "fact": "Apophis will make a close, safe pass by Earth in 2029.",
    "image": "images/apophis.svg",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/"
  },
  {
    "id": "halley-s-comet",
    "name": "Halley’s Comet",
    "clue": "I am an icy traveler with the comet designation 1P/Halley.",
    "fact": "It returns to the inner solar system about every 76 years.",
    "image": "images/halley-s-comet.svg",
    "category": "comet",
    "family": "comet",
    "source": "https://science.nasa.gov/solar-system/comets/"
  },
  {
    "id": "comet-encke",
    "name": "Comet Encke",
    "clue": "I am an icy traveler with the comet designation 2P/Encke.",
    "fact": "Its orbit takes a little over three years.",
    "image": "images/comet-encke.svg",
    "category": "comet",
    "family": "comet",
    "source": "https://science.nasa.gov/solar-system/comets/"
  },
  {
    "id": "comet-tempel-1",
    "name": "Comet Tempel 1",
    "clue": "I am an icy traveler with the comet designation 9P/Tempel 1.",
    "fact": "NASA’s Deep Impact mission studied this comet.",
    "image": "images/comet-tempel-1.svg",
    "category": "comet",
    "family": "comet",
    "source": "https://science.nasa.gov/solar-system/comets/"
  },
  {
    "id": "comet-borrelly",
    "name": "Comet Borrelly",
    "clue": "I am an icy traveler with the comet designation 19P/Borrelly.",
    "fact": "Deep Space 1 photographed its nucleus in 2001.",
    "image": "images/comet-borrelly.svg",
    "category": "comet",
    "family": "comet",
    "source": "https://science.nasa.gov/solar-system/comets/"
  },
  {
    "id": "comet-67p",
    "name": "Comet 67P",
    "clue": "I am an icy traveler with the comet designation 67P/Churyumov–Gerasimenko.",
    "fact": "Rosetta orbited this comet and released the Philae lander.",
    "image": "images/comet-67p.svg",
    "category": "comet",
    "family": "comet",
    "source": "https://science.nasa.gov/solar-system/comets/"
  },
  {
    "id": "comet-wild-2",
    "name": "Comet Wild 2",
    "clue": "I am an icy traveler with the comet designation 81P/Wild 2.",
    "fact": "Stardust collected dust from this comet and returned it to Earth.",
    "image": "images/comet-wild-2.svg",
    "category": "comet",
    "family": "comet",
    "source": "https://science.nasa.gov/solar-system/comets/"
  },
  {
    "id": "comet-hartley-2",
    "name": "Comet Hartley 2",
    "clue": "I am an icy traveler with the comet designation 103P/Hartley 2.",
    "fact": "NASA’s EPOXI mission flew past it in 2010.",
    "image": "images/comet-hartley-2.svg",
    "category": "comet",
    "family": "comet",
    "source": "https://science.nasa.gov/solar-system/comets/"
  },
  {
    "id": "comet-tempel-tuttle",
    "name": "Comet Tempel–Tuttle",
    "clue": "I am an icy traveler with the comet designation 55P/Tempel–Tuttle.",
    "fact": "It leaves dust that creates the Leonid meteor shower.",
    "image": "images/comet-tempel-tuttle.svg",
    "category": "comet",
    "family": "comet",
    "source": "https://science.nasa.gov/solar-system/comets/"
  },
  {
    "id": "comet-swift-tuttle",
    "name": "Comet Swift–Tuttle",
    "clue": "I am an icy traveler with the comet designation 109P/Swift–Tuttle.",
    "fact": "Its debris creates the Perseid meteor shower.",
    "image": "images/comet-swift-tuttle.svg",
    "category": "comet",
    "family": "comet",
    "source": "https://science.nasa.gov/solar-system/comets/"
  },
  {
    "id": "comet-giacobini-zinner",
    "name": "Comet Giacobini–Zinner",
    "clue": "I am an icy traveler with the comet designation 21P/Giacobini–Zinner.",
    "fact": "Its debris produces the Draconid meteor shower.",
    "image": "images/comet-giacobini-zinner.svg",
    "category": "comet",
    "family": "comet",
    "source": "https://science.nasa.gov/solar-system/comets/"
  },
  {
    "id": "comet-grigg-skjellerup",
    "name": "Comet Grigg–Skjellerup",
    "clue": "I am an icy traveler with the comet designation 26P/Grigg–Skjellerup.",
    "fact": "The Giotto spacecraft flew past it in 1992.",
    "image": "images/comet-grigg-skjellerup.svg",
    "category": "comet",
    "family": "comet",
    "source": "https://science.nasa.gov/solar-system/comets/"
  },
  {
    "id": "comet-tuttle",
    "name": "Comet Tuttle",
    "clue": "I am an icy traveler with the comet designation 8P/Tuttle.",
    "fact": "Its debris is associated with the Ursid meteor shower.",
    "image": "images/comet-tuttle.svg",
    "category": "comet",
    "family": "comet",
    "source": "https://science.nasa.gov/solar-system/comets/"
  },
  {
    "id": "comet-45p",
    "name": "Comet 45P",
    "clue": "I am an icy traveler with the comet designation 45P/Honda–Mrkos–Pajdušáková.",
    "fact": "This short-period comet returns to the inner solar system repeatedly.",
    "image": "images/comet-45p.svg",
    "category": "comet",
    "family": "comet",
    "source": "https://science.nasa.gov/solar-system/comets/"
  },
  {
    "id": "comet-wirtanen",
    "name": "Comet Wirtanen",
    "clue": "I am an icy traveler with the comet designation 46P/Wirtanen.",
    "fact": "It passes through the inner solar system about every five years.",
    "image": "images/comet-wirtanen.svg",
    "category": "comet",
    "family": "comet",
    "source": "https://science.nasa.gov/solar-system/comets/"
  },
  {
    "id": "comet-73p",
    "name": "Comet 73P",
    "clue": "I am an icy traveler with the comet designation 73P/Schwassmann–Wachmann 3.",
    "fact": "This comet has broken into many fragments.",
    "image": "images/comet-73p.svg",
    "category": "comet",
    "family": "comet",
    "source": "https://science.nasa.gov/solar-system/comets/"
  },
  {
    "id": "comet-hale-bopp",
    "name": "Comet Hale–Bopp",
    "clue": "I am an icy traveler with the comet designation C/1995 O1.",
    "fact": "It was a spectacular sight in Earth’s sky in 1997.",
    "image": "images/comet-hale-bopp.svg",
    "category": "comet",
    "family": "comet",
    "source": "https://science.nasa.gov/solar-system/comets/"
  },
  {
    "id": "comet-hyakutake",
    "name": "Comet Hyakutake",
    "clue": "I am an icy traveler with the comet designation C/1996 B2.",
    "fact": "It passed close to Earth in 1996.",
    "image": "images/comet-hyakutake.svg",
    "category": "comet",
    "family": "comet",
    "source": "https://science.nasa.gov/solar-system/comets/"
  },
  {
    "id": "comet-neowise",
    "name": "Comet NEOWISE",
    "clue": "I am an icy traveler with the comet designation C/2020 F3.",
    "fact": "It became visible to many people in 2020.",
    "image": "images/comet-neowise.svg",
    "category": "comet",
    "family": "comet",
    "source": "https://science.nasa.gov/solar-system/comets/"
  },
  {
    "id": "comet-ison",
    "name": "Comet ISON",
    "clue": "I am an icy traveler with the comet designation C/2012 S1.",
    "fact": "It broke apart as it passed very close to the Sun in 2013.",
    "image": "images/comet-ison.svg",
    "category": "comet",
    "family": "comet",
    "source": "https://science.nasa.gov/solar-system/comets/"
  },
  {
    "id": "comet-shoemaker-levy-9",
    "name": "Comet Shoemaker–Levy 9",
    "clue": "I am an icy traveler with the comet designation D/1993 F2.",
    "fact": "Its fragments struck Jupiter in 1994.",
    "image": "images/comet-shoemaker-levy-9.svg",
    "category": "comet",
    "family": "comet",
    "source": "https://science.nasa.gov/solar-system/comets/"
  },
  {
    "id": "voyager-1",
    "name": "Voyager 1",
    "clue": "I explored Jupiter and Saturn before reaching interstellar space.",
    "fact": "Voyager 1 carries a Golden Record with sounds and pictures from Earth.",
    "image": "images/voyager-1.svg",
    "category": "spacecraft",
    "family": "dish",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "voyager-2",
    "name": "Voyager 2",
    "clue": "I flew past all four giant planets.",
    "fact": "Voyager 2 is the only spacecraft to have visited Uranus and Neptune up close.",
    "image": "images/voyager-2.svg",
    "category": "spacecraft",
    "family": "dish",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "pioneer-10",
    "name": "Pioneer 10",
    "clue": "I was the first spacecraft to fly past Jupiter.",
    "fact": "Pioneer 10 carries a plaque with a message about Earth.",
    "image": "images/pioneer-10.svg",
    "category": "spacecraft",
    "family": "probe",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "pioneer-11",
    "name": "Pioneer 11",
    "clue": "I was the first spacecraft to fly past Saturn.",
    "fact": "Pioneer 11 also flew past Jupiter.",
    "image": "images/pioneer-11.svg",
    "category": "spacecraft",
    "family": "probe",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "new-horizons",
    "name": "New Horizons",
    "clue": "I flew past Pluto in 2015.",
    "fact": "New Horizons showed us Pluto’s mountains and bright heart-shaped region.",
    "image": "images/new-horizons.svg",
    "category": "spacecraft",
    "family": "probe",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "juno-spacecraft",
    "name": "Juno spacecraft",
    "clue": "I study Jupiter from orbit.",
    "fact": "Juno uses solar panels for power.",
    "image": "images/juno-spacecraft.svg",
    "category": "spacecraft",
    "family": "probe",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "cassini-huygens",
    "name": "Cassini–Huygens",
    "clue": "I studied Saturn and carried a lander to Titan.",
    "fact": "Cassini sent home many pictures of Saturn and its rings.",
    "image": "images/cassini-huygens.svg",
    "category": "spacecraft",
    "family": "probe",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "galileo-spacecraft",
    "name": "Galileo spacecraft",
    "clue": "I orbited Jupiter and released a probe into its atmosphere.",
    "fact": "Galileo studied Jupiter and its moons.",
    "image": "images/galileo-spacecraft.svg",
    "category": "spacecraft",
    "family": "probe",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "rosetta",
    "name": "Rosetta",
    "clue": "I traveled alongside a comet.",
    "fact": "Rosetta orbited comet 67P.",
    "image": "images/rosetta.svg",
    "category": "spacecraft",
    "family": "probe",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "philae",
    "name": "Philae",
    "clue": "I landed on a comet in 2014.",
    "fact": "Philae was carried to comet 67P by Rosetta.",
    "image": "images/philae.svg",
    "category": "lander",
    "family": "lander",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "dawn",
    "name": "Dawn",
    "clue": "I visited Vesta and Ceres.",
    "fact": "Dawn used ion propulsion to travel between these worlds.",
    "image": "images/dawn.svg",
    "category": "spacecraft",
    "family": "probe",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "parker-solar-probe",
    "name": "Parker Solar Probe",
    "clue": "I fly very close to the Sun.",
    "fact": "A special heat shield protects Parker Solar Probe.",
    "image": "images/parker-solar-probe.svg",
    "category": "spacecraft",
    "family": "probe",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "osiris-rex",
    "name": "OSIRIS-REx",
    "clue": "I collected a sample of asteroid Bennu.",
    "fact": "The sample capsule returned to Earth in 2023.",
    "image": "images/osiris-rex.svg",
    "category": "mission",
    "family": "capsule",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "hayabusa2",
    "name": "Hayabusa2",
    "clue": "I collected samples from asteroid Ryugu.",
    "fact": "The mission delivered its asteroid samples to Earth in 2020.",
    "image": "images/hayabusa2.svg",
    "category": "mission",
    "family": "capsule",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "dart",
    "name": "DART",
    "clue": "I tested a way to change an asteroid moon’s orbit.",
    "fact": "DART changed the orbit of Dimorphos around Didymos in 2022.",
    "image": "images/dart.svg",
    "category": "mission",
    "family": "capsule",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "mariner-4",
    "name": "Mariner 4",
    "clue": "I sent back close-up pictures of Mars in 1965.",
    "fact": "Mariner 4 made the first successful flyby of Mars.",
    "image": "images/mariner-4.svg",
    "category": "spacecraft",
    "family": "probe",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "mariner-10",
    "name": "Mariner 10",
    "clue": "I was the first spacecraft to visit Mercury.",
    "fact": "Mariner 10 also flew past Venus.",
    "image": "images/mariner-10.svg",
    "category": "spacecraft",
    "family": "probe",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "messenger",
    "name": "MESSENGER",
    "clue": "I was the first spacecraft to orbit Mercury.",
    "fact": "MESSENGER mapped the surface of Mercury.",
    "image": "images/messenger.svg",
    "category": "spacecraft",
    "family": "probe",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "magellan",
    "name": "Magellan",
    "clue": "I used radar to map Venus.",
    "fact": "Radar helped Magellan see the surface through Venus’s thick clouds.",
    "image": "images/magellan.svg",
    "category": "spacecraft",
    "family": "probe",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "viking-1",
    "name": "Viking 1",
    "clue": "I landed on Mars in 1976.",
    "fact": "Viking 1 sent pictures and measurements from the Martian surface.",
    "image": "images/viking-1.svg",
    "category": "lander",
    "family": "lander",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "insight",
    "name": "InSight",
    "clue": "I listened for marsquakes.",
    "fact": "InSight helped scientists learn about the inside of Mars.",
    "image": "images/insight.svg",
    "category": "lander",
    "family": "lander",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "sojourner",
    "name": "Sojourner",
    "clue": "I was the first successful Mars rover.",
    "fact": "Sojourner explored Mars in 1997.",
    "image": "images/sojourner.svg",
    "category": "rover",
    "family": "rover",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "spirit",
    "name": "Spirit",
    "clue": "I explored Gusev Crater on Mars.",
    "fact": "Spirit studied rocks and soil on the Martian surface.",
    "image": "images/spirit.svg",
    "category": "rover",
    "family": "rover",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "opportunity",
    "name": "Opportunity",
    "clue": "I explored Mars for nearly 15 years.",
    "fact": "Opportunity found evidence that liquid water once affected Martian rocks.",
    "image": "images/opportunity.svg",
    "category": "rover",
    "family": "rover",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "curiosity",
    "name": "Curiosity",
    "clue": "I explore Gale Crater on Mars.",
    "fact": "Curiosity has a laboratory for studying Martian rocks and soil.",
    "image": "images/curiosity.svg",
    "category": "rover",
    "family": "rover",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "perseverance",
    "name": "Perseverance",
    "clue": "I explore Jezero Crater on Mars.",
    "fact": "Perseverance collects rock samples for possible future study on Earth.",
    "image": "images/perseverance.svg",
    "category": "rover",
    "family": "rover",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "ingenuity",
    "name": "Ingenuity",
    "clue": "I made powered flights on Mars.",
    "fact": "Ingenuity made the first powered, controlled flight on another planet in 2021.",
    "image": "images/ingenuity.svg",
    "category": "helicopter",
    "family": "helicopter",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "lunokhod-1",
    "name": "Lunokhod 1",
    "clue": "I rolled across the Moon in 1970.",
    "fact": "Lunokhod 1 was controlled remotely from Earth.",
    "image": "images/lunokhod-1.svg",
    "category": "rover",
    "family": "rover",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "yutu",
    "name": "Yutu",
    "clue": "I explored the Moon after landing with Chang’e 3.",
    "fact": "Yutu studied lunar soil and rocks.",
    "image": "images/yutu.svg",
    "category": "rover",
    "family": "rover",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "hubble-space-telescope",
    "name": "Hubble Space Telescope",
    "clue": "I take detailed pictures from Earth orbit.",
    "fact": "Hubble launched in 1990.",
    "image": "images/hubble-space-telescope.svg",
    "category": "telescope",
    "family": "hubble",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "james-webb-space-telescope",
    "name": "James Webb Space Telescope",
    "clue": "I have a large golden mirror and a sunshield.",
    "fact": "Webb observes the universe mostly in infrared light.",
    "image": "images/james-webb-space-telescope.svg",
    "category": "telescope",
    "family": "webb",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "chandra-x-ray-observatory",
    "name": "Chandra X-ray Observatory",
    "clue": "I study powerful objects using X-rays.",
    "fact": "Chandra helps scientists study hot gas, exploded stars, and black holes.",
    "image": "images/chandra-x-ray-observatory.svg",
    "category": "telescope",
    "family": "telescope",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "spitzer-space-telescope",
    "name": "Spitzer Space Telescope",
    "clue": "I studied the sky in infrared light.",
    "fact": "Spitzer helped scientists study planets around other stars.",
    "image": "images/spitzer-space-telescope.svg",
    "category": "telescope",
    "family": "telescope",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "kepler-space-telescope",
    "name": "Kepler Space Telescope",
    "clue": "I searched for planets by watching stars dim.",
    "fact": "Kepler helped discover thousands of planets outside our solar system.",
    "image": "images/kepler-space-telescope.svg",
    "category": "telescope",
    "family": "telescope",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "tess",
    "name": "TESS",
    "clue": "I look for planets passing in front of nearby stars.",
    "fact": "TESS measures tiny changes in starlight.",
    "image": "images/tess.svg",
    "category": "telescope",
    "family": "telescope",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "international-space-station",
    "name": "International Space Station",
    "clue": "I am a laboratory where astronauts live in Earth orbit.",
    "fact": "Astronauts carry out science experiments aboard the ISS.",
    "image": "images/international-space-station.svg",
    "category": "space station",
    "family": "station",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "mir",
    "name": "Mir",
    "clue": "I was a space station launched in 1986.",
    "fact": "Mir was assembled in orbit from several modules.",
    "image": "images/mir.svg",
    "category": "space station",
    "family": "station",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "skylab",
    "name": "Skylab",
    "clue": "I was America’s first space station.",
    "fact": "Astronauts studied the Sun and Earth aboard Skylab.",
    "image": "images/skylab.svg",
    "category": "space station",
    "family": "station",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "saturn-v",
    "name": "Saturn V",
    "clue": "I launched Apollo astronauts toward the Moon.",
    "fact": "Saturn V was a giant three-stage rocket.",
    "image": "images/saturn-v.svg",
    "category": "rocket",
    "family": "rocket",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "falcon-9",
    "name": "Falcon 9",
    "clue": "My first stage can land and fly again.",
    "fact": "Falcon 9 launches satellites and spacecraft.",
    "image": "images/falcon-9.svg",
    "category": "rocket",
    "family": "rocket",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "space-launch-system",
    "name": "Space Launch System",
    "clue": "I am the large rocket designed for Artemis Moon missions.",
    "fact": "SLS first launched in 2022.",
    "image": "images/space-launch-system.svg",
    "category": "rocket",
    "family": "rocket",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "space-shuttle-discovery",
    "name": "Space Shuttle Discovery",
    "clue": "I was a reusable orbiter that launched Hubble.",
    "fact": "Discovery flew its first space mission in 1984.",
    "image": "images/space-shuttle-discovery.svg",
    "category": "spacecraft",
    "family": "probe",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "apollo-11",
    "name": "Apollo 11",
    "clue": "I brought the first people to the Moon’s surface.",
    "fact": "Apollo 11 landed on the Moon in July 1969.",
    "image": "images/apollo-11.svg",
    "category": "mission",
    "family": "capsule",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "apollo-13",
    "name": "Apollo 13",
    "clue": "I returned safely after an emergency on the way to the Moon.",
    "fact": "The Apollo 13 crew used their lunar module to help them survive.",
    "image": "images/apollo-13.svg",
    "category": "mission",
    "family": "capsule",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "artemis-i",
    "name": "Artemis I",
    "clue": "I tested Orion on an uncrewed flight around the Moon.",
    "fact": "Artemis I launched in 2022 and returned to Earth.",
    "image": "images/artemis-i.svg",
    "category": "mission",
    "family": "capsule",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "neil-armstrong",
    "name": "Neil Armstrong",
    "clue": "I was the first person to step onto the Moon.",
    "fact": "Neil Armstrong walked on the Moon during Apollo 11.",
    "image": "images/neil-armstrong.svg",
    "category": "astronaut",
    "family": "person",
    "source": "https://www.nasa.gov/humans-in-space/astronauts/"
  },
  {
    "id": "buzz-aldrin",
    "name": "Buzz Aldrin",
    "clue": "I walked on the Moon with Neil Armstrong.",
    "fact": "Buzz Aldrin was the lunar module pilot of Apollo 11.",
    "image": "images/buzz-aldrin.svg",
    "category": "astronaut",
    "family": "person",
    "source": "https://www.nasa.gov/humans-in-space/astronauts/"
  },
  {
    "id": "michael-collins",
    "name": "Michael Collins",
    "clue": "I stayed in lunar orbit during the first Moon landing.",
    "fact": "Michael Collins piloted Apollo 11’s command module.",
    "image": "images/michael-collins.svg",
    "category": "astronaut",
    "family": "person",
    "source": "https://www.nasa.gov/humans-in-space/astronauts/"
  },
  {
    "id": "yuri-gagarin",
    "name": "Yuri Gagarin",
    "clue": "I was the first human to travel into space.",
    "fact": "Yuri Gagarin orbited Earth in 1961.",
    "image": "images/yuri-gagarin.svg",
    "category": "astronaut",
    "family": "person",
    "source": "https://www.nasa.gov/humans-in-space/astronauts/"
  },
  {
    "id": "valentina-tereshkova",
    "name": "Valentina Tereshkova",
    "clue": "I was the first woman in space.",
    "fact": "Valentina Tereshkova flew aboard Vostok 6 in 1963.",
    "image": "images/valentina-tereshkova.svg",
    "category": "astronaut",
    "family": "person",
    "source": "https://www.nasa.gov/humans-in-space/astronauts/"
  },
  {
    "id": "sally-ride",
    "name": "Sally Ride",
    "clue": "I was the first American woman in space.",
    "fact": "Sally Ride flew aboard the space shuttle in 1983.",
    "image": "images/sally-ride.svg",
    "category": "astronaut",
    "family": "person",
    "source": "https://www.nasa.gov/humans-in-space/astronauts/"
  },
  {
    "id": "mae-jemison",
    "name": "Mae Jemison",
    "clue": "I was the first Black woman to travel into space.",
    "fact": "Mae Jemison flew aboard Space Shuttle Endeavour in 1992.",
    "image": "images/mae-jemison.svg",
    "category": "astronaut",
    "family": "person",
    "source": "https://www.nasa.gov/humans-in-space/astronauts/"
  },
  {
    "id": "alan-shepard",
    "name": "Alan Shepard",
    "clue": "I was the first American in space.",
    "fact": "Alan Shepard later walked on the Moon during Apollo 14.",
    "image": "images/alan-shepard.svg",
    "category": "astronaut",
    "family": "person",
    "source": "https://www.nasa.gov/humans-in-space/astronauts/"
  },
  {
    "id": "john-glenn",
    "name": "John Glenn",
    "clue": "I was the first American to orbit Earth.",
    "fact": "John Glenn flew aboard Friendship 7 in 1962.",
    "image": "images/john-glenn.svg",
    "category": "astronaut",
    "family": "person",
    "source": "https://www.nasa.gov/humans-in-space/astronauts/"
  },
  {
    "id": "harrison-schmitt",
    "name": "Harrison Schmitt",
    "clue": "I was a geologist who walked on the Moon.",
    "fact": "Harrison Schmitt explored the Moon during Apollo 17.",
    "image": "images/harrison-schmitt.svg",
    "category": "astronaut",
    "family": "person",
    "source": "https://www.nasa.gov/humans-in-space/astronauts/"
  },
  {
    "id": "eugene-cernan",
    "name": "Eugene Cernan",
    "clue": "I commanded the Apollo 17 lunar landing.",
    "fact": "Eugene Cernan stepped off the Moon at the end of Apollo 17 in 1972.",
    "image": "images/eugene-cernan.svg",
    "category": "astronaut",
    "family": "person",
    "source": "https://www.nasa.gov/humans-in-space/astronauts/"
  },
  {
    "id": "luna-2",
    "name": "Luna 2",
    "clue": "I was the first spacecraft to reach the Moon’s surface.",
    "fact": "Luna 2 reached the Moon in 1959.",
    "image": "images/luna-2.svg",
    "category": "mission",
    "family": "capsule",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "luna-3",
    "name": "Luna 3",
    "clue": "I photographed the Moon’s far side in 1959.",
    "fact": "Luna 3 showed people a part of the Moon they had never seen.",
    "image": "images/luna-3.svg",
    "category": "mission",
    "family": "capsule",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "sputnik-1",
    "name": "Sputnik 1",
    "clue": "I was the first artificial satellite to orbit Earth.",
    "fact": "Sputnik 1 was launched in 1957.",
    "image": "images/sputnik-1.svg",
    "category": "spacecraft",
    "family": "sputnik",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "explorer-1",
    "name": "Explorer 1",
    "clue": "I was the first successful United States satellite.",
    "fact": "Explorer 1 helped discover Earth’s radiation belts.",
    "image": "images/explorer-1.svg",
    "category": "spacecraft",
    "family": "probe",
    "source": "https://www.nasa.gov/missions/"
  },
  {
    "id": "vostok-1",
    "name": "Vostok 1",
    "clue": "I carried the first human into orbit.",
    "fact": "Vostok 1 carried Yuri Gagarin around Earth in 1961.",
    "image": "images/vostok-1.svg",
    "category": "mission",
    "family": "capsule",
    "source": "https://www.nasa.gov/missions/"
  }
];
if(typeof module!=='undefined')module.exports=SPACE_OBJECTS;
