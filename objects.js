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
  }
];
if(typeof module!=='undefined')module.exports=SPACE_OBJECTS;
