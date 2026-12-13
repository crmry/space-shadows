/* Real-photo educational collection. See CREDITS.md. */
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
  },
  {
    "id": "crab-nebula-m1",
    "name": "Crab Nebula (M1)",
    "clue": "My glowing gas is the remains of a stellar explosion seen from Earth in 1054.",
    "fact": "This nebula is the remnant of a star that exploded in 1054.",
    "image": "https://science.nasa.gov/wp-content/uploads/2023/04/hubble_crabnebula-jpg.webp",
    "category": "nebula",
    "family": "nebula",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://science.nasa.gov/wp-content/uploads/2023/04/hubble_crabnebula-jpg.webp",
      "source": "https://science.nasa.gov/image-detail/8x10-ai-3/",
      "credit": "NASA, ESA, J. Hester and A. Loll (Arizona State University)"
    }
  },
  {
    "id": "messier-2",
    "name": "Messier 2",
    "clue": "I am a globular star cluster in Aquarius.",
    "fact": "This globular cluster contains more than 150,000 stars.",
    "image": "https://science.nasa.gov/wp-content/uploads/2023/04/m2-jpg.webp",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://science.nasa.gov/wp-content/uploads/2023/04/m2-jpg.webp",
      "source": "https://science.nasa.gov/image-detail/m2/",
      "credit": "NASA, ESA, STScI and A. Sarajedini (University of Florida)"
    }
  },
  {
    "id": "messier-3",
    "name": "Messier 3",
    "clue": "I am a globular cluster in Canes Venatici.",
    "fact": "This cluster contains hundreds of thousands of stars.",
    "image": "https://science.nasa.gov/wp-content/uploads/2023/04/m3-jpg.webp",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://science.nasa.gov/wp-content/uploads/2023/04/m3-jpg.webp",
      "source": "https://science.nasa.gov/image-detail/m3/",
      "credit": "NASA, ESA, STScI and A. Sarajedini (University of Florida)"
    }
  },
  {
    "id": "messier-4",
    "name": "Messier 4",
    "clue": "I am a globular cluster near Antares in Scorpius.",
    "fact": "This ancient globular cluster is one of the closest to Earth.",
    "image": "https://science.nasa.gov/wp-content/uploads/2023/04/potw1236a-jpg.webp",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://science.nasa.gov/wp-content/uploads/2023/04/potw1236a-jpg.webp",
      "source": "https://science.nasa.gov/image-detail/ancient-orbs-2/",
      "credit": "ESA/Hubble & NASA"
    }
  },
  {
    "id": "messier-5",
    "name": "Messier 5",
    "clue": "I am an ancient globular cluster in Serpens.",
    "fact": "Many of its stars formed more than 12 billion years ago.",
    "image": "https://science.nasa.gov/wp-content/uploads/2023/04/potw1118a-jpg.webp",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://science.nasa.gov/wp-content/uploads/2023/04/potw1118a-jpg.webp",
      "source": "https://science.nasa.gov/image-detail/breathing-new-life-into-an-old-cluster/",
      "credit": "ESA/Hubble & NASA"
    }
  },
  {
    "id": "hercules-globular-cluster-m13",
    "name": "Hercules Globular Cluster (M13)",
    "clue": "Edmond Halley discovered me in Hercules in 1714.",
    "fact": "Edmond Halley discovered this globular cluster in 1714.",
    "image": "https://science.nasa.gov/wp-content/uploads/2023/04/m13-xlarge_web-jpg.webp",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://science.nasa.gov/wp-content/uploads/2023/04/m13-xlarge_web-jpg.webp",
      "source": "https://science.nasa.gov/image-detail/m13-xlarge_web/",
      "credit": "NASA, ESA, and the Hubble Heritage Team (STScI/AURA); acknowledgment C. Bailyn, W. Lewin, A. Sarajedini and W. van Altena"
    }
  },
  {
    "id": "eagle-nebula-m16",
    "name": "Eagle Nebula (M16)",
    "clue": "I contain the famous Pillars of Creation.",
    "fact": "New stars form inside the famous Pillars of Creation.",
    "image": "https://science.nasa.gov/wp-content/uploads/2023/07/38006201014-dea5f67b3f-o.png",
    "category": "nebula",
    "family": "nebula",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://science.nasa.gov/wp-content/uploads/2023/07/38006201014-dea5f67b3f-o.png",
      "source": "https://science.nasa.gov/image-detail/38006201014-dea5f67b3f-o/",
      "credit": "NASA, ESA, and the Hubble Heritage Team (STScI/AURA)"
    }
  },
  {
    "id": "omega-nebula-m17",
    "name": "Omega Nebula (M17)",
    "clue": "I am also called the Swan Nebula.",
    "fact": "New stars are forming within this glowing cloud of gas and dust.",
    "image": "https://science.nasa.gov/wp-content/uploads/2023/04/m17-full_jpg-jpg.webp",
    "category": "nebula",
    "family": "nebula",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://science.nasa.gov/wp-content/uploads/2023/04/m17-full_jpg-jpg.webp",
      "source": "https://science.nasa.gov/image-detail/idl-tiff-file-18/",
      "credit": "NASA, H. Ford (JHU), G. Illingworth (UCSC/LO), M. Clampin (STScI), G. Hartig (STScI), the ACS Science Team and ESA"
    }
  },
  {
    "id": "trifid-nebula-m20",
    "name": "Trifid Nebula (M20)",
    "clue": "Dark dust lanes divide my bright region into three parts.",
    "fact": "Dark dust lanes divide the bright nebula into three sections.",
    "image": "https://science.nasa.gov/wp-content/uploads/2023/04/trifid-neb-full_jpg-jpg.webp",
    "category": "nebula",
    "family": "nebula",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://science.nasa.gov/wp-content/uploads/2023/04/trifid-neb-full_jpg-jpg.webp",
      "source": "https://science.nasa.gov/image-detail/idl-tiff-file-19/",
      "credit": "NASA, ESA and the Hubble Heritage Team (AURA/STScI); acknowledgment F. Yusef-Zadeh (Northwestern University)"
    }
  },
  {
    "id": "messier-22",
    "name": "Messier 22",
    "clue": "I am a bright globular cluster in Sagittarius, roughly 10,000 light-years away.",
    "fact": "This densely packed star cluster is about 10,000 light-years from Earth.",
    "image": "https://science.nasa.gov/wp-content/uploads/2023/04/potw1514a-jpg.webp",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://science.nasa.gov/wp-content/uploads/2023/04/potw1514a-jpg.webp",
      "source": "https://science.nasa.gov/image-detail/the-crammed-centre-of-messier-22-2/",
      "credit": "ESA/Hubble & NASA"
    }
  },
  {
    "id": "dumbbell-nebula-m27",
    "name": "Dumbbell Nebula (M27)",
    "clue": "My two bright lobes resemble a weight used for exercise.",
    "fact": "This planetary nebula formed from material shed by a dying star.",
    "image": "https://science.nasa.gov/wp-content/uploads/2023/04/opo0306a-jpg.webp",
    "category": "nebula",
    "family": "nebula",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://science.nasa.gov/wp-content/uploads/2023/04/opo0306a-jpg.webp",
      "source": "https://science.nasa.gov/image-detail/close-up-of-m27-the-dumbbell-nebula/",
      "credit": "NASA/ESA and the Hubble Heritage Team (STScI/AURA)"
    }
  },
  {
    "id": "messier-28",
    "name": "Messier 28",
    "clue": "I am a globular cluster in Sagittarius containing a pulsar that spins in milliseconds.",
    "fact": "This globular cluster contains a rapidly spinning neutron star called a pulsar.",
    "image": "https://science.nasa.gov/wp-content/uploads/2023/04/m28-jpg.webp",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://science.nasa.gov/wp-content/uploads/2023/04/m28-jpg.webp",
      "source": "https://science.nasa.gov/image-detail/m28/",
      "credit": "NASA, ESA, STScI, R. Buonanno, K. Gebhardt, J. Grindlay and F. Ferraro"
    }
  },
  {
    "id": "messier-30",
    "name": "Messier 30",
    "clue": "I am an ancient globular cluster in Capricornus.",
    "fact": "This ancient star cluster is about 90 light-years across.",
    "image": "https://science.nasa.gov/wp-content/uploads/2023/04/heic0918a-jpg.webp",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://science.nasa.gov/wp-content/uploads/2023/04/heic0918a-jpg.webp",
      "source": "https://science.nasa.gov/image-detail/acs-image-of-messier-30/",
      "credit": "NASA/ESA"
    }
  },
  {
    "id": "andromeda-galaxy-m31",
    "name": "Andromeda Galaxy (M31)",
    "clue": "I am the nearest large spiral galaxy to the Milky Way.",
    "fact": "This is the nearest large spiral galaxy to our Milky Way. Hubble photographed part of its vast disk.",
    "image": "https://science.nasa.gov/wp-content/uploads/2023/04/hs-2015-02-a-hires_jpg-jpg.webp",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://science.nasa.gov/wp-content/uploads/2023/04/hs-2015-02-a-hires_jpg-jpg.webp",
      "source": "https://science.nasa.gov/image-detail/hs-2015-02-a-hires_jpg/",
      "credit": "NASA, ESA, J. Dalcanton, B.F. Williams and L.C. Johnson (University of Washington), PHAT team and R. Gendler"
    }
  },
  {
    "id": "triangulum-galaxy-m33",
    "name": "Triangulum Galaxy (M33)",
    "clue": "I am the third-largest galaxy in our Local Group.",
    "fact": "This spiral galaxy is the third-largest member of the Local Group.",
    "image": "https://science.nasa.gov/wp-content/uploads/2023/04/heic1901a-jpg.webp",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://science.nasa.gov/wp-content/uploads/2023/04/heic1901a-jpg.webp",
      "source": "https://science.nasa.gov/image-detail/the-sharpest-view-ever-of-the-triangulum-galaxy/",
      "credit": "NASA, ESA, M. Durbin, J. Dalcanton and B.F. Williams (University of Washington)"
    }
  },
  {
    "id": "orion-nebula-m42",
    "name": "Orion Nebula (M42)",
    "clue": "I glow in the sword of a famous hunter constellation.",
    "fact": "This glowing nebula is a nursery where new stars are forming.",
    "image": "https://science.nasa.gov/wp-content/uploads/2023/04/orion-nebula-xlarge_web-jpg.webp",
    "category": "nebula",
    "family": "nebula",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://science.nasa.gov/wp-content/uploads/2023/04/orion-nebula-xlarge_web-jpg.webp",
      "source": "https://science.nasa.gov/image-detail/orion-nebula-xlarge_web/",
      "credit": "NASA, ESA, M. Robberto (STScI/ESA) and Hubble Space Telescope Orion Treasury Project Team"
    }
  },
  {
    "id": "mairan-s-nebula-m43",
    "name": "Mairan’s Nebula (M43)",
    "clue": "A dark dust lane separates me from the main Orion Nebula.",
    "fact": "A dust lane separates this glowing region from the main Orion Nebula.",
    "image": "https://science.nasa.gov/wp-content/uploads/2023/04/heic0601c-jpg.webp",
    "category": "nebula",
    "family": "nebula",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://science.nasa.gov/wp-content/uploads/2023/04/heic0601c-jpg.webp",
      "source": "https://science.nasa.gov/image-detail/heic0601c/",
      "credit": "NASA, ESA, M. Robberto (STScI/ESA) and Hubble Space Telescope Orion Treasury Project Team"
    }
  },
  {
    "id": "miranda",
    "name": "Miranda",
    "clue": "I orbit Uranus and have a patchwork surface.",
    "fact": "Miranda has enormous cliffs and a patchwork surface.",
    "image": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia02/pia02217/PIA02217.jpg?fit=clip&h=150&w=150",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html",
    "photo": {
      "url": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia02/pia02217/PIA02217.jpg?fit=clip&h=150&w=150",
      "source": "https://science.nasa.gov/photojournal/miranda/",
      "credit": "NASA/JPL"
    }
  },
  {
    "id": "charon",
    "name": "Charon",
    "clue": "I am the largest moon of Pluto.",
    "fact": "Charon is Pluto’s largest moon.",
    "image": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia19/pia19968/PIA19968.jpg?fit=clip&h=150&w=150",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html",
    "photo": {
      "url": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia19/pia19968/PIA19968.jpg?fit=clip&h=150&w=150",
      "source": "https://science.nasa.gov/photojournal/charon-in-enhanced-color/",
      "credit": "NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute"
    }
  },
  {
    "id": "io",
    "name": "Io",
    "clue": "I orbit Jupiter and have many active volcanoes.",
    "fact": "Io has many active volcanoes.",
    "image": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia02/pia02308/PIA02308.jpg?fit=clip&h=150&w=150",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html",
    "photo": {
      "url": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia02/pia02308/PIA02308.jpg?fit=clip&h=150&w=150",
      "source": "https://science.nasa.gov/photojournal/global-image-of-io-true-color/",
      "credit": "NASA/JPL/University of Arizona"
    }
  },
  {
    "id": "phobos",
    "name": "Phobos",
    "clue": "I am the larger of the two moons of Mars.",
    "fact": "Phobos is the larger of Mars’s two moons.",
    "image": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia04/pia04521/PIA04521.jpg?fit=clip&h=150&w=150",
    "category": "moon",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html",
    "photo": {
      "url": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia04/pia04521/PIA04521.jpg?fit=clip&h=150&w=150",
      "source": "https://science.nasa.gov/photojournal/martian-moon-phobos/",
      "credit": "NASA/JPL/Malin Space Science Systems"
    }
  },
  {
    "id": "deimos",
    "name": "Deimos",
    "clue": "I am the smaller of the two moons of Mars.",
    "fact": "Deimos is the smaller of Mars’s two moons.",
    "image": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia08/pia08667/PIA08667.jpg?fit=clip&h=150&w=150",
    "category": "moon",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html",
    "photo": {
      "url": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia08/pia08667/PIA08667.jpg?fit=clip&h=150&w=150",
      "source": "https://science.nasa.gov/photojournal/pj-deimos/",
      "credit": "NASA/JPL/Malin Space Science Systems"
    }
  },
  {
    "id": "callisto",
    "name": "Callisto",
    "clue": "I orbit Jupiter and have a heavily cratered surface.",
    "fact": "Callisto is covered with many impact craters.",
    "image": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia03/pia03456/PIA03456.jpg?fit=clip&h=150&w=150",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html",
    "photo": {
      "url": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia03/pia03456/PIA03456.jpg?fit=clip&h=150&w=150",
      "source": "https://science.nasa.gov/photojournal/global-callisto-in-color/",
      "credit": "NASA/JPL/DLR"
    }
  },
  {
    "id": "enceladus",
    "name": "Enceladus",
    "clue": "I orbit Saturn and spray water-rich material into space.",
    "fact": "Enceladus sprays water-rich material into space from cracks near its south pole.",
    "image": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia06/pia06254/PIA06254.jpg?fit=clip&h=150&w=150",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html",
    "photo": {
      "url": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia06/pia06254/PIA06254.jpg?fit=clip&h=150&w=150",
      "source": "https://science.nasa.gov/photojournal/zooming-in-on-enceladus-mosaic/",
      "credit": "NASA/JPL/Space Science Institute"
    }
  },
  {
    "id": "tethys",
    "name": "Tethys",
    "clue": "I am a natural moon of Saturn.",
    "fact": "Tethys is a natural satellite of Saturn. A natural satellite travels around another space object.",
    "image": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia07/pia07738/PIA07738.jpg?fit=clip&h=150&w=150",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html",
    "photo": {
      "url": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia07/pia07738/PIA07738.jpg?fit=clip&h=150&w=150",
      "source": "https://science.nasa.gov/photojournal/tethys-in-full-view/",
      "credit": "NASA/JPL/Space Science Institute"
    }
  },
  {
    "id": "dione",
    "name": "Dione",
    "clue": "I am a natural moon of Saturn.",
    "fact": "Dione is a natural satellite of Saturn. A natural satellite travels around another space object.",
    "image": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia07/pia07746/PIA07746.jpg?fit=clip&h=150&w=150",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html",
    "photo": {
      "url": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia07/pia07746/PIA07746.jpg?fit=clip&h=150&w=150",
      "source": "https://science.nasa.gov/photojournal/dione-in-full-view/",
      "credit": "NASA/JPL/Space Science Institute"
    }
  },
  {
    "id": "phoebe",
    "name": "Phoebe",
    "clue": "I am a natural moon of Saturn.",
    "fact": "Phoebe is a natural satellite of Saturn. A natural satellite travels around another space object.",
    "image": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia06/pia06064/PIA06064.jpg?fit=clip&h=150&w=150",
    "category": "moon",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html",
    "photo": {
      "url": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia06/pia06064/PIA06064.jpg?fit=clip&h=150&w=150",
      "source": "https://science.nasa.gov/photojournal/the-face-of-phoebe/",
      "credit": "NASA/JPL/Space Science Institute"
    }
  },
  {
    "id": "mimas",
    "name": "Mimas",
    "clue": "I orbit Saturn and have a very large crater.",
    "fact": "Mimas has a huge crater called Herschel.",
    "image": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia12/pia12568/PIA12568.jpg?fit=clip&h=150&w=150",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html",
    "photo": {
      "url": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia12/pia12568/PIA12568.jpg?fit=clip&h=150&w=150",
      "source": "https://science.nasa.gov/photojournal/examining-herschel-crater/",
      "credit": "NASA/JPL/Space Science Institute"
    }
  },
  {
    "id": "ganymede",
    "name": "Ganymede",
    "clue": "I orbit Jupiter and am the largest moon in the solar system.",
    "fact": "Ganymede is the largest moon in our solar system.",
    "image": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia24/pia24681/jpeg/PIA24681.jpg?fit=clip&h=150&w=150",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html",
    "photo": {
      "url": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia24/pia24681/jpeg/PIA24681.jpg?fit=clip&h=150&w=150",
      "source": "https://science.nasa.gov/photojournal/junos-ganymede-close-up/",
      "credit": "NASA/JPL-Caltech/SwRI/MSSS"
    }
  },
  {
    "id": "triton",
    "name": "Triton",
    "clue": "I orbit Neptune backwards compared with its rotation.",
    "fact": "Triton orbits Neptune in the opposite direction to Neptune’s rotation.",
    "image": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia02/pia02214/PIA02214.jpg?fit=clip&h=150&w=150",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html",
    "photo": {
      "url": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia02/pia02214/PIA02214.jpg?fit=clip&h=150&w=150",
      "source": "https://science.nasa.gov/photojournal/triton-4/",
      "credit": "NASA/JPL"
    }
  },
  {
    "id": "eros",
    "name": "Eros",
    "clue": "I am asteroid number 433, a small object orbiting the Sun.",
    "fact": "The NEAR Shoemaker spacecraft landed on Eros in 2001.",
    "image": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia02/pia02467/PIA02467.jpg?fit=clip&h=150&w=150",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/",
    "photo": {
      "url": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia02/pia02467/PIA02467.jpg?fit=clip&h=150&w=150",
      "source": "https://science.nasa.gov/photojournal/nears-first-whole-eros-mosaic-from-orbit/",
      "credit": "NASA/JPL/JHUAPL"
    }
  },
  {
    "id": "ida",
    "name": "Ida",
    "clue": "I am asteroid number 243, a small object orbiting the Sun.",
    "fact": "Ida has a little moon named Dactyl.",
    "image": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia00/pia00135/PIA00135.jpg?fit=clip&h=150&w=150",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/",
    "photo": {
      "url": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia00/pia00135/PIA00135.jpg?fit=clip&h=150&w=150",
      "source": "https://science.nasa.gov/photojournal/asteroid-ida-five-frame-mosaic/",
      "credit": "NASA/JPL"
    }
  },
  {
    "id": "gaspra",
    "name": "Gaspra",
    "clue": "I am asteroid number 951, a small object orbiting the Sun.",
    "fact": "Galileo flew past Gaspra in 1991.",
    "image": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia00/pia00118/PIA00118.jpg?fit=clip&h=150&w=150",
    "category": "asteroid",
    "family": "rock",
    "source": "https://ssd.jpl.nasa.gov/sb/",
    "photo": {
      "url": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia00/pia00118/PIA00118.jpg?fit=clip&h=150&w=150",
      "source": "https://science.nasa.gov/photojournal/gaspra-highest-resolution-mosaic/",
      "credit": "NASA/JPL"
    }
  },
  {
    "id": "perseverance",
    "name": "Perseverance",
    "clue": "I explore Jezero Crater on Mars.",
    "fact": "Perseverance collects rock samples for possible future study on Earth.",
    "image": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia26/pia26344/PIA26344.jpg?fit=clip&h=150&w=150",
    "category": "rover",
    "family": "rover",
    "source": "https://www.nasa.gov/missions/",
    "photo": {
      "url": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia26/pia26344/PIA26344.jpg?fit=clip&h=150&w=150",
      "source": "https://science.nasa.gov/photojournal/perseverances-selfie-with-cheyava-falls/",
      "credit": "NASA/JPL-Caltech/MSSS"
    }
  },
  {
    "id": "curiosity",
    "name": "Curiosity",
    "clue": "I explore Gale Crater on Mars.",
    "fact": "Curiosity has a laboratory for studying Martian rocks and soil.",
    "image": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia24/pia24543/PIA24543.jpg?fit=clip&h=150&w=150",
    "category": "rover",
    "family": "rover",
    "source": "https://www.nasa.gov/missions/",
    "photo": {
      "url": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia24/pia24543/PIA24543.jpg?fit=clip&h=150&w=150",
      "source": "https://science.nasa.gov/photojournal/curiositys-selfie-at-mont-mercou/",
      "credit": "NASA/JPL-Caltech/MSSS"
    }
  },
  {
    "id": "europa",
    "name": "Europa",
    "clue": "I orbit Jupiter and may hide an ocean beneath my ice.",
    "fact": "Europa likely has a salty ocean under its icy surface.",
    "image": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia02/pia02590/PIA02590.jpg?fit=clip&h=150&w=150",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html",
    "photo": {
      "url": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia02/pia02590/PIA02590.jpg?fit=clip&h=150&w=150",
      "source": "https://science.nasa.gov/photojournal/europas-frozen-surface-2/",
      "credit": "NASA/JPL/University of Arizona"
    }
  },
  {
    "id": "moon",
    "name": "Moon",
    "clue": "I orbit Earth and people have walked on my surface.",
    "fact": "The Moon is Earth’s natural satellite. People first walked on it in 1969.",
    "image": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/earths-moon/outreach-materials/NASA-LRO-Moon-mosaic.png?fit=clip&h=150&w=150",
    "category": "moon",
    "family": "round",
    "source": "https://ssd.jpl.nasa.gov/sats/discovery.html",
    "photo": {
      "url": "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/earths-moon/outreach-materials/NASA-LRO-Moon-mosaic.png?fit=clip&h=150&w=150",
      "source": "https://science.nasa.gov/resource/moon-mosaic/",
      "credit": "NASA Scientific Visualization Studio / Lunar Reconnaissance Orbiter"
    }
  },
  {
    "id": "butterfly-cluster-m6",
    "name": "Butterfly Cluster (M6)",
    "clue": "I am an open star cluster in the direction of Scorpius.",
    "fact": "M6 is an open star cluster seen in Scorpius. It is a group of stars that formed together.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Messier_006_2MASS.jpg/500px-Messier_006_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Messier_006_2MASS.jpg/500px-Messier_006_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_006_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/1/10/Messier_006_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "ptolemy-s-cluster-m7",
    "name": "Ptolemy’s Cluster (M7)",
    "clue": "I am an open star cluster in the direction of Scorpius.",
    "fact": "M7 is an open star cluster seen in Scorpius. It is a group of stars that formed together.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Messier_007_2MASS.jpg/500px-Messier_007_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Messier_007_2MASS.jpg/500px-Messier_007_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_007_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/c/c9/Messier_007_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "lagoon-nebula-m8",
    "name": "Lagoon Nebula (M8)",
    "clue": "I am a nebula in the direction of Sagittarius.",
    "fact": "M8 is a nebula seen in Sagittarius. Nebulae contain gas and dust in space.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Messier_008_2MASS.jpg/500px-Messier_008_2MASS.jpg",
    "category": "nebula",
    "family": "nebula",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Messier_008_2MASS.jpg/500px-Messier_008_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_008_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/3/3f/Messier_008_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-9",
    "name": "Messier 9",
    "clue": "I am a globular star cluster in the direction of Ophiuchus.",
    "fact": "M9 is a globular star cluster seen in Ophiuchus. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Messier_009_2MASS.jpg/500px-Messier_009_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Messier_009_2MASS.jpg/500px-Messier_009_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_009_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/8/8d/Messier_009_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-10",
    "name": "Messier 10",
    "clue": "I am a globular star cluster in the direction of Ophiuchus.",
    "fact": "M10 is a globular star cluster seen in Ophiuchus. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Messier_010_2MASS.jpg/500px-Messier_010_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Messier_010_2MASS.jpg/500px-Messier_010_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_010_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/5/56/Messier_010_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "wild-duck-cluster-m11",
    "name": "Wild Duck Cluster (M11)",
    "clue": "I am an open star cluster in the direction of Scutum.",
    "fact": "M11 is an open star cluster seen in Scutum. It is a group of stars that formed together.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Messier_011_2MASS.jpg/500px-Messier_011_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Messier_011_2MASS.jpg/500px-Messier_011_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_011_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/8/8d/Messier_011_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-12",
    "name": "Messier 12",
    "clue": "I am a globular star cluster in the direction of Ophiuchus.",
    "fact": "M12 is a globular star cluster seen in Ophiuchus. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Messier_012_2MASS.jpg/500px-Messier_012_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Messier_012_2MASS.jpg/500px-Messier_012_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_012_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/7/70/Messier_012_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-14",
    "name": "Messier 14",
    "clue": "I am a globular star cluster in the direction of Ophiuchus.",
    "fact": "M14 is a globular star cluster seen in Ophiuchus. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/5/5a/Messier_014_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/5/5a/Messier_014_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_014_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/5/5a/Messier_014_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-15",
    "name": "Messier 15",
    "clue": "I am a globular star cluster in the direction of Pegasus.",
    "fact": "M15 is a globular star cluster seen in Pegasus. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/c/c6/Messier_015_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/c/c6/Messier_015_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_015_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/c/c6/Messier_015_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-18",
    "name": "Messier 18",
    "clue": "I am an open star cluster in the direction of Sagittarius.",
    "fact": "M18 is an open star cluster seen in Sagittarius. It is a group of stars that formed together.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Messier_018_2MASS.jpg/500px-Messier_018_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Messier_018_2MASS.jpg/500px-Messier_018_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_018_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/d/d7/Messier_018_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-19",
    "name": "Messier 19",
    "clue": "I am a globular star cluster in the direction of Ophiuchus.",
    "fact": "M19 is a globular star cluster seen in Ophiuchus. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Messier_019_2MASS.jpg/500px-Messier_019_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Messier_019_2MASS.jpg/500px-Messier_019_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_019_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/2/24/Messier_019_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-21",
    "name": "Messier 21",
    "clue": "I am an open star cluster in the direction of Sagittarius.",
    "fact": "M21 is an open star cluster seen in Sagittarius. It is a group of stars that formed together.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Messier_021_2MASS.jpg/500px-Messier_021_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Messier_021_2MASS.jpg/500px-Messier_021_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_021_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/3/3a/Messier_021_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-23",
    "name": "Messier 23",
    "clue": "I am an open star cluster in the direction of Sagittarius.",
    "fact": "M23 is an open star cluster seen in Sagittarius. It is a group of stars that formed together.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Messier_023_2MASS.jpg/500px-Messier_023_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Messier_023_2MASS.jpg/500px-Messier_023_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_023_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/5/5d/Messier_023_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "sagittarius-star-cloud-m24",
    "name": "Sagittarius Star Cloud (M24)",
    "clue": "I am a star cloud in the direction of Sagittarius.",
    "fact": "M24 is a star cloud seen in Sagittarius. It is a view of many stars in the Milky Way.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Messier_024_2MASS.jpg/500px-Messier_024_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Messier_024_2MASS.jpg/500px-Messier_024_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_024_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/e/e0/Messier_024_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-25",
    "name": "Messier 25",
    "clue": "I am an open star cluster in the direction of Sagittarius.",
    "fact": "M25 is an open star cluster seen in Sagittarius. It is a group of stars that formed together.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Messier_025_2MASS.jpg/500px-Messier_025_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Messier_025_2MASS.jpg/500px-Messier_025_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_025_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/7/73/Messier_025_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-26",
    "name": "Messier 26",
    "clue": "I am an open star cluster in the direction of Scutum.",
    "fact": "M26 is an open star cluster seen in Scutum. It is a group of stars that formed together.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Messier_026_2MASS.jpg/500px-Messier_026_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Messier_026_2MASS.jpg/500px-Messier_026_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_026_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/1/1b/Messier_026_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-29",
    "name": "Messier 29",
    "clue": "I am an open star cluster in the direction of Cygnus.",
    "fact": "M29 is an open star cluster seen in Cygnus. It is a group of stars that formed together.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Messier_029_2MASS.jpg/500px-Messier_029_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Messier_029_2MASS.jpg/500px-Messier_029_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_029_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/6/69/Messier_029_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-32",
    "name": "Messier 32",
    "clue": "I am a elliptical galaxy in the direction of Andromeda.",
    "fact": "M32 is a elliptical galaxy seen in Andromeda. Elliptical galaxies have a rounded or stretched-out shape.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Messier_032_2MASS.jpg/500px-Messier_032_2MASS.jpg",
    "category": "galaxy",
    "family": "galaxy",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Messier_032_2MASS.jpg/500px-Messier_032_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_032_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/d/dc/Messier_032_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-34",
    "name": "Messier 34",
    "clue": "I am an open star cluster in the direction of Perseus.",
    "fact": "M34 is an open star cluster seen in Perseus. It is a group of stars that formed together.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Messier_034_2MASS.jpg/500px-Messier_034_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Messier_034_2MASS.jpg/500px-Messier_034_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_034_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/7/7c/Messier_034_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-35",
    "name": "Messier 35",
    "clue": "I am an open star cluster in the direction of Gemini.",
    "fact": "M35 is an open star cluster seen in Gemini. It is a group of stars that formed together.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Messier_035_2MASS.jpg/500px-Messier_035_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Messier_035_2MASS.jpg/500px-Messier_035_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_035_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/a/a0/Messier_035_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-36",
    "name": "Messier 36",
    "clue": "I am an open star cluster in the direction of Auriga.",
    "fact": "M36 is an open star cluster seen in Auriga. It is a group of stars that formed together.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Messier_036_2MASS.jpg/500px-Messier_036_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Messier_036_2MASS.jpg/500px-Messier_036_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_036_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/4/48/Messier_036_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-37",
    "name": "Messier 37",
    "clue": "I am an open star cluster in the direction of Auriga.",
    "fact": "M37 is an open star cluster seen in Auriga. It is a group of stars that formed together.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Messier_037_2MASS.jpg/500px-Messier_037_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Messier_037_2MASS.jpg/500px-Messier_037_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_037_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/4/4e/Messier_037_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-38",
    "name": "Messier 38",
    "clue": "I am an open star cluster in the direction of Auriga.",
    "fact": "M38 is an open star cluster seen in Auriga. It is a group of stars that formed together.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Messier_038_2MASS.jpg/500px-Messier_038_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Messier_038_2MASS.jpg/500px-Messier_038_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_038_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/b/bc/Messier_038_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-39",
    "name": "Messier 39",
    "clue": "I am an open star cluster in the direction of Cygnus.",
    "fact": "M39 is an open star cluster seen in Cygnus. It is a group of stars that formed together.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Messier_039_2MASS.jpg/500px-Messier_039_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Messier_039_2MASS.jpg/500px-Messier_039_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_039_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/9/9d/Messier_039_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-40",
    "name": "Messier 40",
    "clue": "I am a pair of stars in the direction of Ursa Major.",
    "fact": "M40 is a pair of stars seen in Ursa Major. The two stars appear close together in our sky.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/3/32/Messier_040_2MASS.jpg",
    "category": "star pair",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/3/32/Messier_040_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_040_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/3/32/Messier_040_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-41",
    "name": "Messier 41",
    "clue": "I am an open star cluster in the direction of Canis Major.",
    "fact": "M41 is an open star cluster seen in Canis Major. It is a group of stars that formed together.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Messier_041_2MASS.jpg/500px-Messier_041_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Messier_041_2MASS.jpg/500px-Messier_041_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_041_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/c/c1/Messier_041_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "beehive-cluster-m44",
    "name": "Beehive Cluster (M44)",
    "clue": "I am an open star cluster in the direction of Cancer.",
    "fact": "M44 is an open star cluster seen in Cancer. It is a group of stars that formed together.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Messier_044_2MASS.jpg/500px-Messier_044_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Messier_044_2MASS.jpg/500px-Messier_044_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_044_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/3/3a/Messier_044_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "pleiades-m45",
    "name": "Pleiades (M45)",
    "clue": "I am an open star cluster in the direction of Taurus.",
    "fact": "M45 is an open star cluster seen in Taurus. It is a group of stars that formed together.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Messier_045_2MASS.jpg/500px-Messier_045_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Messier_045_2MASS.jpg/500px-Messier_045_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_045_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/8/89/Messier_045_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-46",
    "name": "Messier 46",
    "clue": "I am an open star cluster in the direction of Puppis.",
    "fact": "M46 is an open star cluster seen in Puppis. It is a group of stars that formed together.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Messier_046_2MASS.jpg/500px-Messier_046_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Messier_046_2MASS.jpg/500px-Messier_046_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_046_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/c/cd/Messier_046_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-47",
    "name": "Messier 47",
    "clue": "I am an open star cluster in the direction of Puppis.",
    "fact": "M47 is an open star cluster seen in Puppis. It is a group of stars that formed together.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Messier_047_2MASS.jpg/500px-Messier_047_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Messier_047_2MASS.jpg/500px-Messier_047_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_047_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/b/bd/Messier_047_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-48",
    "name": "Messier 48",
    "clue": "I am an open star cluster in the direction of Hydra.",
    "fact": "M48 is an open star cluster seen in Hydra. It is a group of stars that formed together.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Messier_048_2MASS.jpg/500px-Messier_048_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Messier_048_2MASS.jpg/500px-Messier_048_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_048_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/8/82/Messier_048_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-49",
    "name": "Messier 49",
    "clue": "I am a elliptical galaxy in the direction of Virgo.",
    "fact": "M49 is a elliptical galaxy seen in Virgo. Elliptical galaxies have a rounded or stretched-out shape.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Messier_049_2MASS.jpg/500px-Messier_049_2MASS.jpg",
    "category": "galaxy",
    "family": "galaxy",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Messier_049_2MASS.jpg/500px-Messier_049_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_049_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/7/7f/Messier_049_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-50",
    "name": "Messier 50",
    "clue": "I am an open star cluster in the direction of Monoceros.",
    "fact": "M50 is an open star cluster seen in Monoceros. It is a group of stars that formed together.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Messier_050_2MASS.jpg/500px-Messier_050_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Messier_050_2MASS.jpg/500px-Messier_050_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_050_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/1/1c/Messier_050_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "whirlpool-galaxy-m51",
    "name": "Whirlpool Galaxy (M51)",
    "clue": "I am a spiral galaxy in the direction of Canes Venatici.",
    "fact": "M51 is a spiral galaxy seen in Canes Venatici. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Messier_051_2MASS.jpg/500px-Messier_051_2MASS.jpg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Messier_051_2MASS.jpg/500px-Messier_051_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_051_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/2/24/Messier_051_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-52",
    "name": "Messier 52",
    "clue": "I am an open star cluster in the direction of Cassiopeia.",
    "fact": "M52 is an open star cluster seen in Cassiopeia. It is a group of stars that formed together.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Messier_052_2MASS.jpg/500px-Messier_052_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Messier_052_2MASS.jpg/500px-Messier_052_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_052_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/4/41/Messier_052_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-53",
    "name": "Messier 53",
    "clue": "I am a globular star cluster in the direction of Coma Berenices.",
    "fact": "M53 is a globular star cluster seen in Coma Berenices. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Messier_053_2MASS.jpg/500px-Messier_053_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Messier_053_2MASS.jpg/500px-Messier_053_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_053_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/5/53/Messier_053_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-54",
    "name": "Messier 54",
    "clue": "I am a globular star cluster in the direction of Sagittarius.",
    "fact": "M54 is a globular star cluster seen in Sagittarius. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Messier_054_2MASS.jpg/500px-Messier_054_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Messier_054_2MASS.jpg/500px-Messier_054_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_054_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/c/cc/Messier_054_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-55",
    "name": "Messier 55",
    "clue": "I am a globular star cluster in the direction of Sagittarius.",
    "fact": "M55 is a globular star cluster seen in Sagittarius. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Messier_055_2MASS.jpg/500px-Messier_055_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Messier_055_2MASS.jpg/500px-Messier_055_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_055_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/6/66/Messier_055_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-56",
    "name": "Messier 56",
    "clue": "I am a globular star cluster in the direction of Lyra.",
    "fact": "M56 is a globular star cluster seen in Lyra. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Messier_056_2MASS.jpg/500px-Messier_056_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Messier_056_2MASS.jpg/500px-Messier_056_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_056_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/7/73/Messier_056_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "ring-nebula-m57",
    "name": "Ring Nebula (M57)",
    "clue": "I am a planetary nebula in the direction of Lyra.",
    "fact": "M57 is a planetary nebula seen in Lyra. It formed from material released by a dying star, not from a planet.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Messier_057_2MASS.jpg/500px-Messier_057_2MASS.jpg",
    "category": "nebula",
    "family": "nebula",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Messier_057_2MASS.jpg/500px-Messier_057_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_057_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/2/2f/Messier_057_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-58",
    "name": "Messier 58",
    "clue": "I am a spiral galaxy in the direction of Virgo.",
    "fact": "M58 is a spiral galaxy seen in Virgo. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/9/9b/Messier_058_2MASS.jpg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/9/9b/Messier_058_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_058_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/9/9b/Messier_058_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-59",
    "name": "Messier 59",
    "clue": "I am a elliptical galaxy in the direction of Virgo.",
    "fact": "M59 is a elliptical galaxy seen in Virgo. Elliptical galaxies have a rounded or stretched-out shape.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/d/d2/Messier_059_2MASS.jpg",
    "category": "galaxy",
    "family": "galaxy",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/d/d2/Messier_059_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_059_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/d/d2/Messier_059_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-60",
    "name": "Messier 60",
    "clue": "I am a elliptical galaxy in the direction of Virgo.",
    "fact": "M60 is a elliptical galaxy seen in Virgo. Elliptical galaxies have a rounded or stretched-out shape.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/a/ad/Messier_060_2MASS.jpg",
    "category": "galaxy",
    "family": "galaxy",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/a/ad/Messier_060_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_060_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/a/ad/Messier_060_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-61",
    "name": "Messier 61",
    "clue": "I am a spiral galaxy in the direction of Virgo.",
    "fact": "M61 is a spiral galaxy seen in Virgo. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/c/c8/Messier_061_2MASS.jpg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/c/c8/Messier_061_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_061_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/c/c8/Messier_061_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-62",
    "name": "Messier 62",
    "clue": "I am a globular star cluster in the direction of Ophiuchus.",
    "fact": "M62 is a globular star cluster seen in Ophiuchus. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/4/42/Messier_062_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/4/42/Messier_062_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_062_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/4/42/Messier_062_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "sunflower-galaxy-m63",
    "name": "Sunflower Galaxy (M63)",
    "clue": "I am a spiral galaxy in the direction of Canes Venatici.",
    "fact": "M63 is a spiral galaxy seen in Canes Venatici. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Messier_063_2MASS.jpg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Messier_063_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_063_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Messier_063_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "black-eye-galaxy-m64",
    "name": "Black Eye Galaxy (M64)",
    "clue": "I am a spiral galaxy in the direction of Coma Berenices.",
    "fact": "M64 is a spiral galaxy seen in Coma Berenices. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/c/c3/Messier_064_2MASS.jpg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/c/c3/Messier_064_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_064_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/c/c3/Messier_064_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-65",
    "name": "Messier 65",
    "clue": "I am a spiral galaxy in the direction of Leo.",
    "fact": "M65 is a spiral galaxy seen in Leo. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/d/d5/Messier_065_2MASS.jpg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/d/d5/Messier_065_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_065_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/d/d5/Messier_065_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-66",
    "name": "Messier 66",
    "clue": "I am a spiral galaxy in the direction of Leo.",
    "fact": "M66 is a spiral galaxy seen in Leo. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/d/d6/Messier_066_2MASS.jpg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/d/d6/Messier_066_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_066_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/d/d6/Messier_066_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-67",
    "name": "Messier 67",
    "clue": "I am an open star cluster in the direction of Cancer.",
    "fact": "M67 is an open star cluster seen in Cancer. It is a group of stars that formed together.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Messier_067_2MASS.jpg/500px-Messier_067_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Messier_067_2MASS.jpg/500px-Messier_067_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_067_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/1/1d/Messier_067_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-68",
    "name": "Messier 68",
    "clue": "I am a globular star cluster in the direction of Hydra.",
    "fact": "M68 is a globular star cluster seen in Hydra. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Messier_068_2MASS.jpg/500px-Messier_068_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Messier_068_2MASS.jpg/500px-Messier_068_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_068_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/b/bc/Messier_068_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-69",
    "name": "Messier 69",
    "clue": "I am a globular star cluster in the direction of Sagittarius.",
    "fact": "M69 is a globular star cluster seen in Sagittarius. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Messier_069_2MASS.jpg/500px-Messier_069_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Messier_069_2MASS.jpg/500px-Messier_069_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_069_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/9/91/Messier_069_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-70",
    "name": "Messier 70",
    "clue": "I am a globular star cluster in the direction of Sagittarius.",
    "fact": "M70 is a globular star cluster seen in Sagittarius. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/3/38/Messier_070_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/3/38/Messier_070_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_070_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/3/38/Messier_070_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-71",
    "name": "Messier 71",
    "clue": "I am a globular star cluster in the direction of Sagitta.",
    "fact": "M71 is a globular star cluster seen in Sagitta. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/d/d9/Messier_071_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/d/d9/Messier_071_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_071_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/d/d9/Messier_071_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-72",
    "name": "Messier 72",
    "clue": "I am a globular star cluster in the direction of Aquarius.",
    "fact": "M72 is a globular star cluster seen in Aquarius. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Messier_072_2MASS.jpg/500px-Messier_072_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Messier_072_2MASS.jpg/500px-Messier_072_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_072_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/5/51/Messier_072_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-73",
    "name": "Messier 73",
    "clue": "I am a asterism in the direction of Aquarius.",
    "fact": "M73 is a asterism seen in Aquarius. It is a small apparent pattern of stars, rather than a true cluster.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/c/c2/Messier_073_2MASS.jpg",
    "category": "star group",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/c/c2/Messier_073_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_073_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/c/c2/Messier_073_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "phantom-galaxy-m74",
    "name": "Phantom Galaxy (M74)",
    "clue": "I am a spiral galaxy in the direction of Pisces.",
    "fact": "M74 is a spiral galaxy seen in Pisces. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/9/91/Messier_074_2MASS.jpg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/9/91/Messier_074_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_074_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/9/91/Messier_074_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-75",
    "name": "Messier 75",
    "clue": "I am a globular star cluster in the direction of Sagittarius.",
    "fact": "M75 is a globular star cluster seen in Sagittarius. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/5/56/Messier_075_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/5/56/Messier_075_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_075_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/5/56/Messier_075_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "little-dumbbell-nebula-m76",
    "name": "Little Dumbbell Nebula (M76)",
    "clue": "I am a planetary nebula in the direction of Perseus.",
    "fact": "M76 is a planetary nebula seen in Perseus. It formed from material released by a dying star, not from a planet.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Messier_076_2MASS.jpg",
    "category": "nebula",
    "family": "nebula",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Messier_076_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_076_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Messier_076_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-77",
    "name": "Messier 77",
    "clue": "I am a spiral galaxy in the direction of Cetus.",
    "fact": "M77 is a spiral galaxy seen in Cetus. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/6/67/Messier_object_077.jpg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/6/67/Messier_object_077.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_object_077.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/6/67/Messier_object_077.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-78",
    "name": "Messier 78",
    "clue": "I am a reflection nebula in the direction of Orion.",
    "fact": "M78 is a reflection nebula seen in Orion. Dust reflects light from nearby stars.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Messier_078_2MASS.jpg/500px-Messier_078_2MASS.jpg",
    "category": "nebula",
    "family": "nebula",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Messier_078_2MASS.jpg/500px-Messier_078_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_078_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/e/eb/Messier_078_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-79",
    "name": "Messier 79",
    "clue": "I am a globular star cluster in the direction of Lepus.",
    "fact": "M79 is a globular star cluster seen in Lepus. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/b/b7/Messier_079_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/b/b7/Messier_079_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_079_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/b/b7/Messier_079_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-80",
    "name": "Messier 80",
    "clue": "I am a globular star cluster in the direction of Scorpius.",
    "fact": "M80 is a globular star cluster seen in Scorpius. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/e/e0/Messier_080_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/e/e0/Messier_080_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_080_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/e/e0/Messier_080_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "bode-s-galaxy-m81",
    "name": "Bode’s Galaxy (M81)",
    "clue": "I am a spiral galaxy in the direction of Ursa Major.",
    "fact": "M81 is a spiral galaxy seen in Ursa Major. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Messier_081_2MASS.jpg/500px-Messier_081_2MASS.jpg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Messier_081_2MASS.jpg/500px-Messier_081_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_081_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/6/6a/Messier_081_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "cigar-galaxy-m82",
    "name": "Cigar Galaxy (M82)",
    "clue": "I am a galaxy in the direction of Ursa Major.",
    "fact": "M82 is a galaxy seen in Ursa Major. It is famous for a burst of star formation.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/8/83/Messier_082_2MASS.jpg",
    "category": "galaxy",
    "family": "galaxy",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/8/83/Messier_082_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_082_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/8/83/Messier_082_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "southern-pinwheel-galaxy-m83",
    "name": "Southern Pinwheel Galaxy (M83)",
    "clue": "I am a spiral galaxy in the direction of Hydra.",
    "fact": "M83 is a spiral galaxy seen in Hydra. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Messier_083_2MASS.jpg/500px-Messier_083_2MASS.jpg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Messier_083_2MASS.jpg/500px-Messier_083_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_083_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/0/02/Messier_083_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-84",
    "name": "Messier 84",
    "clue": "I am a elliptical galaxy in the direction of Virgo.",
    "fact": "M84 is a elliptical galaxy seen in Virgo. Elliptical galaxies have a rounded or stretched-out shape.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Messier_084_2MASS.jpg/500px-Messier_084_2MASS.jpg",
    "category": "galaxy",
    "family": "galaxy",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Messier_084_2MASS.jpg/500px-Messier_084_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_084_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/0/06/Messier_084_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-85",
    "name": "Messier 85",
    "clue": "I am a lenticular galaxy in the direction of Coma Berenices.",
    "fact": "M85 is a lenticular galaxy seen in Coma Berenices. Lenticular galaxies have a disk but lack prominent spiral arms.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/f/ff/Messier_object_085.jpg",
    "category": "galaxy",
    "family": "galaxy",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/f/ff/Messier_object_085.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_object_085.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/f/ff/Messier_object_085.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-86",
    "name": "Messier 86",
    "clue": "I am a lenticular galaxy in the direction of Virgo.",
    "fact": "M86 is a lenticular galaxy seen in Virgo. Lenticular galaxies have a disk but lack prominent spiral arms.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/6/65/Messier_086_2MASS.jpg",
    "category": "galaxy",
    "family": "galaxy",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/6/65/Messier_086_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_086_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/6/65/Messier_086_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-87",
    "name": "Messier 87",
    "clue": "I am a elliptical galaxy in the direction of Virgo.",
    "fact": "M87 is a elliptical galaxy seen in Virgo. Elliptical galaxies have a rounded or stretched-out shape.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Messier_087_2MASS.jpg/500px-Messier_087_2MASS.jpg",
    "category": "galaxy",
    "family": "galaxy",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Messier_087_2MASS.jpg/500px-Messier_087_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_087_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/f/f9/Messier_087_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-88",
    "name": "Messier 88",
    "clue": "I am a spiral galaxy in the direction of Coma Berenices.",
    "fact": "M88 is a spiral galaxy seen in Coma Berenices. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Messier_088_2MASS.jpg/500px-Messier_088_2MASS.jpg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Messier_088_2MASS.jpg/500px-Messier_088_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_088_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/5/52/Messier_088_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-89",
    "name": "Messier 89",
    "clue": "I am a elliptical galaxy in the direction of Virgo.",
    "fact": "M89 is a elliptical galaxy seen in Virgo. Elliptical galaxies have a rounded or stretched-out shape.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/6/6e/Messier_089_2MASS.jpg",
    "category": "galaxy",
    "family": "galaxy",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/6/6e/Messier_089_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_089_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/6/6e/Messier_089_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-90",
    "name": "Messier 90",
    "clue": "I am a spiral galaxy in the direction of Virgo.",
    "fact": "M90 is a spiral galaxy seen in Virgo. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/a/ad/Messier_090_2MASS.jpg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/a/ad/Messier_090_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_090_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/a/ad/Messier_090_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-91",
    "name": "Messier 91",
    "clue": "I am a spiral galaxy in the direction of Coma Berenices.",
    "fact": "M91 is a spiral galaxy seen in Coma Berenices. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/2/2c/Messier_091_2MASS.jpg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/2/2c/Messier_091_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_091_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/2/2c/Messier_091_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-92",
    "name": "Messier 92",
    "clue": "I am a globular star cluster in the direction of Hercules.",
    "fact": "M92 is a globular star cluster seen in Hercules. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/c/cb/Messier_092_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/c/cb/Messier_092_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_092_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/c/cb/Messier_092_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-93",
    "name": "Messier 93",
    "clue": "I am an open star cluster in the direction of Puppis.",
    "fact": "M93 is an open star cluster seen in Puppis. It is a group of stars that formed together.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Messier_093_2MASS.jpg/500px-Messier_093_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Messier_093_2MASS.jpg/500px-Messier_093_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_093_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/d/d5/Messier_093_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-94",
    "name": "Messier 94",
    "clue": "I am a spiral galaxy in the direction of Canes Venatici.",
    "fact": "M94 is a spiral galaxy seen in Canes Venatici. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/6/60/Messier_094_2MASS.jpg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/6/60/Messier_094_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_094_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/6/60/Messier_094_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-95",
    "name": "Messier 95",
    "clue": "I am a spiral galaxy in the direction of Leo.",
    "fact": "M95 is a spiral galaxy seen in Leo. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/8/88/Messier_095_2MASS.jpg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/8/88/Messier_095_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_095_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/8/88/Messier_095_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-96",
    "name": "Messier 96",
    "clue": "I am a spiral galaxy in the direction of Leo.",
    "fact": "M96 is a spiral galaxy seen in Leo. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/7/77/Messier_096_2MASS.jpg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/7/77/Messier_096_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_096_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/7/77/Messier_096_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "owl-nebula-m97",
    "name": "Owl Nebula (M97)",
    "clue": "I am a planetary nebula in the direction of Ursa Major.",
    "fact": "M97 is a planetary nebula seen in Ursa Major. It formed from material released by a dying star, not from a planet.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/9/91/Messier_097_2MASS.jpg",
    "category": "nebula",
    "family": "nebula",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/9/91/Messier_097_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_097_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/9/91/Messier_097_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-98",
    "name": "Messier 98",
    "clue": "I am a spiral galaxy in the direction of Coma Berenices.",
    "fact": "M98 is a spiral galaxy seen in Coma Berenices. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/9/9a/Messier_098_2MASS.jpg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/9/9a/Messier_098_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_098_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/9/9a/Messier_098_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-99",
    "name": "Messier 99",
    "clue": "I am a spiral galaxy in the direction of Coma Berenices.",
    "fact": "M99 is a spiral galaxy seen in Coma Berenices. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/e/eb/Messier_099_2MASS.jpg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/e/eb/Messier_099_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_099_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/e/eb/Messier_099_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-100",
    "name": "Messier 100",
    "clue": "I am a spiral galaxy in the direction of Coma Berenices.",
    "fact": "M100 is a spiral galaxy seen in Coma Berenices. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/b/ba/Messier_100_2MASS.jpg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/b/ba/Messier_100_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_100_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/b/ba/Messier_100_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "pinwheel-galaxy-m101",
    "name": "Pinwheel Galaxy (M101)",
    "clue": "I am a spiral galaxy in the direction of Ursa Major.",
    "fact": "M101 is a spiral galaxy seen in Ursa Major. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Messier_101_2MASS.jpg/500px-Messier_101_2MASS.jpg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Messier_101_2MASS.jpg/500px-Messier_101_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_101_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/6/6e/Messier_101_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-103",
    "name": "Messier 103",
    "clue": "I am an open star cluster in the direction of Cassiopeia.",
    "fact": "M103 is an open star cluster seen in Cassiopeia. It is a group of stars that formed together.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Messier_103_2MASS.jpg/500px-Messier_103_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Messier_103_2MASS.jpg/500px-Messier_103_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_103_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/b/b3/Messier_103_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "sombrero-galaxy-m104",
    "name": "Sombrero Galaxy (M104)",
    "clue": "I am a spiral galaxy in the direction of Virgo.",
    "fact": "M104 is a spiral galaxy seen in Virgo. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Messier_104_2MASS.jpg/500px-Messier_104_2MASS.jpg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Messier_104_2MASS.jpg/500px-Messier_104_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_104_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/5/5b/Messier_104_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-105",
    "name": "Messier 105",
    "clue": "I am a elliptical galaxy in the direction of Leo.",
    "fact": "M105 is a elliptical galaxy seen in Leo. Elliptical galaxies have a rounded or stretched-out shape.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Messier_105_2MASS.jpg/500px-Messier_105_2MASS.jpg",
    "category": "galaxy",
    "family": "galaxy",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Messier_105_2MASS.jpg/500px-Messier_105_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_105_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/b/b2/Messier_105_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-106",
    "name": "Messier 106",
    "clue": "I am a spiral galaxy in the direction of Canes Venatici.",
    "fact": "M106 is a spiral galaxy seen in Canes Venatici. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/c/ca/Messier_106_2MASS.jpg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/c/ca/Messier_106_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_106_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/c/ca/Messier_106_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-107",
    "name": "Messier 107",
    "clue": "I am a globular star cluster in the direction of Ophiuchus.",
    "fact": "M107 is a globular star cluster seen in Ophiuchus. Gravity holds its many stars together in a roughly ball-shaped group.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Messier_107_2MASS.jpg/500px-Messier_107_2MASS.jpg",
    "category": "star cluster",
    "family": "cluster",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Messier_107_2MASS.jpg/500px-Messier_107_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_107_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/8/87/Messier_107_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-108",
    "name": "Messier 108",
    "clue": "I am a spiral galaxy in the direction of Ursa Major.",
    "fact": "M108 is a spiral galaxy seen in Ursa Major. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Messier_108_2MASS.jpg/500px-Messier_108_2MASS.jpg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Messier_108_2MASS.jpg/500px-Messier_108_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_108_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/c/c6/Messier_108_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-109",
    "name": "Messier 109",
    "clue": "I am a spiral galaxy in the direction of Ursa Major.",
    "fact": "M109 is a spiral galaxy seen in Ursa Major. Spiral galaxies have stars arranged in a disk with curving arms.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/6/65/Messier_109_2MASS.jpg",
    "category": "galaxy",
    "family": "spiral",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://upload.wikimedia.org/wikipedia/commons/6/65/Messier_109_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_109_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/6/65/Messier_109_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "messier-110",
    "name": "Messier 110",
    "clue": "I am a elliptical galaxy in the direction of Andromeda.",
    "fact": "M110 is a elliptical galaxy seen in Andromeda. Elliptical galaxies have a rounded or stretched-out shape.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Messier_110_2MASS.jpg/500px-Messier_110_2MASS.jpg",
    "category": "galaxy",
    "family": "galaxy",
    "source": "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Messier_110_2MASS.jpg/500px-Messier_110_2MASS.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Messier_110_2MASS.jpg",
      "backup": "https://upload.wikimedia.org/wikipedia/commons/a/a9/Messier_110_2MASS.jpg",
      "credit": "Atlas Image or mosaic courtesy of 2MASS/UMass/IPAC-Caltech/NASA/NSF",
      "license": "Public domain",
      "catalog": "2MASS",
      "licenseUrl": "https://irsa.ipac.caltech.edu/data/2MASS/docs/gallery/index.html"
    }
  },
  {
    "id": "andromeda",
    "name": "Andromeda",
    "clue": "I am a constellation traditionally represented by the princess.",
    "fact": "Andromeda is one of the 88 official constellations. Its traditional figure is the princess.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/andromeda.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/andromeda.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Photo_of_the_constellation_Andromeda_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(andromeda).jpg/500px-Photo_of_the_constellation_Andromeda_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(andromeda).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Andromeda_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(andromeda).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "antlia",
    "name": "Antlia",
    "clue": "I am a constellation traditionally represented by the air pump.",
    "fact": "Antlia is one of the 88 official constellations. Its traditional figure is the air pump.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/antlia.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/antlia.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Photo_of_the_constellation_Antlia_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(antlia).jpg/500px-Photo_of_the_constellation_Antlia_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(antlia).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Antlia_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(antlia).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "apus",
    "name": "Apus",
    "clue": "I am a constellation traditionally represented by the bird of paradise.",
    "fact": "Apus is one of the 88 official constellations. Its traditional figure is the bird of paradise.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/apus.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/apus.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Photo_of_the_constellation_Apus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(apus).jpg/500px-Photo_of_the_constellation_Apus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(apus).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Apus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(apus).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "aquarius",
    "name": "Aquarius",
    "clue": "I am a constellation traditionally represented by the water bearer.",
    "fact": "Aquarius is one of the 88 official constellations. Its traditional figure is the water bearer.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/aquarius.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/aquarius.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Photo_of_the_constellation_Aquarius_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(aquarius).jpg/500px-Photo_of_the_constellation_Aquarius_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(aquarius).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Aquarius_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(aquarius).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "aquila",
    "name": "Aquila",
    "clue": "I am a constellation traditionally represented by the eagle.",
    "fact": "Aquila is one of the 88 official constellations. Its traditional figure is the eagle.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/aquila.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/aquila.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Photo_of_the_constellation_Aquila_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(aquila).jpg/500px-Photo_of_the_constellation_Aquila_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(aquila).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Aquila_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(aquila).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "ara",
    "name": "Ara",
    "clue": "I am a constellation traditionally represented by the altar.",
    "fact": "Ara is one of the 88 official constellations. Its traditional figure is the altar.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/arah.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/arah.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Ara_(arah).jpg/500px-Ara_(arah).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Ara_(arah).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "aries",
    "name": "Aries",
    "clue": "I am a constellation traditionally represented by the ram.",
    "fact": "Aries is one of the 88 official constellations. Its traditional figure is the ram.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/aries.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/aries.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Photo_of_the_constellation_Aries_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(aries).jpg/500px-Photo_of_the_constellation_Aries_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(aries).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Aries_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(aries).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "auriga",
    "name": "Auriga",
    "clue": "I am a constellation traditionally represented by the charioteer.",
    "fact": "Auriga is one of the 88 official constellations. Its traditional figure is the charioteer.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/auriga.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/auriga.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Photo_of_the_constellation_Auriga_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(auriga).jpg/500px-Photo_of_the_constellation_Auriga_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(auriga).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Auriga_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(auriga).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "bo-tes",
    "name": "Boötes",
    "clue": "I am a constellation traditionally represented by the herdsman.",
    "fact": "Boötes is one of the 88 official constellations. Its traditional figure is the herdsman.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/bootes.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/bootes.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Photo_of_the_constellation_Bo%C3%B6tes_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(bootes).jpg/500px-Photo_of_the_constellation_Bo%C3%B6tes_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(bootes).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Bo%C3%B6tes_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(bootes).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "caelum",
    "name": "Caelum",
    "clue": "I am a constellation traditionally represented by the chisel.",
    "fact": "Caelum is one of the 88 official constellations. Its traditional figure is the chisel.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/caelum.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/caelum.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Photo_of_the_constellation_Caelum_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(caelum).jpg/500px-Photo_of_the_constellation_Caelum_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(caelum).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Caelum_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(caelum).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "camelopardalis",
    "name": "Camelopardalis",
    "clue": "I am a constellation traditionally represented by the giraffe.",
    "fact": "Camelopardalis is one of the 88 official constellations. Its traditional figure is the giraffe.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/camelopardalis.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/camelopardalis.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Photo_of_the_constellation_Camelopardalis_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(camelopardalis).jpg/500px-Photo_of_the_constellation_Camelopardalis_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(camelopardalis).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Camelopardalis_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(camelopardalis).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "cancer",
    "name": "Cancer",
    "clue": "I am a constellation traditionally represented by the crab.",
    "fact": "Cancer is one of the 88 official constellations. Its traditional figure is the crab.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/cancer.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/cancer.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Photo_of_the_constellation_Cancer_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(cancer).jpg/500px-Photo_of_the_constellation_Cancer_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(cancer).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Cancer_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(cancer).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "canes-venatici",
    "name": "Canes Venatici",
    "clue": "I am a constellation traditionally represented by the hunting dogs.",
    "fact": "Canes Venatici is one of the 88 official constellations. Its traditional figure is the hunting dogs.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/canes-venatici.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/canes-venatici.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Photo_of_the_constellation_Canes_Venatici_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(canes-venatici).jpg/500px-Photo_of_the_constellation_Canes_Venatici_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(canes-venatici).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Canes_Venatici_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(canes-venatici).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "canis-major",
    "name": "Canis Major",
    "clue": "I am a constellation traditionally represented by the greater dog.",
    "fact": "Canis Major is one of the 88 official constellations. Its traditional figure is the greater dog.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/canis-major.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/canis-major.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Photo_of_the_constellation_Canis_Major_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(canis-major).jpg/500px-Photo_of_the_constellation_Canis_Major_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(canis-major).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Canis_Major_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(canis-major).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "canis-minor",
    "name": "Canis Minor",
    "clue": "I am a constellation traditionally represented by the lesser dog.",
    "fact": "Canis Minor is one of the 88 official constellations. Its traditional figure is the lesser dog.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/canis-minor.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/canis-minor.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Photo_of_the_constellation_Canis_Minor_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(canis-minor).jpg/500px-Photo_of_the_constellation_Canis_Minor_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(canis-minor).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Canis_Minor_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(canis-minor).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "capricornus",
    "name": "Capricornus",
    "clue": "I am a constellation traditionally represented by the sea goat.",
    "fact": "Capricornus is one of the 88 official constellations. Its traditional figure is the sea goat.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/capricornus.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/capricornus.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Photo_of_the_constellation_Capricornus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(capricornus).jpg/500px-Photo_of_the_constellation_Capricornus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(capricornus).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Capricornus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(capricornus).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "carina",
    "name": "Carina",
    "clue": "I am a constellation traditionally represented by the keel.",
    "fact": "Carina is one of the 88 official constellations. Its traditional figure is the keel.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/carina.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/carina.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Photo_of_the_constellation_Carina_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(carina).jpg/500px-Photo_of_the_constellation_Carina_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(carina).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Carina_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(carina).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "cassiopeia",
    "name": "Cassiopeia",
    "clue": "I am a constellation traditionally represented by the queen.",
    "fact": "Cassiopeia is one of the 88 official constellations. Its traditional figure is the queen.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/cassiopeia.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/cassiopeia.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Photo_of_the_constellation_Cassiopeia_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(cassiopeia).jpg/500px-Photo_of_the_constellation_Cassiopeia_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(cassiopeia).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Cassiopeia_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(cassiopeia).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "centaurus",
    "name": "Centaurus",
    "clue": "I am a constellation traditionally represented by the centaur.",
    "fact": "Centaurus is one of the 88 official constellations. Its traditional figure is the centaur.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/centaurus.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/centaurus.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Photo_of_the_constellation_Centaurus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(centaurus).jpg/500px-Photo_of_the_constellation_Centaurus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(centaurus).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Centaurus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(centaurus).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "cepheus",
    "name": "Cepheus",
    "clue": "I am a constellation traditionally represented by the king.",
    "fact": "Cepheus is one of the 88 official constellations. Its traditional figure is the king.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/cepheus.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/cepheus.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Photo_of_the_constellation_Cepheus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(cepheus).jpg/500px-Photo_of_the_constellation_Cepheus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(cepheus).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Cepheus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(cepheus).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "cetus",
    "name": "Cetus",
    "clue": "I am a constellation traditionally represented by the sea monster.",
    "fact": "Cetus is one of the 88 official constellations. Its traditional figure is the sea monster.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/cetus.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/cetus.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Photo_of_the_constellation_Cetus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(cetus).jpg/500px-Photo_of_the_constellation_Cetus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(cetus).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Cetus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(cetus).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "chamaeleon",
    "name": "Chamaeleon",
    "clue": "I am a constellation traditionally represented by the chameleon.",
    "fact": "Chamaeleon is one of the 88 official constellations. Its traditional figure is the chameleon.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/chamaeleon.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/chamaeleon.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Photo_of_the_constellation_Chamaeleon_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(chamaeleon).jpg/500px-Photo_of_the_constellation_Chamaeleon_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(chamaeleon).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Chamaeleon_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(chamaeleon).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "circinus",
    "name": "Circinus",
    "clue": "I am a constellation traditionally represented by the compasses.",
    "fact": "Circinus is one of the 88 official constellations. Its traditional figure is the compasses.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/circinus.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/circinus.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Photo_of_the_constellation_Circinus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(circinus).jpg/500px-Photo_of_the_constellation_Circinus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(circinus).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Circinus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(circinus).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "columba",
    "name": "Columba",
    "clue": "I am a constellation traditionally represented by the dove.",
    "fact": "Columba is one of the 88 official constellations. Its traditional figure is the dove.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/columba.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/columba.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Photo_of_the_constellation_Columba_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(columba).jpg/500px-Photo_of_the_constellation_Columba_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(columba).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Columba_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(columba).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "coma-berenices",
    "name": "Coma Berenices",
    "clue": "I am a constellation traditionally represented by the berenice’s hair.",
    "fact": "Coma Berenices is one of the 88 official constellations. Its traditional figure is the berenice’s hair.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/coma-berenices.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/coma-berenices.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Photo_of_the_constellation_Coma_Berenices_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(coma-berenices).jpg/500px-Photo_of_the_constellation_Coma_Berenices_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(coma-berenices).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Coma_Berenices_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(coma-berenices).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "corona-australis",
    "name": "Corona Australis",
    "clue": "I am a constellation traditionally represented by the southern crown.",
    "fact": "Corona Australis is one of the 88 official constellations. Its traditional figure is the southern crown.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/coronaAustralis.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/coronaAustralis.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Photo_of_the_constellation_Corona_Australis_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(coronaAustralis).jpg/500px-Photo_of_the_constellation_Corona_Australis_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(coronaAustralis).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Corona_Australis_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(coronaAustralis).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "corvus",
    "name": "Corvus",
    "clue": "I am a constellation traditionally represented by the crow.",
    "fact": "Corvus is one of the 88 official constellations. Its traditional figure is the crow.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/corvus.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/corvus.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Photo_of_the_constellation_Corvus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(corvus).jpg/500px-Photo_of_the_constellation_Corvus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(corvus).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Corvus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(corvus).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "crater",
    "name": "Crater",
    "clue": "I am a constellation traditionally represented by the cup.",
    "fact": "Crater is one of the 88 official constellations. Its traditional figure is the cup.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/crater.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/crater.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Photo_of_the_constellation_Crater_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(crater).jpg/500px-Photo_of_the_constellation_Crater_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(crater).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Crater_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(crater).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "crux",
    "name": "Crux",
    "clue": "I am a constellation traditionally represented by the southern cross.",
    "fact": "Crux is one of the 88 official constellations. Its traditional figure is the southern cross.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/crux.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/crux.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Photo_of_the_constellation_Crux_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(crux).jpg/500px-Photo_of_the_constellation_Crux_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(crux).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Crux_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(crux).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "cygnus",
    "name": "Cygnus",
    "clue": "I am a constellation traditionally represented by the swan.",
    "fact": "Cygnus is one of the 88 official constellations. Its traditional figure is the swan.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/cygnus.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/cygnus.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Photo_of_the_constellation_Cygnus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(cygnus).jpg/500px-Photo_of_the_constellation_Cygnus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(cygnus).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Cygnus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(cygnus).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "delphinus",
    "name": "Delphinus",
    "clue": "I am a constellation traditionally represented by the dolphin.",
    "fact": "Delphinus is one of the 88 official constellations. Its traditional figure is the dolphin.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/delphinus.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/delphinus.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Photo_of_the_constellation_Delphinus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(delphinus).jpg/500px-Photo_of_the_constellation_Delphinus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(delphinus).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Delphinus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(delphinus).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "dorado",
    "name": "Dorado",
    "clue": "I am a constellation traditionally represented by the dolphinfish.",
    "fact": "Dorado is one of the 88 official constellations. Its traditional figure is the dolphinfish.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/dorado.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/dorado.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Photo_of_the_constellation_Dorado_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(dorado).jpg/500px-Photo_of_the_constellation_Dorado_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(dorado).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Dorado_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(dorado).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "draco",
    "name": "Draco",
    "clue": "I am a constellation traditionally represented by the dragon.",
    "fact": "Draco is one of the 88 official constellations. Its traditional figure is the dragon.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/draco.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/draco.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Photo_of_the_constellation_Draco_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(draco).jpg/500px-Photo_of_the_constellation_Draco_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(draco).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Draco_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(draco).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "equuleus",
    "name": "Equuleus",
    "clue": "I am a constellation traditionally represented by the little horse.",
    "fact": "Equuleus is one of the 88 official constellations. Its traditional figure is the little horse.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/equuleus.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/equuleus.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Photo_of_the_constellation_Equuleus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(equuleus).jpg/500px-Photo_of_the_constellation_Equuleus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(equuleus).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Equuleus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(equuleus).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "eridanus",
    "name": "Eridanus",
    "clue": "I am a constellation traditionally represented by the river.",
    "fact": "Eridanus is one of the 88 official constellations. Its traditional figure is the river.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/eridanus.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/eridanus.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Photo_of_the_constellation_Eridanus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(eridanus).jpg/500px-Photo_of_the_constellation_Eridanus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(eridanus).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Eridanus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(eridanus).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "fornax",
    "name": "Fornax",
    "clue": "I am a constellation traditionally represented by the furnace.",
    "fact": "Fornax is one of the 88 official constellations. Its traditional figure is the furnace.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/fornax.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/fornax.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Photo_of_the_constellation_Fornax_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(fornax).jpg/500px-Photo_of_the_constellation_Fornax_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(fornax).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Fornax_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(fornax).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "gemini",
    "name": "Gemini",
    "clue": "I am a constellation traditionally represented by the twins.",
    "fact": "Gemini is one of the 88 official constellations. Its traditional figure is the twins.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/gemini.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/gemini.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Photo_of_the_constellation_Gemini_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(gemini).jpg/500px-Photo_of_the_constellation_Gemini_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(gemini).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Gemini_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(gemini).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "grus",
    "name": "Grus",
    "clue": "I am a constellation traditionally represented by the crane.",
    "fact": "Grus is one of the 88 official constellations. Its traditional figure is the crane.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/grus.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/grus.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Photo_of_the_constellation_Grus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(grus).jpg/500px-Photo_of_the_constellation_Grus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(grus).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Grus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(grus).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "hercules",
    "name": "Hercules",
    "clue": "I am a constellation traditionally represented by the hero hercules.",
    "fact": "Hercules is one of the 88 official constellations. Its traditional figure is the hero hercules.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/hercules.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/hercules.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Photo_of_the_constellation_Hercules_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(hercules).jpg/500px-Photo_of_the_constellation_Hercules_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(hercules).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Hercules_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(hercules).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "horologium",
    "name": "Horologium",
    "clue": "I am a constellation traditionally represented by the clock.",
    "fact": "Horologium is one of the 88 official constellations. Its traditional figure is the clock.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/horologium.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/horologium.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Photo_of_the_constellation_Horologium_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(horologium).jpg/500px-Photo_of_the_constellation_Horologium_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(horologium).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Horologium_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(horologium).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "hydra",
    "name": "Hydra",
    "clue": "I am a constellation traditionally represented by the water snake.",
    "fact": "Hydra is one of the 88 official constellations. Its traditional figure is the water snake.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/hydra.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/hydra.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Photo_of_the_constellation_Hydra_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(hydra).jpg/500px-Photo_of_the_constellation_Hydra_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(hydra).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Hydra_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(hydra).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "hydrus",
    "name": "Hydrus",
    "clue": "I am a constellation traditionally represented by the small water snake.",
    "fact": "Hydrus is one of the 88 official constellations. Its traditional figure is the small water snake.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/hydrus.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/hydrus.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Photo_of_the_constellation_Hydrus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(hydrus).jpg/500px-Photo_of_the_constellation_Hydrus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(hydrus).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Hydrus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(hydrus).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "indus",
    "name": "Indus",
    "clue": "I am a constellation traditionally represented by the indian.",
    "fact": "Indus is one of the 88 official constellations. Its traditional figure is the indian.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/indus.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/indus.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Photo_of_the_constellation_Indus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(indus).jpg/500px-Photo_of_the_constellation_Indus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(indus).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Indus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(indus).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "lacerta",
    "name": "Lacerta",
    "clue": "I am a constellation traditionally represented by the lizard.",
    "fact": "Lacerta is one of the 88 official constellations. Its traditional figure is the lizard.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/lacerta.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/lacerta.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Photo_of_the_constellation_Lacerta_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(lacerta).jpg/500px-Photo_of_the_constellation_Lacerta_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(lacerta).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Lacerta_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(lacerta).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "leo",
    "name": "Leo",
    "clue": "I am a constellation traditionally represented by the lion.",
    "fact": "Leo is one of the 88 official constellations. Its traditional figure is the lion.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/leoh.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/leoh.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Leo_(leoh).jpg/500px-Leo_(leoh).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Leo_(leoh).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "leo-minor",
    "name": "Leo Minor",
    "clue": "I am a constellation traditionally represented by the little lion.",
    "fact": "Leo Minor is one of the 88 official constellations. Its traditional figure is the little lion.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/leo-minor.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/leo-minor.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Photo_of_the_constellation_Leo_Minor_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(leo-minor).jpg/500px-Photo_of_the_constellation_Leo_Minor_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(leo-minor).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Leo_Minor_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(leo-minor).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "lepus",
    "name": "Lepus",
    "clue": "I am a constellation traditionally represented by the hare.",
    "fact": "Lepus is one of the 88 official constellations. Its traditional figure is the hare.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/lepus.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/lepus.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Photo_of_the_constellation_Lepus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(lepus).jpg/500px-Photo_of_the_constellation_Lepus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(lepus).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Lepus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(lepus).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "libra",
    "name": "Libra",
    "clue": "I am a constellation traditionally represented by the scales.",
    "fact": "Libra is one of the 88 official constellations. Its traditional figure is the scales.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/libra.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/libra.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Photo_of_the_constellation_Libra_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(libra).jpg/500px-Photo_of_the_constellation_Libra_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(libra).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Libra_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(libra).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "lupus",
    "name": "Lupus",
    "clue": "I am a constellation traditionally represented by the wolf.",
    "fact": "Lupus is one of the 88 official constellations. Its traditional figure is the wolf.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/lupus.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/lupus.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Photo_of_the_constellation_Lupus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(lupus).jpg/500px-Photo_of_the_constellation_Lupus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(lupus).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Lupus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(lupus).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "lynx",
    "name": "Lynx",
    "clue": "I am a constellation traditionally represented by the lynx.",
    "fact": "Lynx is one of the 88 official constellations. Its traditional figure is the lynx.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/lynx.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/lynx.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Photo_of_the_constellation_Lynx_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(lynx).jpg/500px-Photo_of_the_constellation_Lynx_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(lynx).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Lynx_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(lynx).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "lyra",
    "name": "Lyra",
    "clue": "I am a constellation traditionally represented by the lyre.",
    "fact": "Lyra is one of the 88 official constellations. Its traditional figure is the lyre.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/lyra.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/lyra.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Photo_of_the_constellation_Lyra_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(lyra).jpg/500px-Photo_of_the_constellation_Lyra_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(lyra).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Lyra_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(lyra).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "mensa",
    "name": "Mensa",
    "clue": "I am a constellation traditionally represented by the table mountain.",
    "fact": "Mensa is one of the 88 official constellations. Its traditional figure is the table mountain.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/mensa.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/mensa.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Photo_of_the_constellation_Mensa_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(mensa).jpg/500px-Photo_of_the_constellation_Mensa_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(mensa).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Mensa_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(mensa).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "microscopium",
    "name": "Microscopium",
    "clue": "I am a constellation traditionally represented by the microscope.",
    "fact": "Microscopium is one of the 88 official constellations. Its traditional figure is the microscope.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/microscopium.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/microscopium.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Photo_of_the_constellation_Microscopium_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(microscopium).jpg/500px-Photo_of_the_constellation_Microscopium_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(microscopium).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Microscopium_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(microscopium).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "monoceros",
    "name": "Monoceros",
    "clue": "I am a constellation traditionally represented by the unicorn.",
    "fact": "Monoceros is one of the 88 official constellations. Its traditional figure is the unicorn.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/monoceros.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/monoceros.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Photo_of_the_constellation_Monoceros_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(monoceros).jpg/500px-Photo_of_the_constellation_Monoceros_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(monoceros).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Monoceros_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(monoceros).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "musca",
    "name": "Musca",
    "clue": "I am a constellation traditionally represented by the fly.",
    "fact": "Musca is one of the 88 official constellations. Its traditional figure is the fly.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/musca.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/musca.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Photo_of_the_constellation_Musca_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(musca).jpg/500px-Photo_of_the_constellation_Musca_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(musca).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Musca_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(musca).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "norma",
    "name": "Norma",
    "clue": "I am a constellation traditionally represented by the carpenter’s square.",
    "fact": "Norma is one of the 88 official constellations. Its traditional figure is the carpenter’s square.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/norma.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/norma.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Photo_of_the_constellation_Norma_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(norma).jpg/500px-Photo_of_the_constellation_Norma_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(norma).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Norma_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(norma).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "octans",
    "name": "Octans",
    "clue": "I am a constellation traditionally represented by the octant.",
    "fact": "Octans is one of the 88 official constellations. Its traditional figure is the octant.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/octans.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/octans.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Photo_of_the_constellation_Octans_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(octans).jpg/500px-Photo_of_the_constellation_Octans_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(octans).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Octans_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(octans).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "ophiuchus",
    "name": "Ophiuchus",
    "clue": "I am a constellation traditionally represented by the serpent bearer.",
    "fact": "Ophiuchus is one of the 88 official constellations. Its traditional figure is the serpent bearer.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/ophiuchus.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/ophiuchus.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Photo_of_the_constellation_Ophiuchus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(ophiuchus).jpg/500px-Photo_of_the_constellation_Ophiuchus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(ophiuchus).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Ophiuchus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(ophiuchus).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "orion",
    "name": "Orion",
    "clue": "I am a constellation traditionally represented by the hunter.",
    "fact": "Orion is one of the 88 official constellations. Its traditional figure is the hunter.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/orion.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/orion.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Photo_of_the_constellation_Orion_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(orion).jpg/500px-Photo_of_the_constellation_Orion_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(orion).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Orion_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(orion).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "pavo",
    "name": "Pavo",
    "clue": "I am a constellation traditionally represented by the peacock.",
    "fact": "Pavo is one of the 88 official constellations. Its traditional figure is the peacock.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/pavo.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/pavo.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Photo_of_the_constellation_Pavo_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(pavo).jpg/500px-Photo_of_the_constellation_Pavo_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(pavo).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Pavo_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(pavo).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "pegasus",
    "name": "Pegasus",
    "clue": "I am a constellation traditionally represented by the winged horse.",
    "fact": "Pegasus is one of the 88 official constellations. Its traditional figure is the winged horse.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/pegasus.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/pegasus.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Photo_of_the_constellation_Pegasus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(pegasus).jpg/500px-Photo_of_the_constellation_Pegasus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(pegasus).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Pegasus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(pegasus).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "perseus",
    "name": "Perseus",
    "clue": "I am a constellation traditionally represented by the hero perseus.",
    "fact": "Perseus is one of the 88 official constellations. Its traditional figure is the hero perseus.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/perseus.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/perseus.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Photo_of_the_constellation_Perseus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(perseus).jpg/500px-Photo_of_the_constellation_Perseus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(perseus).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Perseus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(perseus).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "phoenix",
    "name": "Phoenix",
    "clue": "I am a constellation traditionally represented by the phoenix.",
    "fact": "Phoenix is one of the 88 official constellations. Its traditional figure is the phoenix.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/phoenix.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/phoenix.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Photo_of_the_constellation_Phoenix_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(phoenix).jpg/500px-Photo_of_the_constellation_Phoenix_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(phoenix).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Phoenix_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(phoenix).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "pictor",
    "name": "Pictor",
    "clue": "I am a constellation traditionally represented by the painter’s easel.",
    "fact": "Pictor is one of the 88 official constellations. Its traditional figure is the painter’s easel.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/pictor.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/pictor.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Photo_of_the_constellation_Pictor_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(pictor).jpg/500px-Photo_of_the_constellation_Pictor_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(pictor).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Pictor_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(pictor).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "pisces",
    "name": "Pisces",
    "clue": "I am a constellation traditionally represented by the fishes.",
    "fact": "Pisces is one of the 88 official constellations. Its traditional figure is the fishes.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/pisces.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/pisces.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Photo_of_the_constellation_Pisces_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(pisces).jpg/500px-Photo_of_the_constellation_Pisces_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(pisces).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Pisces_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(pisces).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "piscis-austrinus",
    "name": "Piscis Austrinus",
    "clue": "I am a constellation traditionally represented by the southern fish.",
    "fact": "Piscis Austrinus is one of the 88 official constellations. Its traditional figure is the southern fish.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/piscis-austrinus.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/piscis-austrinus.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Photo_of_the_constellation_Piscis_Austrinus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(piscis-austrinus).jpg/500px-Photo_of_the_constellation_Piscis_Austrinus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(piscis-austrinus).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Piscis_Austrinus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(piscis-austrinus).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "puppis",
    "name": "Puppis",
    "clue": "I am a constellation traditionally represented by the stern.",
    "fact": "Puppis is one of the 88 official constellations. Its traditional figure is the stern.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/puppis.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/puppis.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Photo_of_the_constellation_Puppis_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(puppis).jpg/500px-Photo_of_the_constellation_Puppis_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(puppis).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Puppis_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(puppis).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "pyxis",
    "name": "Pyxis",
    "clue": "I am a constellation traditionally represented by the mariner’s compass.",
    "fact": "Pyxis is one of the 88 official constellations. Its traditional figure is the mariner’s compass.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/pyxis.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/pyxis.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Photo_of_the_constellation_Pyxis_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(pyxis).jpg/500px-Photo_of_the_constellation_Pyxis_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(pyxis).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Pyxis_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(pyxis).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "reticulum",
    "name": "Reticulum",
    "clue": "I am a constellation traditionally represented by the reticle.",
    "fact": "Reticulum is one of the 88 official constellations. Its traditional figure is the reticle.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/reticulum.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/reticulum.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Photo_of_the_constellation_Reticulum_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(reticulum).jpg/500px-Photo_of_the_constellation_Reticulum_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(reticulum).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Reticulum_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(reticulum).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "sagitta",
    "name": "Sagitta",
    "clue": "I am a constellation traditionally represented by the arrow.",
    "fact": "Sagitta is one of the 88 official constellations. Its traditional figure is the arrow.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/sagitta.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/sagitta.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Photo_of_the_constellation_Sagitta_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(sagitta).jpg/500px-Photo_of_the_constellation_Sagitta_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(sagitta).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Sagitta_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(sagitta).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "sagittarius",
    "name": "Sagittarius",
    "clue": "I am a constellation traditionally represented by the archer.",
    "fact": "Sagittarius is one of the 88 official constellations. Its traditional figure is the archer.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/sagittarius.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/sagittarius.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Photo_of_the_constellation_Sagittarius_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(sagittarius).jpg/500px-Photo_of_the_constellation_Sagittarius_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(sagittarius).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Sagittarius_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(sagittarius).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "scorpius",
    "name": "Scorpius",
    "clue": "I am a constellation traditionally represented by the scorpion.",
    "fact": "Scorpius is one of the 88 official constellations. Its traditional figure is the scorpion.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/scorpius.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/scorpius.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Photo_of_the_constellation_Scorpius_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(scorpius).jpg/500px-Photo_of_the_constellation_Scorpius_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(scorpius).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Scorpius_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(scorpius).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "sculptor",
    "name": "Sculptor",
    "clue": "I am a constellation traditionally represented by the sculptor.",
    "fact": "Sculptor is one of the 88 official constellations. Its traditional figure is the sculptor.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/sculptor.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/sculptor.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Photo_of_the_constellation_Sculptor_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(sculptor).jpg/500px-Photo_of_the_constellation_Sculptor_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(sculptor).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Sculptor_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(sculptor).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "scutum",
    "name": "Scutum",
    "clue": "I am a constellation traditionally represented by the shield.",
    "fact": "Scutum is one of the 88 official constellations. Its traditional figure is the shield.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/scutum.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/scutum.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Photo_of_the_constellation_Scutum_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(scutum).jpg/500px-Photo_of_the_constellation_Scutum_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(scutum).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Scutum_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(scutum).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "serpens",
    "name": "Serpens (Caput)",
    "clue": "I am a constellation traditionally represented by the serpent.",
    "fact": "Serpens is divided into two separate regions of the sky. This photograph shows its head, Serpens Caput.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/serpens-caput.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/serpens-caput.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Photo_of_the_constellation_Serpens_Caput_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(serpens-caput).jpg/500px-Photo_of_the_constellation_Serpens_Caput_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(serpens-caput).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Serpens_Caput_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(serpens-caput).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "sextans",
    "name": "Sextans",
    "clue": "I am a constellation traditionally represented by the sextant.",
    "fact": "Sextans is one of the 88 official constellations. Its traditional figure is the sextant.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/sextans.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/sextans.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Photo_of_the_constellation_Sextans_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(sextans).jpg/500px-Photo_of_the_constellation_Sextans_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(sextans).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Sextans_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(sextans).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "taurus",
    "name": "Taurus",
    "clue": "I am a constellation traditionally represented by the bull.",
    "fact": "Taurus is one of the 88 official constellations. Its traditional figure is the bull.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/taurus.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/taurus.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Photo_of_the_constellation_Taurus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(taurus).jpg/500px-Photo_of_the_constellation_Taurus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(taurus).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Taurus_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(taurus).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "telescopium",
    "name": "Telescopium",
    "clue": "I am a constellation traditionally represented by the telescope.",
    "fact": "Telescopium is one of the 88 official constellations. Its traditional figure is the telescope.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/telescopium.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/telescopium.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Photo_of_the_constellation_Telescopium_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(telescopium).jpg/500px-Photo_of_the_constellation_Telescopium_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(telescopium).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Telescopium_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(telescopium).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "triangulum",
    "name": "Triangulum",
    "clue": "I am a constellation traditionally represented by the triangle.",
    "fact": "Triangulum is one of the 88 official constellations. Its traditional figure is the triangle.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/triangulum.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/triangulum.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Photo_of_the_constellation_Triangulum_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(triangulum).jpg/500px-Photo_of_the_constellation_Triangulum_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(triangulum).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Triangulum_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(triangulum).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "triangulum-australe",
    "name": "Triangulum Australe",
    "clue": "I am a constellation traditionally represented by the southern triangle.",
    "fact": "Triangulum Australe is one of the 88 official constellations. Its traditional figure is the southern triangle.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/triangulum-australe.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/triangulum-australe.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Photo_of_the_constellation_Triangulum_Australe_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(triangulum-australe).jpg/500px-Photo_of_the_constellation_Triangulum_Australe_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(triangulum-australe).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Triangulum_Australe_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(triangulum-australe).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "tucana",
    "name": "Tucana",
    "clue": "I am a constellation traditionally represented by the toucan.",
    "fact": "Tucana is one of the 88 official constellations. Its traditional figure is the toucan.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/tucana.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/tucana.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Photo_of_the_constellation_Tucana_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(tucana).jpg/500px-Photo_of_the_constellation_Tucana_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(tucana).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Tucana_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(tucana).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "ursa-major",
    "name": "Ursa Major",
    "clue": "I am a constellation traditionally represented by the great bear.",
    "fact": "Ursa Major is one of the 88 official constellations. Its traditional figure is the great bear.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/ursa-major.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/ursa-major.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Photo_of_the_constellation_Ursa_Major_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(ursa-major).jpg/500px-Photo_of_the_constellation_Ursa_Major_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(ursa-major).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Ursa_Major_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(ursa-major).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "ursa-minor",
    "name": "Ursa Minor",
    "clue": "I am a constellation traditionally represented by the little bear.",
    "fact": "Ursa Minor is one of the 88 official constellations. Its traditional figure is the little bear.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/ursa-minor.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/ursa-minor.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Photo_of_the_constellation_Ursa_Minor_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(ursa-minor).jpg/500px-Photo_of_the_constellation_Ursa_Minor_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(ursa-minor).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Ursa_Minor_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(ursa-minor).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "vela",
    "name": "Vela",
    "clue": "I am a constellation traditionally represented by the sails.",
    "fact": "Vela is one of the 88 official constellations. Its traditional figure is the sails.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/vela.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/vela.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Photo_of_the_constellation_Vela_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(vela).jpg/500px-Photo_of_the_constellation_Vela_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(vela).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Vela_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(vela).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "virgo",
    "name": "Virgo",
    "clue": "I am a constellation traditionally represented by the maiden.",
    "fact": "Virgo is one of the 88 official constellations. Its traditional figure is the maiden.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/virgo.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/virgo.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Photo_of_the_constellation_Virgo_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(virgo).jpg/500px-Photo_of_the_constellation_Virgo_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(virgo).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Virgo_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(virgo).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "volans",
    "name": "Volans",
    "clue": "I am a constellation traditionally represented by the flying fish.",
    "fact": "Volans is one of the 88 official constellations. Its traditional figure is the flying fish.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/volans.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/volans.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Photo_of_the_constellation_Volans_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(volans).jpg/500px-Photo_of_the_constellation_Volans_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(volans).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Volans_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(volans).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  },
  {
    "id": "vulpecula",
    "name": "Vulpecula",
    "clue": "I am a constellation traditionally represented by the little fox.",
    "fact": "Vulpecula is one of the 88 official constellations. Its traditional figure is the little fox.",
    "image": "https://storage.noirlab.edu/media/archives/images/screen/vulpecula.jpg",
    "category": "constellation",
    "family": "constellation",
    "source": "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx",
    "photo": {
      "url": "https://storage.noirlab.edu/media/archives/images/screen/vulpecula.jpg",
      "backup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Photo_of_the_constellation_Vulpecula_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(vulpecula).jpg/500px-Photo_of_the_constellation_Vulpecula_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(vulpecula).jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Photo_of_the_constellation_Vulpecula_produced_by_NOIRLab_in_collaboration_with_Eckhard_Slawik%2C_a_German_astrophotographer_(vulpecula).jpg",
      "credit": "E. Slawik/NOIRLab/NSF/AURA/M. Zamani",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "catalog": "NOIRLab"
    }
  }
];
if(typeof module!=='undefined')module.exports=SPACE_OBJECTS;
