/* ============================================================
   ROCK 'N' REEL — artist database
   333 entries across 7 eras and 20 countries.
   Consumed by artists.html (atlas grid), artist.html (dynamic profile
   template via ?slug=), and charts.html (organized lists by type).
   Fields: slug, name, era (matches --era-XXs), genre (display string),
   country, active (years string), type ("band" or "solo"), bio
   (2-4 sentences), albums (array — discography, several titles per
   artist where known), achievements (array of short notable-accomplishment
   strings — awards, certifications, chart records, cultural milestones),
   tags (optional array of genres.html node ids for cross-links), moment
   (optional filename in moments/, no extension), external (optional full
   relative path — used only for The Beatles, which links to the
   standalone Beatles project instead of a new page).
   ============================================================ */

window.ERA_COLORS = {
  "50s": "#f2c14e",
  "60s": "#ff3b30",
  "70s": "#a855f7",
  "80s": "#22d3ee",
  "90s": "#84cc16",
  "00s": "#f97316",
  "10s": "#ec4899"
};

window.ERA_LABELS = {
  "50s": "1950s",
  "60s": "1960s",
  "70s": "1970s",
  "80s": "1980s",
  "90s": "1990s",
  "00s": "2000s",
  "10s": "2010s–Now"
};

window.ARTISTS = [
  {
    "slug": "elvis-presley",
    "name": "Elvis Presley",
    "era": "50s",
    "genre": "Rock & Roll",
    "country": "United States",
    "active": "1954–1977",
    "type": "solo",
    "bio": "Presley helped bring rock and roll to a mass audience, drawing on Black rhythm & blues, gospel, and country. His Sun recordings were a major breakthrough within a much longer musical story, not the beginning of rock itself.",
    "albums": [
      "Elvis Presley (1956)",
      "Elvis Is Back! (1960)",
      "Elvis (1956)",
      "G.I. Blues (1960)"
    ],
    "achievements": [
      "Best-selling solo music artist of all time",
      "Rock and Roll Hall of Fame inaugural inductee, 1986",
      "3 competitive Grammy Awards, all for gospel recordings"
    ],
    "tags": [
      "rock-n-roll"
    ],
    "moment": "elvis-presley"
  },
  {
    "slug": "chuck-berry",
    "name": "Chuck Berry",
    "era": "50s",
    "genre": "Rock & Roll",
    "country": "United States",
    "active": "1953–2017",
    "type": "solo",
    "bio": "Turned the guitar riff into the main character of pop music. “Maybellene” and “Johnny B. Goode” wrote the vocabulary every rock guitarist since has borrowed from. His onstage \"duck walk\" became as influential visually as his riffs were musically.",
    "albums": [
      "After School Session (1957)",
      "Chuck Berry Is on Top (1959)",
      "St. Louis to Liverpool (1964)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inaugural inductee, 1986",
      "\"Johnny B. Goode\" included on the Voyager Golden Record",
      "Grammy Lifetime Achievement Award, 1984"
    ],
    "tags": [
      "rock-n-roll"
    ]
  },
  {
    "slug": "little-richard",
    "name": "Little Richard",
    "era": "50s",
    "genre": "Rock & Roll",
    "country": "United States",
    "active": "1955–2020",
    "type": "solo",
    "bio": "“Tutti Frutti” screamed rock and roll past the point of no return. Flamboyant, ferociously fast piano playing, and a vocal style nobody had heard at that volume before. His piano attack and falsetto whoop directly shaped James Brown, Otis Redding and The Beatles alike.",
    "albums": [
      "Here's Little Richard (1957)",
      "The Fabulous Little Richard (1959)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inaugural inductee, 1986",
      "Grammy Lifetime Achievement Award, 1993",
      "Ranked among Rolling Stone's Greatest Artists of All Time"
    ],
    "tags": [
      "rock-n-roll"
    ]
  },
  {
    "slug": "buddy-holly",
    "name": "Buddy Holly",
    "era": "50s",
    "genre": "Rock & Roll",
    "country": "United States",
    "active": "1956–1959",
    "type": "solo",
    "bio": "Wrote, sang and produced his own material at a time almost nobody in rock did, and pioneered the two-guitars-bass-drums lineup every rock band since has used. Died at 22 in the 1959 plane crash later dubbed \"The Day the Music Died,\" cutting short a career that had already reshaped the format of a rock band.",
    "albums": [
      "The 'Chirping' Crickets (1957)",
      "Buddy Holly (1958)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inaugural inductee, 1986",
      "Grammy Lifetime Achievement Award, 1997",
      "His horn-rimmed glasses and lineup became rock's standard visual template"
    ],
    "tags": [
      "rock-n-roll"
    ]
  },
  {
    "slug": "jerry-lee-lewis",
    "name": "Jerry Lee Lewis",
    "era": "50s",
    "genre": "Rockabilly",
    "country": "United States",
    "active": "1956–2022",
    "type": "solo",
    "bio": "Played piano like he was trying to destroy it. “Great Balls of Fire” and a stage show built on pure recklessness made him rockabilly's wildest card. A 1958 UK tour collapsed after news broke of his marriage to his 13-year-old cousin, nearly ending his career overnight.",
    "albums": [
      "Jerry Lee Lewis (1958)",
      "Live at the Star Club, Hamburg (1964)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inaugural inductee, 1986",
      "Country Music Hall of Fame inductee, 2022",
      "Grammy Lifetime Achievement Award, 2005"
    ],
    "tags": [
      "rock-n-roll"
    ]
  },
  {
    "slug": "bo-diddley",
    "name": "Bo Diddley",
    "era": "50s",
    "genre": "Rock & Roll",
    "country": "United States",
    "active": "1955–2008",
    "type": "solo",
    "bio": "Invented a rhythm so distinctive it just got named after him — the “Bo Diddley beat” shows up under everything from Buddy Holly to The Clash. His homemade rectangular \"cigar box\" guitar became as much a signature as the beat itself.",
    "albums": [
      "Bo Diddley (1958)",
      "Have Guitar Will Travel (1960)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 1987",
      "Grammy Lifetime Achievement Award, 1996",
      "The \"Bo Diddley beat\" is one of rock's most sampled and covered rhythms"
    ],
    "tags": [
      "rock-n-roll"
    ]
  },
  {
    "slug": "fats-domino",
    "name": "Fats Domino",
    "era": "50s",
    "genre": "Rock & Roll",
    "country": "United States",
    "active": "1949–2017",
    "type": "solo",
    "bio": "A New Orleans piano triplet feel that sold tens of millions of records and proved rock and roll could be gentle and still be dangerous to the status quo. Lost his New Orleans home in Hurricane Katrina in 2005 and was briefly feared dead before being found safe.",
    "albums": [
      "This Is Fats Domino! (1956)",
      "Fats Domino Swings (1959)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inaugural inductee, 1986",
      "Grammy Lifetime Achievement Award, 1987",
      "Sold an estimated 65 million records"
    ],
    "tags": [
      "rock-n-roll"
    ]
  },
  {
    "slug": "the-everly-brothers",
    "name": "The Everly Brothers",
    "era": "50s",
    "genre": "Rockabilly",
    "country": "United States",
    "active": "1957–1973",
    "type": "band",
    "bio": "Close sibling harmonies over a rockabilly backbeat — the direct template The Beatles, Simon & Garfunkel and half of 1960s pop openly copied. Don and Phil Everly's onstage feuds became as legendary as their harmonies, culminating in a public 1973 breakup mid-show.",
    "albums": [
      "The Everly Brothers (1958)",
      "A Date with the Everly Brothers (1960)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inaugural inductee, 1986",
      "Country Music Hall of Fame inductee, 2001",
      "Cited by name as an influence by Simon & Garfunkel and The Beatles"
    ],
    "tags": [
      "rock-n-roll"
    ]
  },
  {
    "slug": "carl-perkins",
    "name": "Carl Perkins",
    "era": "50s",
    "genre": "Rockabilly",
    "country": "United States",
    "active": "1954–1998",
    "type": "solo",
    "bio": "Wrote “Blue Suede Shoes” before Elvis made it famous, and his guitar picking style became the direct blueprint for rockabilly and early rock lead guitar. A near-fatal 1956 car crash on the way to a TV taping likely cost him the mainstream stardom Elvis found with his own song instead.",
    "albums": [
      "Dance Album of Carl Perkins (1957)",
      "My Kind of Country (1973)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 1987",
      "Grammy Hall of Fame inductee for \"Blue Suede Shoes\"",
      "Nashville Songwriters Hall of Fame inductee, 1977"
    ],
    "tags": [
      "rock-n-roll"
    ]
  },
  {
    "slug": "muddy-waters",
    "name": "Muddy Waters",
    "era": "50s",
    "genre": "Blues",
    "country": "United States",
    "active": "1943–1983",
    "type": "solo",
    "bio": "Electrified the Mississippi Delta blues in Chicago and gave rock and roll its harmonic backbone. The Rolling Stones literally named themselves after one of his songs. Recorded for Chess Records in Chicago, the same label and studio that shaped Chuck Berry and Howlin' Wolf.",
    "albums": [
      "The Best of Muddy Waters (1958)",
      "Muddy Waters at Newport 1960 (1960)",
      "Hard Again (1977)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 1987",
      "6 Grammy Awards across his career",
      "Rolling Stones named themselves after his 1950 song \"Rollin' Stone\""
    ],
    "tags": [
      "blues"
    ]
  },
  {
    "slug": "howlin-wolf",
    "name": "Howlin' Wolf",
    "era": "50s",
    "genre": "Blues",
    "country": "United States",
    "active": "1951–1976",
    "type": "solo",
    "bio": "A voice like gravel and a stage presence built on sheer size and menace — the direct ancestor of every hard rock frontman's swagger. Stood well over six feet tall and reportedly weighed close to 300 pounds, a physical presence that matched the voice.",
    "albums": [
      "Moanin' in the Moonlight (1959)",
      "The Howlin' Wolf Album (1969)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 1991",
      "Grammy Hall of Fame inductee for \"Smokestack Lightning\"",
      "Blues Hall of Fame inductee, 1980"
    ],
    "tags": [
      "blues"
    ]
  },
  {
    "slug": "robert-johnson",
    "name": "Robert Johnson",
    "era": "50s",
    "genre": "Blues",
    "country": "United States",
    "active": "1936–1938",
    "type": "solo",
    "bio": "29 recorded songs and a crossroads legend that outgrew the facts decades ago. Clapton, Dylan and the Stones all point back to this one catalogue. Died at 27, the first prominent member of what later became known as the \"27 Club.\"",
    "albums": [
      "King of the Delta Blues Singers (1961, posthumous)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 1986 (early influence category)",
      "Grammy Hall of Fame inductee",
      "Complete recordings box set won a Grammy Award, 1991"
    ],
    "tags": [
      "blues"
    ]
  },
  {
    "slug": "hank-williams",
    "name": "Hank Williams",
    "era": "50s",
    "genre": "Country",
    "country": "United States",
    "active": "1946–1953",
    "type": "solo",
    "bio": "Country's first true crossover songwriter — plainspoken heartbreak set to a simple, direct melody. Rockabilly is basically his songbook played faster. Died at 29 in the back of a car on New Year's Day 1953, already a country superstar.",
    "albums": [
      "Moanin' the Blues (1952)",
      "40 Greatest Hits (compilation, 1978)"
    ],
    "achievements": [
      "Country Music Hall of Fame inaugural inductee, 1961",
      "Rock and Roll Hall of Fame inductee, 1987 (early influence category)",
      "Pulitzer Prize special citation, 2010"
    ],
    "tags": [
      "country"
    ]
  },
  {
    "slug": "sister-rosetta-tharpe",
    "name": "Sister Rosetta Tharpe",
    "era": "50s",
    "genre": "Gospel & R&B",
    "country": "United States",
    "active": "1938–1973",
    "type": "solo",
    "bio": "Playing distorted electric guitar solos in church music years before rock and roll had a name — often credited as its true godmother. Her 1944 duet \"Strange Things Happening Every Day\" is sometimes cited as an early contender for the first rock and roll record.",
    "albums": [
      "Gospel Train (1956)",
      "The Gospel of the Blues (1960)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2018",
      "Blues Hall of Fame inductee, 2008",
      "Pennsylvania issued a state historical marker honoring her in 2008"
    ],
    "tags": [
      "gospel-rb"
    ]
  },
  {
    "slug": "ike-turner",
    "name": "Ike Turner",
    "era": "50s",
    "genre": "Rock & Roll",
    "country": "United States",
    "active": "1951–2007",
    "type": "solo",
    "bio": "“Rocket 88,” cut with his band in 1951 at Sun Studio, is the record most often cited as the first rock and roll single ever made. Later co-led the Ike & Tina Turner Revue before his career and reputation were overshadowed by his documented abuse of Tina Turner.",
    "albums": [
      "Rocket 88 (single, 1951)",
      "A Black Man's Soul (1969)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 1991, as part of the Ike & Tina Turner Revue",
      "\"Rocket 88\" is frequently cited as rock and roll's first single",
      "2 Grammy Awards with Tina Turner"
    ],
    "tags": [
      "rock-n-roll"
    ]
  },
  {
    "slug": "the-beatles",
    "name": "The Beatles",
    "era": "60s",
    "genre": "British Invasion",
    "country": "United Kingdom",
    "active": "1960–1970",
    "type": "band",
    "bio": "Landed at JFK in 1964 and rewrote what a pop band could be within about three years. Get the full deep dive in the dedicated Beatles project. Broke up in 1970, but their catalogue has continued to top charts on reissue and streaming decades later.",
    "albums": [
      "Sgt. Pepper's Lonely Hearts Club Band (1967)",
      "Abbey Road (1969)",
      "Rubber Soul (1965)",
      "Revolver (1966)"
    ],
    "achievements": [
      "Best-selling band in history, estimated 600 million+ records sold",
      "Rock and Roll Hall of Fame inductee, 1988",
      "7 competitive Grammy Awards"
    ],
    "tags": [
      "british-invasion"
    ],
    "moment": "british-invasion"
  },
  {
    "slug": "the-rolling-stones",
    "name": "The Rolling Stones",
    "era": "60s",
    "genre": "British Invasion",
    "country": "United Kingdom",
    "active": "1962–present",
    "type": "band",
    "bio": "Took American blues and gave it back grittier and more rhythmically aggressive than the originals. Still touring six decades later. Keith Richards and Mick Jagger have written together as the Glimmer Twins since the mid-1960s.",
    "albums": [
      "Beggars Banquet (1968)",
      "Exile on Main St. (1972)",
      "Sticky Fingers (1971)",
      "Let It Bleed (1969)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 1989",
      "3 Grammy Awards including a Lifetime Achievement Award, 1986",
      "Ranked among the best-selling music artists of all time"
    ],
    "tags": [
      "british-invasion",
      "hard-rock"
    ]
  },
  {
    "slug": "the-kinks",
    "name": "The Kinks",
    "era": "60s",
    "genre": "British Invasion",
    "country": "United Kingdom",
    "active": "1963–1996",
    "type": "band",
    "bio": "“You Really Got Me”'s distorted power chord riff is a strong candidate for the actual birth of hard rock, three years before Zeppelin existed. Banned from touring the United States for four years starting in 1965 after a backstage altercation with a union official.",
    "albums": [
      "The Kinks Are the Village Green Preservation Society (1968)",
      "Something Else by the Kinks (1967)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 1990",
      "Grammy Lifetime Achievement Award, 2018",
      "\"You Really Got Me\" is widely cited as a founding riff of hard rock"
    ],
    "tags": [
      "british-invasion",
      "hard-rock"
    ]
  },
  {
    "slug": "the-who",
    "name": "The Who",
    "era": "60s",
    "genre": "British Invasion",
    "country": "United Kingdom",
    "active": "1964–present",
    "type": "band",
    "bio": "Smashed instruments as performance art, then backed it up with rock's first true concept album. Windmilling power chords as a whole genre unto themselves. Keith Moon's chaotic drumming and offstage destruction became as central to the band's mythology as Pete Townshend's windmill strum.",
    "albums": [
      "Tommy (1969)",
      "Who's Next (1971)",
      "Quadrophenia (1973)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 1990",
      "Grammy Lifetime Achievement Award, 2001",
      "Tommy is considered one of rock's first full concept/rock operas"
    ],
    "tags": [
      "british-invasion",
      "hard-rock"
    ]
  },
  {
    "slug": "bob-dylan",
    "name": "Bob Dylan",
    "era": "60s",
    "genre": "Folk Rock",
    "country": "United States",
    "active": "1961–present",
    "type": "solo",
    "bio": "Plugged in at Newport in 1965 and proved lyrical seriousness could survive inside a rock band at volume. Still one of songwriting's most-cited names. His shift from acoustic folk hero to electric rock artist at Newport in 1965 drew boos from purists but reset what rock lyrics could attempt.",
    "albums": [
      "Highway 61 Revisited (1965)",
      "Blonde on Blonde (1966)",
      "Blood on the Tracks (1975)",
      "The Freewheelin' Bob Dylan (1963)"
    ],
    "achievements": [
      "Nobel Prize in Literature, 2016",
      "10 Grammy Awards including a Lifetime Achievement Award",
      "Rock and Roll Hall of Fame inductee, 1988"
    ],
    "tags": [
      "folk-rock"
    ],
    "moment": "dylan-goes-electric"
  },
  {
    "slug": "the-byrds",
    "name": "The Byrds",
    "era": "60s",
    "genre": "Folk Rock",
    "country": "United States",
    "active": "1964–1973",
    "type": "band",
    "bio": "A jangling twelve-string Rickenbacker and a Dylan cover turned into an entire genre. Folk rock effectively starts with this record. Roger McGuinn's chiming Rickenbacker 12-string became folk rock's defining instrumental signature.",
    "albums": [
      "Mr. Tambourine Man (1965)",
      "Sweetheart of the Rodeo (1968)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 1991",
      "\"Mr. Tambourine Man\" hit No. 1 on the Billboard Hot 100, 1965",
      "Widely credited with pioneering both folk rock and country rock"
    ],
    "tags": [
      "folk-rock"
    ]
  },
  {
    "slug": "simon-and-garfunkel",
    "name": "Simon & Garfunkel",
    "era": "60s",
    "genre": "Folk Rock",
    "country": "United States",
    "active": "1956–1970",
    "type": "band",
    "bio": "Close vocal harmonies over gentle folk-rock arrangements, proving the genre could be tender as easily as it could be political. Paul Simon and Art Garfunkel's off-and-on partnership produced some of the best-selling folk rock records ever made despite ending acrimoniously in 1970.",
    "albums": [
      "Bridge Over Troubled Water (1970)",
      "Parsley, Sage, Rosemary and Thyme (1966)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 1990",
      "10 Grammy Awards between them across group and solo work",
      "Bridge Over Troubled Water sold over 25 million copies worldwide"
    ],
    "tags": [
      "folk-rock"
    ]
  },
  {
    "slug": "the-beach-boys",
    "name": "The Beach Boys",
    "era": "60s",
    "genre": "Psychedelic Rock",
    "country": "United States",
    "active": "1961–present",
    "type": "band",
    "bio": "Started as surf pop, ended up on Pet Sounds rewriting what a studio album could sound like — a direct influence on Sgt. Pepper's a year later. Brian Wilson stopped touring in 1964 to focus entirely on studio composition, a decision that directly produced Pet Sounds.",
    "albums": [
      "Pet Sounds (1966)",
      "Surfin' U.S.A. (1963)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 1988",
      "Grammy Lifetime Achievement Award, 2001",
      "Pet Sounds is routinely ranked among the greatest albums ever made"
    ],
    "tags": [
      "psychedelic-rock"
    ]
  },
  {
    "slug": "the-kingsmen",
    "name": "The Kingsmen",
    "era": "60s",
    "genre": "Garage Rock",
    "country": "United States",
    "active": "1959–present",
    "type": "band",
    "bio": "Their garbled, three-chord cover of “Louie Louie” became garage rock's founding text almost by accident — nobody could even agree on the lyrics. The FBI investigated the single's supposedly obscene lyrics for over two years before concluding they were simply unintelligible.",
    "albums": [
      "Louie Louie (single, 1963)"
    ],
    "achievements": [
      "\"Louie Louie\" was added to the Grammy Hall of Fame",
      "Widely cited as garage rock's founding text",
      "Peaked at No. 2 on the Billboard Hot 100, 1963"
    ],
    "tags": [
      "garage-rock"
    ]
  },
  {
    "slug": "question-mark-and-the-mysterians",
    "name": "? and the Mysterians",
    "era": "60s",
    "genre": "Garage Rock",
    "country": "United States",
    "active": "1962–present",
    "type": "band",
    "bio": "“96 Tears,” built on a cheap Vox organ riff, is one of garage rock's defining singles and a direct ancestor of punk's do-it-yourself attitude. Frontman Question Mark (Rudy Martinez) has performed under that single stage name for his entire career.",
    "albums": [
      "96 Tears (1966)"
    ],
    "achievements": [
      "\"96 Tears\" reached No. 1 on the Billboard Hot 100, 1966",
      "Often credited as one of the first true garage rock and punk-adjacent hits",
      "Inducted into the Michigan Rock and Roll Legends Hall of Fame"
    ],
    "tags": [
      "garage-rock"
    ]
  },
  {
    "slug": "the-sonics",
    "name": "The Sonics",
    "era": "60s",
    "genre": "Garage Rock",
    "country": "United States",
    "active": "1960–present",
    "type": "band",
    "bio": "Louder and rawer than almost anything else on the radio in 1965 — a direct ancestor punk bands still cite as the blueprint. Their distorted, overdriven recording style predated the term \"punk\" by roughly a decade.",
    "albums": [
      "Here Are the Sonics (1965)",
      "Boom (1966)"
    ],
    "achievements": [
      "Cited by Bruce Springsteen and Jack White as a direct influence",
      "Reunited and released a new album, This Is the Sonics, in 2015",
      "Inducted into the Washington State Music Hall of Fame"
    ],
    "tags": [
      "garage-rock"
    ]
  },
  {
    "slug": "jimi-hendrix",
    "name": "Jimi Hendrix",
    "era": "60s",
    "genre": "Psychedelic Rock",
    "country": "United States",
    "active": "1966–1970",
    "type": "solo",
    "bio": "Rewrote what the electric guitar was allowed to do — feedback, distortion and physical destruction as instruments in their own right, not accidents to avoid. Died in 1970 at 27, having released only three studio albums with The Jimi Hendrix Experience during his lifetime.",
    "albums": [
      "Are You Experienced (1967)",
      "Electric Ladyland (1968)",
      "Axis: Bold as Love (1967)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 1992",
      "Widely ranked the greatest guitarist in rock history by Rolling Stone",
      "Woodstock 1969 performance of \"The Star-Spangled Banner\" is one of rock's most iconic moments"
    ],
    "tags": [
      "psychedelic-rock"
    ],
    "moment": "hendrix"
  },
  {
    "slug": "cream",
    "name": "Cream",
    "era": "60s",
    "genre": "Hard Rock",
    "country": "United Kingdom",
    "active": "1966–1968",
    "type": "band",
    "bio": "Clapton, Bruce and Baker turned blues jamming into arena-scale volume in just two years together, laying groundwork for hard rock's entire template. Disbanded after just over two years together, exhausted by the volume and improvisational demands of their own live shows.",
    "albums": [
      "Disraeli Gears (1967)",
      "Wheels of Fire (1968)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 1993",
      "Often cited as rock's first true \"supergroup\"",
      "Wheels of Fire became one of the first platinum-certified double albums"
    ],
    "tags": [
      "hard-rock"
    ]
  },
  {
    "slug": "the-velvet-underground",
    "name": "The Velvet Underground",
    "era": "60s",
    "genre": "Psychedelic Rock",
    "country": "United States",
    "active": "1964–1973",
    "type": "band",
    "bio": "Barely sold any records at the time but influenced almost every art-rock and punk band that followed. Andy Warhol's house band, in the loosest sense. Brian Eno's oft-repeated quote — almost nobody bought their debut, but everyone who did started a band — has followed them ever since.",
    "albums": [
      "The Velvet Underground & Nico (1967)",
      "White Light/White Heat (1968)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 1996",
      "The Velvet Underground & Nico is consistently ranked among the greatest albums ever made",
      "Grammy Hall of Fame inductee for the same record"
    ],
    "tags": [
      "psychedelic-rock"
    ]
  },
  {
    "slug": "the-doors",
    "name": "The Doors",
    "era": "60s",
    "genre": "Psychedelic Rock",
    "country": "United States",
    "active": "1965–1973",
    "type": "band",
    "bio": "Jim Morrison's theatrical menace over Ray Manzarek's organ made psychedelia sound genuinely dangerous instead of just trippy. Jim Morrison died in Paris in 1971 at 27, joining Hendrix and Joplin in the same year-spanning cluster of rock deaths.",
    "albums": [
      "The Doors (1967)",
      "L.A. Woman (1971)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 1993",
      "Sold over 100 million records worldwide",
      "The Doors is frequently ranked among the greatest debut albums in rock"
    ],
    "tags": [
      "psychedelic-rock"
    ]
  },
  {
    "slug": "janis-joplin",
    "name": "Janis Joplin",
    "era": "60s",
    "genre": "Psychedelic Rock",
    "country": "United States",
    "active": "1966–1970",
    "type": "solo",
    "bio": "A blues-rock howl that turned Monterey and Woodstock into personal coronations, and set the template for every raw, unpolished rock vocalist after her. Died in 1970 at 27, shortly before the posthumous release of Pearl, her best-selling record.",
    "albums": [
      "Pearl (1971)",
      "Cheap Thrills, with Big Brother and the Holding Company (1968)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 1995",
      "Grammy Lifetime Achievement Award, 2005",
      "Pearl topped the Billboard 200 for nine weeks in 1971"
    ],
    "tags": [
      "psychedelic-rock"
    ]
  },
  {
    "slug": "small-faces",
    "name": "Small Faces",
    "era": "60s",
    "genre": "British Invasion",
    "country": "United Kingdom",
    "active": "1965–1969",
    "type": "band",
    "bio": "Mod energy and a Cockney sense of humor packed into a concept album that helped define British psychedelia's playful side. Steve Marriott left in 1969 to form Humble Pie; the remaining members regrouped with Rod Stewart and Ronnie Wood as simply Faces.",
    "albums": [
      "Ogdens' Nut Gone Flake (1968)",
      "Small Faces (1966)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2012",
      "Ogdens' Nut Gone Flake reached No. 1 on the UK Albums Chart, 1968",
      "UK Music Hall of Fame inductee, 2006"
    ],
    "tags": [
      "british-invasion",
      "psychedelic-rock"
    ]
  },
  {
    "slug": "the-animals",
    "name": "The Animals",
    "era": "60s",
    "genre": "British Invasion",
    "country": "United Kingdom",
    "active": "1963–1969",
    "type": "band",
    "bio": "“The House of the Rising Sun” proved a British Invasion band could out-blues the Americans at their own game. Eric Burdon's blues-soaked vocal on \"The House of the Rising Sun\" turned a centuries-old folk song into a global No. 1.",
    "albums": [
      "The Animals (1964)",
      "Animal Tracks (1965)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 1994",
      "\"House of the Rising Sun\" topped charts in both the UK and US, 1964",
      "Grammy Hall of Fame inductee"
    ],
    "tags": [
      "british-invasion"
    ]
  },
  {
    "slug": "led-zeppelin",
    "name": "Led Zeppelin",
    "era": "70s",
    "genre": "Hard Rock",
    "country": "United Kingdom",
    "active": "1968–1980",
    "type": "band",
    "bio": "Set hard rock's entire template — heavy riffs, mythic lyrics, and a drum sound recorded up a stairwell that's still one of the most sampled in music. Disbanded in 1980 after drummer John Bonham's death rather than continue with a replacement.",
    "albums": [
      "Led Zeppelin IV (1971)",
      "Physical Graffiti (1975)",
      "Led Zeppelin II (1969)",
      "Houses of the Holy (1973)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 1995",
      "Estimated 200-300 million records sold worldwide",
      "Kennedy Center Honors recipients, 2012"
    ],
    "tags": [
      "hard-rock"
    ],
    "moment": "led-zeppelin"
  },
  {
    "slug": "deep-purple",
    "name": "Deep Purple",
    "era": "70s",
    "genre": "Hard Rock",
    "country": "United Kingdom",
    "active": "1968–present",
    "type": "band",
    "bio": "“Smoke on the Water” riff is practically a rite of passage for every beginner guitarist since 1972. One of hard rock's true originators. Once listed in the Guinness Book of World Records as the world's loudest band after a 1972 London concert.",
    "albums": [
      "Machine Head (1972)",
      "In Rock (1970)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2016",
      "\"Smoke on the Water\" is one of the most-played guitar riffs by beginners worldwide",
      "Estimated 100 million records sold"
    ],
    "tags": [
      "hard-rock"
    ]
  },
  {
    "slug": "black-sabbath",
    "name": "Black Sabbath",
    "era": "70s",
    "genre": "Heavy Metal",
    "country": "United Kingdom",
    "active": "1968–2017",
    "type": "band",
    "bio": "Detuned riffs, horror-movie imagery, and a sound built for maximum dread — a foundational sound in the emergence of heavy metal. Named themselves after a 1963 horror film, deliberately aiming for music that felt as unsettling as the movie.",
    "albums": [
      "Paranoid (1970)",
      "Master of Reality (1971)",
      "Black Sabbath (1970)",
      "Vol. 4 (1972)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2006",
      "Grammy Award for Best Metal Performance, 2000 (\"Iron Man\")",
      "Widely credited as the originators of heavy metal as a genre"
    ],
    "tags": [
      "heavy-metal"
    ]
  },
  {
    "slug": "judas-priest",
    "name": "Judas Priest",
    "era": "70s",
    "genre": "Heavy Metal",
    "country": "United Kingdom",
    "active": "1969–present",
    "type": "band",
    "bio": "Twin-guitar harmonies and leather-and-studs imagery pushed metal's aesthetic as far as its sound, setting the look for the entire genre. Rob Halford's leather-and-studs look, borrowed from London's gay fetish scene, became heavy metal's visual uniform.",
    "albums": [
      "British Steel (1980)",
      "Painkiller (1990)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2022",
      "Grammy Award for Best Metal Performance, 2010",
      "2 of the earliest and most influential guitarists in twin-lead metal"
    ],
    "tags": [
      "heavy-metal"
    ]
  },
  {
    "slug": "david-bowie",
    "name": "David Bowie",
    "era": "70s",
    "genre": "Glam Rock",
    "country": "United Kingdom",
    "active": "1962–2016",
    "type": "solo",
    "bio": "Reinvented his own persona almost every album — Ziggy Stardust alone rewrote what a rock star was even allowed to look like. Retired his Ziggy Stardust persona abruptly onstage in 1973, announcing it mid-concert without warning even his own band.",
    "albums": [
      "The Rise and Fall of Ziggy Stardust and the Spiders from Mars (1972)",
      "Heroes (1977)",
      "Let's Dance (1983)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 1996",
      "Grammy Lifetime Achievement Award, 2006",
      "Estimated 140 million records sold worldwide"
    ],
    "tags": [
      "glam-rock"
    ]
  },
  {
    "slug": "t-rex",
    "name": "T. Rex",
    "era": "70s",
    "genre": "Glam Rock",
    "country": "United Kingdom",
    "active": "1967–1977",
    "type": "band",
    "bio": "Marc Bolan's boogie riffs and glitter aesthetic helped bring glam rock to a mass audience in the early 1970s. Marc Bolan died in a car crash in 1977, just short of his 30th birthday.",
    "albums": [
      "Electric Warrior (1971)",
      "The Slider (1972)"
    ],
    "achievements": [
      "Electric Warrior topped the UK Albums Chart for weeks in 1971",
      "Widely credited as the record that kicked off glam rock as a movement",
      "Rock & Roll Hall of Fame inductee, 2020"
    ],
    "tags": [
      "glam-rock"
    ]
  },
  {
    "slug": "queen",
    "name": "Queen",
    "era": "70s",
    "genre": "Glam Rock",
    "country": "United Kingdom",
    "active": "1970–present",
    "type": "band",
    "bio": "Freddie Mercury's operatic range and the band's genre-hopping ambition turned “Bohemian Rhapsody” into rock's most audacious single. Freddie Mercury's final public appearance came just before his death in 1991, in a video for \"These Are the Days of Our Lives.\"",
    "albums": [
      "A Night at the Opera (1975)",
      "News of the World (1977)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2001",
      "Estimated 300 million records sold worldwide",
      "\"Bohemian Rhapsody\" is among the best-selling singles of all time"
    ],
    "tags": [
      "glam-rock",
      "hard-rock"
    ]
  },
  {
    "slug": "lynyrd-skynyrd",
    "name": "Lynyrd Skynyrd",
    "era": "70s",
    "genre": "Southern Rock",
    "country": "United States",
    "active": "1964–present",
    "type": "band",
    "bio": "Twin lead guitars and a blues-boogie groove defined southern rock's whole sound. “Free Bird” is still the genre's unofficial anthem. A 1977 plane crash killed lead singer Ronnie Van Zant and two other members days after the release of Street Survivors.",
    "albums": [
      "Pronounced 'Leh-nerd 'Skin-nerd (1973)",
      "Second Helping (1974)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2006",
      "\"Free Bird\" and \"Sweet Home Alabama\" both certified multi-platinum",
      "Regularly ranked among the greatest live rock acts of the 1970s"
    ],
    "tags": [
      "southern-rock"
    ]
  },
  {
    "slug": "the-allman-brothers-band",
    "name": "The Allman Brothers Band",
    "era": "70s",
    "genre": "Southern Rock",
    "country": "United States",
    "active": "1969–2014",
    "type": "band",
    "bio": "Blues, jazz improvisation and country twang blended into extended live jams that basically invented the southern rock template. Founding guitarist Duane Allman died in a motorcycle accident in 1971, a year before bassist Berry Oakley died the same way a few blocks away.",
    "albums": [
      "At Fillmore East (1971)",
      "Eat a Peach (1972)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 1995",
      "At Fillmore East is widely ranked among the greatest live albums ever recorded",
      "Grammy Lifetime Achievement Award, 2012"
    ],
    "tags": [
      "southern-rock"
    ]
  },
  {
    "slug": "pink-floyd",
    "name": "Pink Floyd",
    "era": "70s",
    "genre": "Prog Rock",
    "country": "United Kingdom",
    "active": "1965–present",
    "type": "band",
    "bio": "Started psychedelic, ended up defining prog rock's most ambitious concept albums — The Dark Side of the Moon spent over 900 weeks on the charts. Founding member Syd Barrett left in 1968 after a mental health decline, and became the subject of the band's later Wish You Were Here.",
    "albums": [
      "The Dark Side of the Moon (1973)",
      "Wish You Were Here (1975)",
      "Animals (1977)",
      "The Wall (1979)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 1996",
      "The Dark Side of the Moon spent over 900 weeks on the Billboard 200",
      "Estimated 250 million records sold worldwide"
    ],
    "tags": [
      "psychedelic-rock",
      "prog-rock"
    ]
  },
  {
    "slug": "yes",
    "name": "Yes",
    "era": "70s",
    "genre": "Prog Rock",
    "country": "United Kingdom",
    "active": "1968–present",
    "type": "band",
    "bio": "Odd time signatures, extended suites and virtuoso musicianship pushed prog rock about as far from three-chord simplicity as rock ever got. The band's lineup has changed dramatically across five decades, with founding bassist Chris Squire the only constant member until his death in 2015.",
    "albums": [
      "Close to the Edge (1972)",
      "Fragile (1971)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2017",
      "Grammy Award for Best Rock Instrumental Performance, 1985",
      "Roger Dean's album cover art became as iconic as the music"
    ],
    "tags": [
      "prog-rock"
    ]
  },
  {
    "slug": "king-crimson",
    "name": "King Crimson",
    "era": "70s",
    "genre": "Prog Rock",
    "country": "United Kingdom",
    "active": "1968–present",
    "type": "band",
    "bio": "Their debut album is often cited as the moment progressive rock became a genre in its own right, mixing jazz, classical and hard rock freely. Robert Fripp has led the band through numerous lineup overhauls, treating it more as an ongoing project than a fixed group.",
    "albums": [
      "In the Court of the Crimson King (1969)",
      "Larks' Tongues in Aspic (1973)"
    ],
    "achievements": [
      "In the Court of the Crimson King is frequently cited as the birth of progressive rock as a genre",
      "Prog magazine's lifetime achievement honorees",
      "Influenced artists from Kanye West to Tool"
    ],
    "tags": [
      "prog-rock"
    ]
  },
  {
    "slug": "genesis",
    "name": "Genesis",
    "era": "70s",
    "genre": "Prog Rock",
    "country": "United Kingdom",
    "active": "1967–present",
    "type": "band",
    "bio": "Peter Gabriel's theatrical stage costumes and elaborate concept records made Genesis prog rock's most ambitious storytellers before the band pivoted toward pop. Phil Collins moved from drummer to lead singer in 1975 after Peter Gabriel's departure, steering the band toward pop stardom over the following decade.",
    "albums": [
      "Selling England by the Pound (1973)",
      "Foxtrot (1972)",
      "Invisible Touch (1986)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2010",
      "Estimated 150 million records sold across the band and its members' solo careers",
      "Grammy Award for Best Music Video, 1987"
    ],
    "tags": [
      "prog-rock"
    ]
  },
  {
    "slug": "ramones",
    "name": "Ramones",
    "era": "70s",
    "genre": "Punk Rock",
    "country": "United States",
    "active": "1974–1996",
    "type": "band",
    "bio": "Compressed rock and roll back down to two minutes and a shrug. Their self-titled debut is the record that punk points back to. Never had a top-40 hit in the US during their 22-year run, despite becoming punk's most cited foundational band.",
    "albums": [
      "Ramones (1976)",
      "Rocket to Russia (1977)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2002",
      "Grammy Lifetime Achievement Award, 2011",
      "Ramones is preserved in the Library of Congress National Recording Registry"
    ],
    "tags": [
      "punk-rock"
    ]
  },
  {
    "slug": "sex-pistols",
    "name": "Sex Pistols",
    "era": "70s",
    "genre": "Punk Rock",
    "country": "United Kingdom",
    "active": "1975–1978",
    "type": "band",
    "bio": "The Sex Pistols brought confrontational lyrics and a forceful guitar sound to British punk. Their original lineup paired John Lydon’s vocals with Steve Jones, Paul Cook, and Glen Matlock. Their anti-establishment image should not be confused with an inability to play.",
    "albums": [
      "Never Mind the Bollocks, Here's the Sex Pistols (1977)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2006 (the band declined to attend)",
      "Never Mind the Bollocks is preserved in the Grammy Hall of Fame",
      "Widely credited with launching UK punk into the mainstream"
    ],
    "tags": [
      "punk-rock"
    ],
    "moment": "sex-pistols-punk"
  },
  {
    "slug": "the-clash",
    "name": "The Clash",
    "era": "70s",
    "genre": "Punk Rock",
    "country": "United Kingdom",
    "active": "1976–1986",
    "type": "band",
    "bio": "Fused punk's aggression with reggae, ska and rockabilly, proving the genre could grow up musically without losing its politics. Rolling Stone later named London Calling the best album of the 1980s despite its 1979 UK release date.",
    "albums": [
      "London Calling (1979)",
      "Combat Rock (1982)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2003",
      "London Calling is preserved in the Grammy Hall of Fame",
      "Certified platinum in the US, unusual for a punk-era record"
    ],
    "tags": [
      "punk-rock"
    ]
  },
  {
    "slug": "patti-smith",
    "name": "Patti Smith",
    "era": "70s",
    "genre": "Punk Rock",
    "country": "United States",
    "active": "1973–present",
    "type": "solo",
    "bio": "Poetry-reading turned rock frontwoman — Horses is routinely cited as one of the first true punk albums, a year before the Ramones' debut. A National Book Award winner for her 2010 memoir Just Kids, extending her reputation well beyond music.",
    "albums": [
      "Horses (1975)",
      "Easter (1978)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2007",
      "Horses is preserved in the Grammy Hall of Fame",
      "Named a Commandeur of the French Ordre des Arts et des Lettres, 2005"
    ],
    "tags": [
      "punk-rock"
    ]
  },
  {
    "slug": "fleetwood-mac",
    "name": "Fleetwood Mac",
    "era": "70s",
    "genre": "Classic Rock",
    "country": "United Kingdom",
    "active": "1967–present",
    "type": "band",
    "bio": "Started as a British blues band, ended up making one of the best-selling breakup albums of all time out of the band's own imploding relationships. Rumours was written and recorded while the band's two couples — Buckingham/Nicks and the McVies — were both breaking up simultaneously.",
    "albums": [
      "Rumours (1977)",
      "Fleetwood Mac (1975)",
      "Tusk (1979)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 1998",
      "Rumours has sold over 40 million copies worldwide",
      "Grammy Award for Album of the Year, 1978"
    ],
    "tags": [
      "hard-rock"
    ]
  },
  {
    "slug": "aerosmith",
    "name": "Aerosmith",
    "era": "70s",
    "genre": "Hard Rock",
    "country": "United States",
    "active": "1970–present",
    "type": "band",
    "bio": "America's answer to the Rolling Stones' swagger — blues-rock riffs, a theatrical frontman, and a run of hard rock radio staples. Nearly broke up amid drug addiction in the early 1980s before a mid-decade reunion and \"Walk This Way\" collaboration with Run-D.M.C. relaunched them.",
    "albums": [
      "Toys in the Attic (1975)",
      "Rocks (1976)",
      "Permanent Vacation (1987)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2001",
      "4 Grammy Awards",
      "Best-selling American hard rock band, over 150 million records sold"
    ],
    "tags": [
      "hard-rock"
    ]
  },
  {
    "slug": "iron-maiden",
    "name": "Iron Maiden",
    "era": "80s",
    "genre": "Heavy Metal",
    "country": "United Kingdom",
    "active": "1975–present",
    "type": "band",
    "bio": "Galloping bass lines, twin-guitar harmonies and a mascot named Eddie pushed heavy metal fully into the mainstream in the early 80s. Bruce Dickinson left to pursue a solo career (and a commercial pilot's license) in 1993 before rejoining in 1999.",
    "albums": [
      "The Number of the Beast (1982)",
      "Powerslave (1984)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2025",
      "Grammy Award for Best Metal Performance, 2011",
      "Estimated 130 million records sold worldwide"
    ],
    "tags": [
      "heavy-metal"
    ]
  },
  {
    "slug": "metallica",
    "name": "Metallica",
    "era": "80s",
    "genre": "Heavy Metal",
    "country": "United States",
    "active": "1981–present",
    "type": "band",
    "bio": "Kicked off thrash metal as its own genre — faster, heavier and more aggressive than anything on rock radio at the time. Bassist Cliff Burton died in a 1986 tour bus accident in Sweden, a loss the band has cited as their darkest moment.",
    "albums": [
      "Master of Puppets (1986)",
      "...And Justice for All (1988)",
      "Metallica (Black Album) (1991)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2009",
      "9 Grammy Awards",
      "Best-selling metal act in Nielsen SoundScan history"
    ],
    "tags": [
      "heavy-metal"
    ]
  },
  {
    "slug": "guns-n-roses",
    "name": "Guns N' Roses",
    "era": "80s",
    "genre": "Glam Metal",
    "country": "United States",
    "active": "1985–present",
    "type": "band",
    "bio": "Appetite for Destruction became the best-selling debut album in U.S. history, dragging hard rock's danger back from glam metal's glossier edges. Notorious for years of lineup instability and a famously delayed follow-up record, Chinese Democracy, which took over a decade to finish.",
    "albums": [
      "Appetite for Destruction (1987)",
      "Use Your Illusion I (1991)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2012",
      "Appetite for Destruction is the best-selling debut album in US history",
      "Estimated 100+ million records sold worldwide"
    ],
    "tags": [
      "heavy-metal"
    ]
  },
  {
    "slug": "motley-crue",
    "name": "Mötley Crüe",
    "era": "80s",
    "genre": "Glam Metal",
    "country": "United States",
    "active": "1981–present",
    "type": "band",
    "bio": "Sunset Strip excess turned into an entire genre's uniform — spandex, hairspray and riffs built for arena singalongs. Chronicled their own excess in the 2001 memoir The Dirt, later adapted into a Netflix film.",
    "albums": [
      "Shout at the Devil (1983)",
      "Dr. Feelgood (1989)"
    ],
    "achievements": [
      "Grammy Hall of Fame nominee catalogue",
      "Estimated 100 million records sold worldwide",
      "Dr. Feelgood was their only album to reach No. 1 on the Billboard 200"
    ],
    "tags": [
      "heavy-metal"
    ]
  },
  {
    "slug": "def-leppard",
    "name": "Def Leppard",
    "era": "80s",
    "genre": "Glam Metal",
    "country": "United Kingdom",
    "active": "1977–present",
    "type": "band",
    "bio": "Polished glam metal's sound into something radio-ready without losing the riffs — Hysteria remains one of the genre's biggest crossover records. Drummer Rick Allen lost his left arm in a 1984 car crash and returned to the band using a custom electronic drum kit.",
    "albums": [
      "Hysteria (1987)",
      "Pyromania (1983)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2019",
      "Hysteria produced seven UK top-40 singles",
      "Estimated 100+ million records sold worldwide"
    ],
    "tags": [
      "heavy-metal"
    ]
  },
  {
    "slug": "joy-division",
    "name": "Joy Division",
    "era": "80s",
    "genre": "Post-Punk",
    "country": "United Kingdom",
    "active": "1976–1980",
    "type": "band",
    "bio": "Angular guitars, a drum machine's cold pulse and Ian Curtis's baritone defined post-punk's bleaker, more atmospheric wing. Singer Ian Curtis died by suicide in 1980 just before the band's first US tour; the surviving members regrouped as New Order.",
    "albums": [
      "Unknown Pleasures (1979)",
      "Closer (1980)"
    ],
    "achievements": [
      "Unknown Pleasures is preserved in numerous critics' all-time album lists",
      "Widely credited as a founding text of post-punk and goth rock",
      "UK Music Hall of Fame inductee catalogue honoree"
    ],
    "tags": [
      "post-punk"
    ]
  },
  {
    "slug": "new-order",
    "name": "New Order",
    "era": "80s",
    "genre": "New Wave",
    "country": "United Kingdom",
    "active": "1980–present",
    "type": "band",
    "bio": "Formed from Joy Division's ashes and pivoted straight into synth-driven new wave, blurring the line between rock band and dance act. \"Blue Monday,\" released as a 12-inch single in 1983, became the best-selling 12-inch single in UK chart history.",
    "albums": [
      "Power, Corruption & Lies (1983)",
      "Technique (1989)"
    ],
    "achievements": [
      "\"Blue Monday\" is the best-selling 12-inch single of all time in the UK",
      "NME and Q critics' lifetime achievement honorees",
      "Widely credited for bridging post-punk and dance music"
    ],
    "tags": [
      "new-wave",
      "post-punk"
    ]
  },
  {
    "slug": "talking-heads",
    "name": "Talking Heads",
    "era": "80s",
    "genre": "New Wave",
    "country": "United States",
    "active": "1975–1991",
    "type": "band",
    "bio": "Art-school angularity meets funk grooves meets David Byrne's nervy stage presence — new wave's smartest, weirdest band. Jonathan Demme's 1984 concert film Stop Making Sense is frequently ranked among the greatest concert films ever made.",
    "albums": [
      "Remain in Light (1980)",
      "Fear of Music (1979)",
      "Speaking in Tongues (1983)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2002",
      "Remain in Light is preserved in the Grammy Hall of Fame",
      "Rolling Stone ranks them among the most influential bands of the era"
    ],
    "tags": [
      "new-wave",
      "post-punk"
    ]
  },
  {
    "slug": "blondie",
    "name": "Blondie",
    "era": "80s",
    "genre": "New Wave",
    "country": "United States",
    "active": "1974–1982, 1997–present",
    "type": "band",
    "bio": "Punk energy, disco grooves and pure pop hooks in one band — one of new wave's most commercially successful crossover acts. \"Rapture,\" from 1981, became one of the first songs featuring rap to top the Billboard Hot 100.",
    "albums": [
      "Parallel Lines (1978)",
      "Eat to the Beat (1979)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2006",
      "4 US and UK No. 1 singles across their catalogue",
      "Parallel Lines has sold over 20 million copies worldwide"
    ],
    "tags": [
      "new-wave"
    ]
  },
  {
    "slug": "depeche-mode",
    "name": "Depeche Mode",
    "era": "80s",
    "genre": "New Wave",
    "country": "United Kingdom",
    "active": "1980–present",
    "type": "band",
    "bio": "Took new wave's synth textures somewhere darker and more industrial, and stayed massive doing it for over four decades. Founding songwriter Vince Clarke left after their 1981 debut to form Yazoo and later Erasure, while Martin Gore took over writing duties.",
    "albums": [
      "Violator (1990)",
      "Music for the Masses (1987)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2020",
      "Estimated 100 million records sold worldwide",
      "Violator is frequently ranked among the greatest albums of the 1990s"
    ],
    "tags": [
      "new-wave"
    ]
  },
  {
    "slug": "the-cure",
    "name": "The Cure",
    "era": "80s",
    "genre": "Post-Punk",
    "country": "United Kingdom",
    "active": "1976–present",
    "type": "band",
    "bio": "Robert Smith's smeared eyeliner and cavernous production defined goth rock's sound as much as post-punk's, often in the same album. Robert Smith has remained the band's sole constant member across more than a dozen lineup changes since 1976.",
    "albums": [
      "Disintegration (1989)",
      "Kiss Me, Kiss Me, Kiss Me (1987)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2019",
      "Grammy nominee, Best Alternative Music Album",
      "Estimated 30 million records sold worldwide"
    ],
    "tags": [
      "post-punk"
    ]
  },
  {
    "slug": "siouxsie-and-the-banshees",
    "name": "Siouxsie and the Banshees",
    "era": "80s",
    "genre": "Post-Punk",
    "country": "United Kingdom",
    "active": "1976–1996",
    "type": "band",
    "bio": "One of post-punk's most theatrical acts, and a direct blueprint for goth rock's visual language as much as its sound. Siouxsie Sioux's dramatic makeup and fashion became one of the direct visual templates for the entire goth subculture.",
    "albums": [
      "Juju (1981)",
      "Kaleidoscope (1980)"
    ],
    "achievements": [
      "Widely credited as a founding influence on goth rock's aesthetic and sound",
      "Q Magazine's Inspiration Award, 1991",
      "UK Music Hall of Fame inductee catalogue honoree"
    ],
    "tags": [
      "post-punk"
    ]
  },
  {
    "slug": "black-flag",
    "name": "Black Flag",
    "era": "80s",
    "genre": "Hardcore Punk",
    "country": "United States",
    "active": "1976–1986",
    "type": "band",
    "bio": "Toured relentlessly in a van and basically built American hardcore's DIY infrastructure — venues, labels, the whole underground circuit. Henry Rollins joined as vocalist in 1981 after being pulled from the audience at a New York show.",
    "albums": [
      "Damaged (1981)",
      "My War (1984)"
    ],
    "achievements": [
      "Damaged is preserved in numerous punk canon lists as a genre landmark",
      "Widely credited with building American hardcore's DIY touring and label infrastructure",
      "SST Records, the band's label, launched Hüsker Dü, Sonic Youth and the Minutemen"
    ],
    "tags": [
      "hardcore-punk"
    ]
  },
  {
    "slug": "minor-threat",
    "name": "Minor Threat",
    "era": "80s",
    "genre": "Hardcore Punk",
    "country": "United States",
    "active": "1980–1983",
    "type": "band",
    "bio": "Ian MacKaye's straight-edge lyrics and blistering short songs made this one of hardcore's most influential and shortest-lived bands. Ian MacKaye's lyric \"straight edge\" gave an entire hardcore-adjacent subculture its name.",
    "albums": [
      "Out of Step (1983)",
      "Minor Threat EP (1981)"
    ],
    "achievements": [
      "\"Straight Edge\" launched a lasting hardcore punk subculture still active today",
      "Complete Discography compilation is a staple of punk reissue catalogues",
      "MacKaye went on to found Fugazi and Dischord Records"
    ],
    "tags": [
      "hardcore-punk"
    ]
  },
  {
    "slug": "dead-kennedys",
    "name": "Dead Kennedys",
    "era": "80s",
    "genre": "Hardcore Punk",
    "country": "United States",
    "active": "1978–1986",
    "type": "band",
    "bio": "Jello Biafra's razor-sharp political satire over fast, tight hardcore made this one of punk's most quotable and confrontational bands. Jello Biafra ran for mayor of San Francisco in 1979, finishing fourth in a crowded field.",
    "albums": [
      "Fresh Fruit for Rotting Vegetables (1980)",
      "Plastic Surgery Disasters (1982)"
    ],
    "achievements": [
      "Fresh Fruit for Rotting Vegetables is preserved in numerous punk canon lists",
      "\"California Über Alles\" became one of hardcore's most quoted political anthems",
      "Biafra's later obscenity trial over an album insert became a First Amendment landmark case"
    ],
    "tags": [
      "hardcore-punk"
    ]
  },
  {
    "slug": "u2",
    "name": "U2",
    "era": "80s",
    "genre": "Post-Punk",
    "country": "Ireland",
    "active": "1976–present",
    "type": "band",
    "bio": "The Edge's chiming, delay-drenched guitar and Bono's stadium-scale ambition turned post-punk roots into some of the decade's biggest arena rock. The Joshua Tree's 30th-anniversary tour in 2017 became one of the highest-grossing tours of that year.",
    "albums": [
      "The Joshua Tree (1987)",
      "Achtung Baby (1991)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2005",
      "22 Grammy Awards, the most of any group in history",
      "Estimated 170-180 million records sold worldwide"
    ],
    "tags": [
      "post-punk"
    ]
  },
  {
    "slug": "r-e-m",
    "name": "R.E.M.",
    "era": "80s",
    "genre": "Alternative Rock",
    "country": "United States",
    "active": "1980–2011",
    "type": "band",
    "bio": "Jangly guitars and Michael Stipe's mumbled, oblique lyrics practically invented American college rock, then quietly went mainstream a decade later. Turned down numerous major-label offers through the early 80s before signing with I.R.S. Records and building fame gradually through relentless touring.",
    "albums": [
      "Murmur (1983)",
      "Automatic for the People (1992)",
      "Document (1987)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2007",
      "3 Grammy Awards",
      "Automatic for the People is regularly ranked among the greatest albums of the 1990s"
    ],
    "tags": [
      "alternative-rock"
    ]
  },
  {
    "slug": "the-smiths",
    "name": "The Smiths",
    "era": "80s",
    "genre": "Alternative Rock",
    "country": "United Kingdom",
    "active": "1982–1987",
    "type": "band",
    "bio": "Morrissey's wit and Johnny Marr's guitar work defined UK indie's whole sensibility for a decade, despite only lasting five years together. Broke up in 1987 amid a bitter royalties dispute that later went to court, souring any reunion prospects for decades.",
    "albums": [
      "The Queen Is Dead (1986)",
      "Meat Is Murder (1985)"
    ],
    "achievements": [
      "The Queen Is Dead is consistently ranked among the greatest British albums ever made",
      "NME's Greatest Artist of All Time reader poll winner, 2014",
      "UK Music Hall of Fame inductee catalogue honoree"
    ],
    "tags": [
      "alternative-rock"
    ]
  },
  {
    "slug": "nirvana",
    "name": "Nirvana",
    "era": "90s",
    "genre": "Grunge",
    "country": "United States",
    "active": "1987–1994",
    "type": "band",
    "bio": "Nevermind knocked Michael Jackson off No. 1 in January 1992 and ended hair metal's decade-long chart reign almost overnight. Kurt Cobain's death by suicide in April 1994 effectively ended the band after just three studio albums.",
    "albums": [
      "Nevermind (1991)",
      "In Utero (1993)",
      "Bleach (1989)",
      "MTV Unplugged in New York (1994)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2014, first year of eligibility",
      "Nevermind sold over 30 million copies worldwide",
      "Grammy Award for Best Alternative Music Album, 1996"
    ],
    "tags": [
      "grunge"
    ],
    "moment": "nirvana-grunge"
  },
  {
    "slug": "pearl-jam",
    "name": "Pearl Jam",
    "era": "90s",
    "genre": "Grunge",
    "country": "United States",
    "active": "1990–present",
    "type": "band",
    "bio": "Ten sold alongside Nevermind as grunge's other defining 1991 debut, built on a more classic-rock-indebted, arena-ready sound. Fought Ticketmaster in a highly publicized antitrust battle through the mid-1990s over service fees.",
    "albums": [
      "Ten (1991)",
      "Vs. (1993)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2017, first year of eligibility",
      "Ten has sold over 13 million copies in the US alone",
      "Grammy Award for Best Hard Rock Performance, 1996"
    ],
    "tags": [
      "grunge"
    ]
  },
  {
    "slug": "soundgarden",
    "name": "Soundgarden",
    "era": "90s",
    "genre": "Grunge",
    "country": "United States",
    "active": "1984–1997, 2010–2017",
    "type": "band",
    "bio": "Brought Black Sabbath's heaviness into Seattle's scene years before grunge had a name, and outlasted most of the genre's other bands. Frontman Chris Cornell died in 2017, midway through a reunion tour with the band.",
    "albums": [
      "Superunknown (1994)",
      "Badmotorfinger (1991)"
    ],
    "achievements": [
      "Grammy Award for Best Hard Rock Performance, 1995",
      "Superunknown debuted at No. 1 on the Billboard 200",
      "Widely credited as one of grunge's founding bands"
    ],
    "tags": [
      "grunge"
    ]
  },
  {
    "slug": "alice-in-chains",
    "name": "Alice in Chains",
    "era": "90s",
    "genre": "Grunge",
    "country": "United States",
    "active": "1987–present",
    "type": "band",
    "bio": "Darker and more metal-indebted than most of the Seattle scene, built on Jerry Cantrell and Layne Staley's tightly layered harmonies. Frontman Layne Staley died in 2002; the band later regrouped in 2006 with William DuVall sharing vocal duties.",
    "albums": [
      "Dirt (1992)",
      "Facelift (1990)"
    ],
    "achievements": [
      "Dirt is certified quadruple platinum in the US",
      "MTV Unplugged (1996) became one of the acclaimed entries in that series",
      "Multiple Grammy nominations across the band's catalogue"
    ],
    "tags": [
      "grunge"
    ]
  },
  {
    "slug": "stone-temple-pilots",
    "name": "Stone Temple Pilots",
    "era": "90s",
    "genre": "Post-Grunge",
    "country": "United States",
    "active": "1989–present",
    "type": "band",
    "bio": "Grunge's sound polished just enough for mainstream rock radio — one of the genre's biggest commercial post-Nirvana successes. Frontman Scott Weiland's struggles with addiction were widely publicized before his death in 2015.",
    "albums": [
      "Core (1992)",
      "Purple (1994)"
    ],
    "achievements": [
      "Grammy Award for Best Hard Rock Performance, 1994",
      "Core sold over 8 million copies in the US",
      "One of the best-selling post-grunge acts of the 1990s"
    ],
    "tags": [
      "post-grunge",
      "grunge"
    ]
  },
  {
    "slug": "oasis",
    "name": "Oasis",
    "era": "90s",
    "genre": "Britpop",
    "country": "United Kingdom",
    "active": "1991–2009",
    "type": "band",
    "bio": "Kinks and Beatles worship blown up to stadium scale, and the louder half of the mid-90s “Battle of Britpop” against Blur. Brothers Liam and Noel Gallagher's public feuding led to the band's 2009 breakup, followed by a surprise reunion tour announced in 2024.",
    "albums": [
      "(What's the Story) Morning Glory? (1995)",
      "Definitely Maybe (1994)"
    ],
    "achievements": [
      "(What's the Story) Morning Glory? is one of the best-selling albums in UK chart history",
      "Brit Award for Best British Group, multiple years",
      "Estimated 75 million records sold worldwide"
    ],
    "tags": [
      "britpop"
    ]
  },
  {
    "slug": "blur",
    "name": "Blur",
    "era": "90s",
    "genre": "Britpop",
    "country": "United Kingdom",
    "active": "1988–present",
    "type": "band",
    "bio": "Won the actual chart battle against Oasis in 1995, but their real legacy is Britpop's most musically restless catalogue. Their 1995 chart battle with Oasis for the No. 1 single, dubbed \"The Battle of Britpop,\" made national UK news.",
    "albums": [
      "Parklife (1994)",
      "13 (1999)"
    ],
    "achievements": [
      "4 Brit Awards including Best British Group, 1995",
      "Parklife won the Mercury Prize shortlist and Brit Album of the Year",
      "Widely credited as one of Britpop's defining bands"
    ],
    "tags": [
      "britpop"
    ]
  },
  {
    "slug": "pulp",
    "name": "Pulp",
    "era": "90s",
    "genre": "Britpop",
    "country": "United Kingdom",
    "active": "1978–2002, 2011–present",
    "type": "band",
    "bio": "Jarvis Cocker's wry, class-conscious lyrics gave Britpop its sharpest social commentary, hiding under some of its catchiest choruses. Jarvis Cocker's onstage protest during Michael Jackson's 1996 Brit Awards performance made international headlines.",
    "albums": [
      "Different Class (1995)",
      "This Is Hardcore (1998)"
    ],
    "achievements": [
      "Mercury Prize winner, 1996, for Different Class",
      "Brit Award for Best British Group, 1996",
      "\"Common People\" is regularly ranked among the greatest British songs ever written"
    ],
    "tags": [
      "britpop"
    ]
  },
  {
    "slug": "radiohead",
    "name": "Radiohead",
    "era": "90s",
    "genre": "Alternative Rock",
    "country": "United Kingdom",
    "active": "1985–present",
    "type": "band",
    "bio": "OK Computer turned alternative rock's anxieties into a genuine art statement, and In Rainbows later broke the industry's pricing model on a whim. In Rainbows was released in 2007 on a pay-what-you-want basis, upending the record industry's standard pricing model.",
    "albums": [
      "OK Computer (1997)",
      "In Rainbows (2007)",
      "Kid A (2000)",
      "The Bends (1995)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2019",
      "3 Grammy Awards",
      "OK Computer is consistently ranked among the greatest albums ever made"
    ],
    "tags": [
      "alternative-rock"
    ]
  },
  {
    "slug": "the-smashing-pumpkins",
    "name": "The Smashing Pumpkins",
    "era": "90s",
    "genre": "Alternative Rock",
    "country": "United States",
    "active": "1988–present",
    "type": "band",
    "bio": "Billy Corgan's maximalist ambition turned alternative rock into something closer to prog, sprawling across a 28-track double album at its peak. Billy Corgan later reformed the classic lineup for reunion albums after decades of on-and-off breakups and lineup changes.",
    "albums": [
      "Mellon Collie and the Infinite Sadness (1995)",
      "Siamese Dream (1993)"
    ],
    "achievements": [
      "Grammy Award for Best Hard Rock Performance, 1997",
      "Mellon Collie and the Infinite Sadness debuted at No. 1 and sold over 10 million copies in the US",
      "MTV Video Music Award for Video of the Year, 1996"
    ],
    "tags": [
      "alternative-rock"
    ]
  },
  {
    "slug": "green-day",
    "name": "Green Day",
    "era": "90s",
    "genre": "Pop Punk",
    "country": "United States",
    "active": "1986–present",
    "type": "band",
    "bio": "Dookie turned pop punk into a permanent Billboard fixture, proving punk's speed could carry radio-ready hooks without losing its edge. American Idiot (2004) was later adapted into a Tony-nominated Broadway musical.",
    "albums": [
      "Dookie (1994)",
      "American Idiot (2004)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2015, first year of eligibility",
      "3 Grammy Awards",
      "Dookie sold over 20 million copies worldwide"
    ],
    "tags": [
      "pop-punk"
    ]
  },
  {
    "slug": "blink-182",
    "name": "blink-182",
    "era": "90s",
    "genre": "Pop Punk",
    "country": "United States",
    "active": "1992–present",
    "type": "band",
    "bio": "Juvenile humor over tight, melodic pop punk made Enema of the State one of the genre's biggest commercial breakthroughs. The band's lineup and internal relationships have shifted repeatedly across multiple breakups and reunions since 2005.",
    "albums": [
      "Enema of the State (1999)",
      "Take Off Your Pants and Jacket (2001)"
    ],
    "achievements": [
      "Enema of the State is certified 5x platinum in the US",
      "Grammy nominee, Best Pop Instrumental Performance",
      "One of pop punk's best-selling acts of the 2000s"
    ],
    "tags": [
      "pop-punk"
    ]
  },
  {
    "slug": "the-offspring",
    "name": "The Offspring",
    "era": "90s",
    "genre": "Pop Punk",
    "country": "United States",
    "active": "1984–present",
    "type": "band",
    "bio": "Smash became the best-selling album ever released on an independent label, proving pop punk could go multi-platinum without a major deal. Frontman Dexter Holland holds a PhD in molecular biology, completed alongside his music career.",
    "albums": [
      "Smash (1994)",
      "Americana (1998)"
    ],
    "achievements": [
      "Smash is the best-selling independent-label album in music history",
      "Certified 6x platinum in the US",
      "One of pop punk's most commercially successful bands of the 1990s"
    ],
    "tags": [
      "pop-punk"
    ]
  },
  {
    "slug": "rage-against-the-machine",
    "name": "Rage Against the Machine",
    "era": "90s",
    "genre": "Alternative Rock",
    "country": "United States",
    "active": "1991–2000, 2007–2011, 2019–present",
    "type": "band",
    "bio": "Fused hip-hop rhythm, funk bass and hard rock riffs into openly political anthems, opening a door nu metal walked straight through. Broke up in 2000 shortly after their most politically charged record, then reunited multiple times for tours over the following two decades.",
    "albums": [
      "Rage Against the Machine (1992)",
      "Evil Empire (1996)"
    ],
    "achievements": [
      "Grammy Award for Best Hard Rock Performance, 2001",
      "Rock and Roll Hall of Fame nominee",
      "\"Killing in the Name\" became a UK Christmas No. 1 in 2009 via a fan-led campaign"
    ],
    "tags": [
      "alternative-rock"
    ]
  },
  {
    "slug": "korn",
    "name": "Korn",
    "era": "90s",
    "genre": "Nu Metal",
    "country": "United States",
    "active": "1993–present",
    "type": "band",
    "bio": "Detuned seven-string guitars and raw emotional lyrics effectively kicked off nu metal as its own genre in the mid-90s. Their self-titled 1994 debut is widely credited as the record that formally kicked off nu metal as a commercial genre.",
    "albums": [
      "Follow the Leader (1998)",
      "Issues (1999)"
    ],
    "achievements": [
      "2 Grammy Awards, Best Metal Performance",
      "Follow the Leader debuted at No. 1 on the Billboard 200",
      "Widely credited as nu metal's founding band"
    ],
    "tags": [
      "nu-metal"
    ]
  },
  {
    "slug": "limp-bizkit",
    "name": "Limp Bizkit",
    "era": "90s",
    "genre": "Nu Metal",
    "country": "United States",
    "active": "1994–present",
    "type": "band",
    "bio": "Rap-metal turned into pure MTV spectacle, and one of the defining, most-parodied sounds of the Total Request Live era. Frontman Fred Durst's red baseball cap became as recognizable an image of the nu metal era as any riff.",
    "albums": [
      "Significant Other (1999)",
      "Chocolate Starfish and the Hot Dog Flavored Water (2000)"
    ],
    "achievements": [
      "Significant Other and its follow-up both debuted at No. 1 on the Billboard 200",
      "Estimated 40 million records sold worldwide",
      "One of the defining commercial acts of the nu metal era"
    ],
    "tags": [
      "nu-metal"
    ]
  },
  {
    "slug": "foo-fighters",
    "name": "Foo Fighters",
    "era": "90s",
    "genre": "Post-Grunge",
    "country": "United States",
    "active": "1994–present",
    "type": "band",
    "bio": "Dave Grohl's post-Nirvana project turned grunge's rawness into something more melodic and radio-friendly, and kept doing it for three decades. Dave Grohl recorded the entire debut album alone, playing every instrument himself, before assembling a touring band.",
    "albums": [
      "The Colour and the Shape (1997)",
      "Wasting Light (2011)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2021, first year of eligibility",
      "15 Grammy Awards, the most of any rock act since 2000",
      "Estimated 30 million records sold worldwide"
    ],
    "tags": [
      "post-grunge"
    ]
  },
  {
    "slug": "weezer",
    "name": "Weezer",
    "era": "90s",
    "genre": "Alternative Rock",
    "country": "United States",
    "active": "1992–present",
    "type": "band",
    "bio": "Nerdy, hook-heavy power pop hiding inside distorted alternative rock guitars — the Blue Album is a foundational emo and pop-rock text. The unmarked, all-blue cover of their debut earned it the enduring nickname \"The Blue Album.\"",
    "albums": [
      "Weezer (Blue Album) (1994)",
      "Pinkerton (1996)"
    ],
    "achievements": [
      "The Blue Album is certified triple platinum in the US",
      "Widely credited as a foundational influence on emo and pop-rock songwriting",
      "MTV Video Music Award for \"Buddy Holly,\" 1995"
    ],
    "tags": [
      "alternative-rock"
    ]
  },
  {
    "slug": "the-strokes",
    "name": "The Strokes",
    "era": "00s",
    "genre": "Garage Rock Revival",
    "country": "United States",
    "active": "1998–present",
    "type": "band",
    "bio": "Is This It made CBGB's leather-jacket minimalism cool again worldwide, kicking off a full garage rock revival within a couple of years. Signed to RCA after their demo circulated heavily on the New York club scene, arriving already fully formed as a sound and a look.",
    "albums": [
      "Is This It (2001)",
      "Room on Fire (2003)"
    ],
    "achievements": [
      "Is This It topped numerous \"best album of the decade\" critics' lists",
      "NME's Album of the Decade, 2000s",
      "Widely credited with kicking off the early-2000s garage rock revival"
    ],
    "tags": [
      "garage-rock-revival"
    ],
    "moment": "strokes-garage-revival"
  },
  {
    "slug": "the-white-stripes",
    "name": "The White Stripes",
    "era": "00s",
    "genre": "Garage Rock Revival",
    "country": "United States",
    "active": "1997–2011",
    "type": "band",
    "bio": "Proved two people and a drum kit could still be a full, arena-filling rock band — Elephant remains the revival's high-water mark. Jack and Meg White presented themselves as siblings for years despite having been briefly married, adding to the duo's mystique.",
    "albums": [
      "Elephant (2003)",
      "White Blood Cells (2001)"
    ],
    "achievements": [
      "Grammy Award for Best Alternative Music Album, 2004",
      "\"Seven Nation Army\" riff became a global sports-stadium chant",
      "Elephant was recorded entirely on analog equipment, no computers involved"
    ],
    "tags": [
      "garage-rock-revival"
    ]
  },
  {
    "slug": "franz-ferdinand",
    "name": "Franz Ferdinand",
    "era": "00s",
    "genre": "Garage Rock Revival",
    "country": "United Kingdom",
    "active": "2002–present",
    "type": "band",
    "bio": "Angular, danceable post-punk revival guitars built for indie discos as much as rock clubs — a defining UK sound of the mid-2000s. Named themselves after Archduke Franz Ferdinand, whose assassination triggered World War I, purely for the sound of the name.",
    "albums": [
      "Franz Ferdinand (2004)",
      "You Could Have It So Much Better (2005)"
    ],
    "achievements": [
      "Mercury Prize winner, 2004",
      "Brit Award for Best British Group, 2005",
      "\"Take Me Out\" became a global indie-disco standard"
    ],
    "tags": [
      "garage-rock-revival"
    ]
  },
  {
    "slug": "arctic-monkeys",
    "name": "Arctic Monkeys",
    "era": "00s",
    "genre": "Garage Rock Revival",
    "country": "United Kingdom",
    "active": "2002–present",
    "type": "band",
    "bio": "Broke out partly through early file-sharing and MySpace buzz, then kept evolving all the way to AM's platinum streaming-era success. Their debut sold faster than any UK debut album in chart history at the time of release, driven largely by early internet fan-sharing.",
    "albums": [
      "Whatever People Say I Am, That's What I'm Not (2006)",
      "AM (2013)",
      "Favourite Worst Nightmare (2007)"
    ],
    "achievements": [
      "Mercury Prize winner, 2006, for Whatever People Say I Am, That's What I'm Not",
      "7 Brit Awards across their catalogue",
      "AM was certified platinum in both the UK and US"
    ],
    "tags": [
      "garage-rock-revival",
      "indie-rock"
    ]
  },
  {
    "slug": "interpol",
    "name": "Interpol",
    "era": "00s",
    "genre": "Post-Punk Revival",
    "country": "United States",
    "active": "1997–present",
    "type": "band",
    "bio": "Joy Division's icy atmosphere reborn in early-2000s New York, all sharp suits and reverb-heavy guitar lines. Turn on the Bright Lights was recorded on a shoestring budget in a converted Brooklyn practice space before the band signed to Matador.",
    "albums": [
      "Turn on the Bright Lights (2002)",
      "Antics (2004)"
    ],
    "achievements": [
      "Turn on the Bright Lights regularly ranked among the best debut albums of the 2000s",
      "Central to New York's early-2000s post-punk revival scene alongside The Strokes and Yeah Yeah Yeahs",
      "Antics was certified gold in the UK"
    ],
    "tags": [
      "garage-rock-revival",
      "post-punk"
    ]
  },
  {
    "slug": "the-killers",
    "name": "The Killers",
    "era": "00s",
    "genre": "Indie Rock",
    "country": "United States",
    "active": "2001–present",
    "type": "band",
    "bio": "Synth-driven indie rock built for arenas from the start — “Mr. Brightside” has barely left rock radio since it was released. Frontman Brandon Flowers has spoken openly about drawing on his Las Vegas upbringing for the band's glossy, arena-scaled sound.",
    "albums": [
      "Hot Fuss (2004)",
      "Sam's Town (2006)"
    ],
    "achievements": [
      "Grammy nominee, Best New Artist, 2005",
      "\"Mr. Brightside\" has spent a record-breaking number of weeks on the UK singles chart",
      "Hot Fuss is certified 7x platinum in the UK"
    ],
    "tags": [
      "indie-rock"
    ]
  },
  {
    "slug": "kings-of-leon",
    "name": "Kings of Leon",
    "era": "00s",
    "genre": "Southern Rock",
    "country": "United States",
    "active": "1999–present",
    "type": "band",
    "bio": "Started as a scruffy southern rock throwback, ended the decade as a stadium-filling arena rock act with “Use Somebody.” The three Followill brothers and a cousin were raised touring with their Pentecostal preacher father before forming the band.",
    "albums": [
      "Only by the Night (2008)",
      "Aha Shake Heartbreak (2004)"
    ],
    "achievements": [
      "4 Grammy Awards including Record and Song of the Year, 2010",
      "Only by the Night sold over 7 million copies worldwide",
      "\"Use Somebody\" and \"Sex on Fire\" both hit No. 1 on the Billboard Alternative chart"
    ],
    "tags": [
      "southern-rock",
      "indie-rock"
    ]
  },
  {
    "slug": "modest-mouse",
    "name": "Modest Mouse",
    "era": "00s",
    "genre": "Indie Rock",
    "country": "United States",
    "active": "1992–present",
    "type": "band",
    "bio": "Jerky, angular indie rock that spent a decade underground before Good News for People Who Love Bad News broke it into the mainstream. Former Smiths guitarist Johnny Marr joined the band from 2006 to 2008, appearing on We Were Dead Before the Ship Even Sank.",
    "albums": [
      "Good News for People Who Love Bad News (2004)",
      "The Moon & Antarctica (2000)"
    ],
    "achievements": [
      "Good News for People Who Love Bad News was nominated for the Grammy for Best Alternative Album",
      "Certified platinum in the US",
      "\"Float On\" became an unlikely mainstream radio crossover hit"
    ],
    "tags": [
      "indie-rock"
    ]
  },
  {
    "slug": "death-cab-for-cutie",
    "name": "Death Cab for Cutie",
    "era": "00s",
    "genre": "Indie Rock",
    "country": "United States",
    "active": "1997–present",
    "type": "band",
    "bio": "Quiet, literary indie rock that became one of the 2000s' defining “sensitive guy with a guitar” sounds, well beyond the emo tag it got stuck with. Named after a song by the Bonzo Dog Doo-Dah Band, which frontman Ben Gibbard first heard as a teenager.",
    "albums": [
      "Transatlanticism (2003)",
      "Plans (2005)"
    ],
    "achievements": [
      "Plans was certified platinum and earned a Grammy nomination",
      "Transatlanticism is widely regarded as a defining 2000s indie rock record",
      "Regular presence on film and TV soundtracks through the mid-2000s"
    ],
    "tags": [
      "indie-rock",
      "indie-folk"
    ]
  },
  {
    "slug": "my-chemical-romance",
    "name": "My Chemical Romance",
    "era": "00s",
    "genre": "Pop Punk",
    "country": "United States",
    "active": "2001–2013, 2019–present",
    "type": "band",
    "bio": "Theatrical, concept-album emo-pop-punk that turned The Black Parade into one of the decade's most fervently loved rock records. Frontman Gerard Way began writing songs for the band in the days immediately following the September 11 attacks, which he witnessed in New York.",
    "albums": [
      "The Black Parade (2006)",
      "Three Cheers for Sweet Revenge (2004)"
    ],
    "achievements": [
      "The Black Parade is certified double platinum in the US",
      "MTV Video Music Award for Best Rock Video, 2006",
      "Widely credited as one of the defining bands of mid-2000s emo"
    ],
    "tags": [
      "pop-punk"
    ]
  },
  {
    "slug": "paramore",
    "name": "Paramore",
    "era": "00s",
    "genre": "Pop Punk",
    "country": "United States",
    "active": "2004–present",
    "type": "band",
    "bio": "Hayley Williams's voice and the band's pop-punk hooks made Riot! one of the genre's biggest 2000s crossover successes. Hayley Williams became one of the most prominent women fronting a mainstream rock band during the genre's mid-2000s emo-pop wave.",
    "albums": [
      "Riot! (2007)",
      "Paramore (2013)"
    ],
    "achievements": [
      "Grammy Award for Best Rock Song, 2015 (\"Ain't It Fun\")",
      "Riot! is certified platinum in the US",
      "Self-titled 2013 album debuted at No. 1 on the Billboard 200"
    ],
    "tags": [
      "pop-punk"
    ]
  },
  {
    "slug": "linkin-park",
    "name": "Linkin Park",
    "era": "00s",
    "genre": "Nu Metal",
    "country": "United States",
    "active": "1996–2017, 2024–present",
    "type": "band",
    "bio": "Hybrid Theory fused nu metal, rap and pop hooks into one of the best-selling debut albums of the 2000s. Vocalist Chester Bennington died by suicide in 2017; the band paused before eventually returning with a new vocalist in 2024.",
    "albums": [
      "Hybrid Theory (2000)",
      "Meteora (2003)"
    ],
    "achievements": [
      "2 Grammy Awards",
      "Hybrid Theory is certified diamond (10x platinum) in the US, one of the best-selling debuts ever",
      "Estimated 100 million records sold worldwide"
    ],
    "tags": [
      "nu-metal"
    ]
  },
  {
    "slug": "muse",
    "name": "Muse",
    "era": "00s",
    "genre": "Alternative Rock",
    "country": "United Kingdom",
    "active": "1994–present",
    "type": "band",
    "bio": "Prog rock's ambition, falsetto vocals and arena-scale bombast, somehow packaged as 2000s alternative rock radio staples. Known for elaborate, sci-fi-themed stadium tours that pushed stage production well beyond typical rock band budgets.",
    "albums": [
      "Absolution (2003)",
      "Black Holes and Revelations (2006)"
    ],
    "achievements": [
      "2 Grammy Awards",
      "Brit Award for Best British Group, 2011",
      "Headlined Glastonbury's Pyramid Stage multiple times"
    ],
    "tags": [
      "alternative-rock"
    ]
  },
  {
    "slug": "vampire-weekend",
    "name": "Vampire Weekend",
    "era": "00s",
    "genre": "Indie Rock",
    "country": "United States",
    "active": "2006–present",
    "type": "band",
    "bio": "Afropop-influenced guitar lines and Ivy League cool gave indie rock one of its cleanest, most melodic late-2000s sounds. Formed while all four members were undergraduates at Columbia University in New York.",
    "albums": [
      "Vampire Weekend (2008)",
      "Contra (2010)"
    ],
    "achievements": [
      "Grammy Award for Best Alternative Music Album, 2014 (Modern Vampires of the City)",
      "Contra debuted at No. 1 on the Billboard 200",
      "Widely credited with popularizing Afropop-influenced indie rock in the late 2000s"
    ],
    "tags": [
      "indie-rock"
    ]
  },
  {
    "slug": "greta-van-fleet",
    "name": "Greta Van Fleet",
    "era": "10s",
    "genre": "Hard Rock Revival",
    "country": "United States",
    "active": "2012–present",
    "type": "band",
    "bio": "A Zeppelin-worshipping band from Michigan proved classic-rock revivalism could still sell platinum records deep into the streaming era. Three of the four members are brothers from Frankenmuth, Michigan, and were still teenagers when the band formed.",
    "albums": [
      "Anthem of the Peaceful Army (2018)",
      "From the Fires (2017)"
    ],
    "achievements": [
      "2 Grammy Awards, Best Rock Album and Best Rock Performance",
      "Anthem of the Peaceful Army debuted in the Billboard 200 top 5",
      "Widely credited with reviving mainstream interest in classic-rock-style hard rock"
    ],
    "tags": [
      "hard-rock"
    ]
  },
  {
    "slug": "the-1975",
    "name": "The 1975",
    "era": "10s",
    "genre": "Modern Alt Rock",
    "country": "United Kingdom",
    "active": "2002–present",
    "type": "band",
    "bio": "Genre-blurring 80s-pop-indebted rock that became one of the 2010s' defining sounds for a generation raised entirely on playlists. Frontman Matty Healy's genre-jumping, media-savvy persona has made the band a frequent talking point in UK pop culture coverage well beyond music.",
    "albums": [
      "The 1975 (2013)",
      "I Like It When You Sleep, for You Are So Beautiful yet So Unaware of It (2016)"
    ],
    "achievements": [
      "2 Brit Award nominations for Best British Group",
      "Self-titled debut reached No. 1 on the UK Albums Chart",
      "Multiple NME Award wins across the band's catalogue"
    ],
    "tags": [
      "modern-alt-rock"
    ]
  },
  {
    "slug": "wolf-alice",
    "name": "Wolf Alice",
    "era": "10s",
    "genre": "Modern Alt Rock",
    "country": "United Kingdom",
    "active": "2010–present",
    "type": "band",
    "bio": "Shifts fluidly between shoegaze, grunge and folk within a single album, one of UK alternative rock's most acclaimed acts of the decade. Frontwoman Ellie Rowsell's shifts between whispered folk and full-throated grunge screaming became the band's signature dynamic.",
    "albums": [
      "Visions of a Life (2017)",
      "Blue Weekend (2021)"
    ],
    "achievements": [
      "Mercury Prize winner, 2021, for Blue Weekend",
      "Brit Award for Best Group, 2022",
      "Visions of a Life won the 2018 NME Award for Best Album"
    ],
    "tags": [
      "modern-alt-rock"
    ]
  },
  {
    "slug": "fontaines-dc",
    "name": "Fontaines D.C.",
    "era": "10s",
    "genre": "Post-Punk Revival",
    "country": "Ireland",
    "active": "2017–present",
    "type": "band",
    "bio": "Dublin post-punk revivalists whose debut arrived fully formed, part of a wider late-2010s UK and Irish post-punk resurgence. Formed while the members were studying poetry and creative writing at university in Dublin, an influence audible in their lyrics.",
    "albums": [
      "Dogrel (2019)",
      "A Hero's Death (2020)"
    ],
    "achievements": [
      "Mercury Prize nominee for both Dogrel and A Hero's Death",
      "Dogrel won Album of the Year at the Irish national radio awards",
      "Widely credited as leading a late-2010s Irish post-punk resurgence"
    ],
    "tags": [
      "post-punk"
    ]
  },
  {
    "slug": "idles",
    "name": "IDLES",
    "era": "10s",
    "genre": "Post-Punk",
    "country": "United Kingdom",
    "active": "2009–present",
    "type": "band",
    "bio": "Confrontational, politically direct post-punk built for mosh pits, and one of the most acclaimed UK rock acts of the late 2010s. Frontman Joe Talbot has been outspoken about mental health and addiction in the band's lyrics, drawing a fiercely devoted following.",
    "albums": [
      "Joy as an Act of Resistance (2018)",
      "Ultra Mono (2020)"
    ],
    "achievements": [
      "Mercury Prize nominee for Joy as an Act of Resistance",
      "Ultra Mono debuted at No. 1 on the UK Albums Chart",
      "2 consecutive Mercury Prize shortlist nominations"
    ],
    "tags": [
      "post-punk"
    ]
  },
  {
    "slug": "turnstile",
    "name": "Turnstile",
    "era": "10s",
    "genre": "Hardcore Punk",
    "country": "United States",
    "active": "2010–present",
    "type": "band",
    "bio": "Brought hardcore punk into festival lineups by blending it with groove, melody and even shoegaze textures without softening the aggression. Glow On drew crossover acclaim from outlets that rarely cover hardcore punk, expanding the band's audience well past the genre's usual scene.",
    "albums": [
      "Glow On (2021)",
      "Time & Space (2018)"
    ],
    "achievements": [
      "3 Grammy nominations for Glow On, including Best Rock Album",
      "Widely credited with bringing hardcore into mainstream festival lineups",
      "Ranked on numerous outlets' best albums of 2021 lists"
    ],
    "tags": [
      "hardcore-punk"
    ]
  },
  {
    "slug": "bon-iver",
    "name": "Bon Iver",
    "era": "10s",
    "genre": "Indie Folk",
    "country": "United States",
    "active": "2006–present",
    "type": "solo",
    "bio": "Recorded a falsetto-heavy debut alone in a Wisconsin cabin and quietly redefined what indie folk's intimacy could sound like. Justin Vernon recorded the debut alone over a winter spent isolated in his father's Wisconsin hunting cabin after a breakup.",
    "albums": [
      "For Emma, Forever Ago (2007)",
      "Bon Iver, Bon Iver (2011)"
    ],
    "achievements": [
      "Grammy Award for Best New Artist, 2012",
      "Bon Iver, Bon Iver won the Grammy for Best Alternative Music Album",
      "For Emma, Forever Ago is widely credited with launching the 2000s indie folk revival"
    ],
    "tags": [
      "indie-folk"
    ]
  },
  {
    "slug": "fleet-foxes",
    "name": "Fleet Foxes",
    "era": "10s",
    "genre": "Indie Folk",
    "country": "United States",
    "active": "2006–present",
    "type": "band",
    "bio": "Lush vocal harmonies over folk-rock instrumentation made their self-titled debut one of indie folk's most influential records. Robin Pecknold's falsetto-led harmonies drew immediate comparisons to Crosby, Stills & Nash upon the band's 2008 debut.",
    "albums": [
      "Fleet Foxes (2008)",
      "Helplessness Blues (2011)"
    ],
    "achievements": [
      "Self-titled debut won the 2008 Shortlist Music Prize",
      "Helplessness Blues debuted in the Billboard 200 top 5",
      "Widely credited as central to the late-2000s indie folk revival"
    ],
    "tags": [
      "indie-folk"
    ]
  },
  {
    "slug": "phoebe-bridgers",
    "name": "Phoebe Bridgers",
    "era": "10s",
    "genre": "Indie Folk",
    "country": "United States",
    "active": "2014–present",
    "type": "solo",
    "bio": "Hushed, devastatingly direct songwriting turned Punisher into one of the most acclaimed rock-adjacent records of 2020. Also records as one third of the supergroup boygenius and one half of Better Oblivion Community Center with Conor Oberst.",
    "albums": [
      "Punisher (2020)",
      "Stranger in the Alps (2017)"
    ],
    "achievements": [
      "4 Grammy nominations for Punisher, 2021",
      "Named a Rolling Stone Best New Artist",
      "Punisher appeared on numerous critics' best-of-2020 lists"
    ],
    "tags": [
      "indie-folk"
    ]
  },
  {
    "slug": "fiona-apple",
    "name": "Fiona Apple",
    "era": "10s",
    "genre": "Alternative Rock",
    "country": "United States",
    "active": "1996–present",
    "type": "solo",
    "bio": "Fetch the Bolt Cutters, recorded largely at home, became one of the most critically praised rock records of the streaming era on its own terms. Recorded largely at home with hand percussion and found sounds after growing dissatisfied with conventional studio production.",
    "albums": [
      "Fetch the Bolt Cutters (2020)",
      "When the Pawn... (1999)",
      "Tidal (1996)"
    ],
    "achievements": [
      "Fetch the Bolt Cutters was Pitchfork's first 10.0 review score in years",
      "Named the best album of 2020 by numerous major outlets",
      "Grammy Award for Best Female Rock Vocal Performance, 1997"
    ],
    "tags": [
      "alternative-rock"
    ]
  },
  {
    "slug": "boygenius",
    "name": "boygenius",
    "era": "10s",
    "genre": "Indie Folk",
    "country": "United States",
    "active": "2018–present",
    "type": "band",
    "bio": "Phoebe Bridgers, Lucy Dacus and Julien Baker's supergroup turned indie folk's quiet intimacy into a genuine arena draw. Phoebe Bridgers, Lucy Dacus and Julien Baker had each built acclaimed solo careers before forming the trio in 2018.",
    "albums": [
      "the record (2023)",
      "boygenius EP (2018)"
    ],
    "achievements": [
      "3 Grammy Awards, 2024, including Best Alternative Music Album and Best Rock Song",
      "the record debuted at No. 4 on the Billboard 200",
      "Grammy Award for Best Rock Performance, 2024 (\"Not Strong Enough\")"
    ],
    "tags": [
      "indie-folk"
    ]
  },
  {
    "slug": "royal-blood",
    "name": "Royal Blood",
    "era": "10s",
    "genre": "Hard Rock Revival",
    "country": "United Kingdom",
    "active": "2013–present",
    "type": "band",
    "bio": "Just bass, drums and heavy effects pedals — proof a two-piece could still make a hard rock record sound massive. Just two members — bass and drums — with the bass run through effects to fill out a full band's sonic range.",
    "albums": [
      "Royal Blood (2014)",
      "How Did We Get So Dark? (2017)"
    ],
    "achievements": [
      "Self-titled debut reached No. 1 on the UK Albums Chart",
      "Ivor Novello Award nominee",
      "Fastest-selling UK rock debut in years at the time of release"
    ],
    "tags": [
      "hard-rock"
    ]
  },
  {
    "slug": "king-gizzard-and-the-lizard-wizard",
    "name": "King Gizzard & the Lizard Wizard",
    "era": "10s",
    "genre": "Modern Alt Rock",
    "country": "Australia",
    "active": "2010–present",
    "type": "band",
    "bio": "Absurdly prolific and genre-hopping — psych rock, thrash, microtonal experiments — often releasing several full albums in a single year. Released five full-length studio albums in a single calendar year, 2017, an unprecedented pace for a band of their profile.",
    "albums": [
      "Flying Microtonal Banana (2017)",
      "Nonagon Infinity (2016)"
    ],
    "achievements": [
      "ARIA Award for Best Hard Rock/Heavy Metal Album",
      "Regularly ranked among the most prolific active rock bands",
      "Built a large fanbase partly through free official bootleg-taping policies"
    ],
    "tags": [
      "modern-alt-rock",
      "psychedelic-rock"
    ]
  },
  {
    "slug": "rush",
    "name": "Rush",
    "era": "70s",
    "genre": "Prog Rock",
    "country": "Canada",
    "active": "1968–2018",
    "type": "band",
    "bio": "Odd time signatures, Neil Peart's literary lyrics and Geddy Lee's unmistakable falsetto made this Toronto trio prog rock's most technically ambitious hard rock band. Retired from touring in 2015 and disbanded following drummer Neil Peart's death from brain cancer in 2020.",
    "albums": [
      "2112 (1976)",
      "Moving Pictures (1981)",
      "Permanent Waves (1980)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2013",
      "3rd-most consecutive gold or platinum studio albums by a rock band, behind only the Beatles and the Rolling Stones",
      "Grammy Lifetime Achievement Award, 2020"
    ],
    "tags": [
      "prog-rock",
      "hard-rock"
    ]
  },
  {
    "slug": "the-guess-who",
    "name": "The Guess Who",
    "era": "60s",
    "genre": "Classic Rock",
    "country": "Canada",
    "active": "1958–present",
    "type": "band",
    "bio": "“American Woman” gave Canadian rock its first U.S. No. 1 single, mixing blues-rock riffs with a pointed lyric about American culture. Randy Bachman left in 1970 to eventually form Bachman-Turner Overdrive, another Canadian rock export.",
    "albums": [
      "American Woman (1970)",
      "Wheatfield Soul (1969)"
    ],
    "achievements": [
      "Canadian Music Hall of Fame inductee, 1987",
      "\"American Woman\" was the first US No. 1 single by a Canadian rock band",
      "Order of Canada recipients"
    ],
    "tags": [
      "hard-rock"
    ]
  },
  {
    "slug": "bachman-turner-overdrive",
    "name": "Bachman-Turner Overdrive",
    "era": "70s",
    "genre": "Hard Rock",
    "country": "Canada",
    "active": "1973–present",
    "type": "band",
    "bio": "Blue-collar boogie rock built for FM radio — “Takin' Care of Business” and “You Ain't Seen Nothing Yet” are still classic-rock staples. Randy Bachman formed the band shortly after leaving The Guess Who, building on the same blue-collar rock sound.",
    "albums": [
      "Not Fragile (1974)",
      "Bachman-Turner Overdrive II (1973)"
    ],
    "achievements": [
      "Canadian Music Hall of Fame inductee, 2014",
      "\"You Ain't Seen Nothing Yet\" reached No. 1 on the Billboard Hot 100, 1974",
      "Estimated 7 million records sold in the US alone"
    ],
    "tags": [
      "hard-rock"
    ]
  },
  {
    "slug": "neil-young",
    "name": "Neil Young",
    "era": "70s",
    "genre": "Folk Rock",
    "country": "Canada",
    "active": "1960–present",
    "type": "solo",
    "bio": "Moved fluidly between fragile acoustic folk and some of the ugliest, loudest electric guitar tones in rock, often on the same album. Pulled his catalogue from Spotify in 2022 over the platform's handling of COVID-19 misinformation, later returning in 2024.",
    "albums": [
      "Harvest (1972)",
      "Rust Never Sleeps (1979)",
      "After the Gold Rush (1970)",
      "Everybody Knows This Is Nowhere (1969)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 1995, and again in 1997 with Buffalo Springfield",
      "Grammy Lifetime Achievement Award, 2025",
      "Order of Canada recipient"
    ],
    "tags": [
      "folk-rock"
    ]
  },
  {
    "slug": "the-tragically-hip",
    "name": "The Tragically Hip",
    "era": "90s",
    "genre": "Alternative Rock",
    "country": "Canada",
    "active": "1984–2016",
    "type": "band",
    "bio": "A genuine national phenomenon in Canada whose fame barely crossed the border — literate, geography-obsessed alternative rock lyrics over a bar-band sound. Frontman Gord Downie was diagnosed with terminal brain cancer in 2016; the band's farewell concert was broadcast nationally across Canada.",
    "albums": [
      "Fully Completely (1992)",
      "Road Apples (1991)"
    ],
    "achievements": [
      "Canadian Music Hall of Fame inductee, 2005",
      "14 Juno Awards",
      "Farewell tour broadcast drew an estimated one-third of Canada's population"
    ],
    "tags": [
      "alternative-rock"
    ]
  },
  {
    "slug": "arcade-fire",
    "name": "Arcade Fire",
    "era": "00s",
    "genre": "Indie Rock",
    "country": "Canada",
    "active": "2001–present",
    "type": "band",
    "bio": "Funeral turned orchestral, community-choir indie rock into one of the decade's most acclaimed debuts and a template for arena-scale indie ambition. Funeral was recorded while several band members were mourning the deaths of close family, a theme that shaped the record's title and tone.",
    "albums": [
      "Funeral (2004)",
      "The Suburbs (2010)"
    ],
    "achievements": [
      "Grammy Award for Album of the Year, 2011 (The Suburbs)",
      "Juno Award for Album of the Year",
      "Funeral is regularly ranked among the best debut albums of the 2000s"
    ],
    "tags": [
      "indie-rock"
    ]
  },
  {
    "slug": "broken-social-scene",
    "name": "Broken Social Scene",
    "era": "00s",
    "genre": "Indie Rock",
    "country": "Canada",
    "active": "1999–present",
    "type": "band",
    "bio": "A revolving-door Toronto collective (Feist and Metric's members passed through) that became the connective tissue of the 2000s indie rock scene. A loose, rotating collective with a membership that has included Feist, Metric's Emily Haines and members of Stars at various points.",
    "albums": [
      "You Forgot It in People (2002)",
      "Broken Social Scene (2005)"
    ],
    "achievements": [
      "Juno Award for Alternative Album of the Year, 2003",
      "You Forgot It in People regularly ranked among the best Canadian albums ever made",
      "Central hub connecting much of the 2000s Toronto indie rock scene"
    ],
    "tags": [
      "indie-rock"
    ]
  },
  {
    "slug": "nickelback",
    "name": "Nickelback",
    "era": "00s",
    "genre": "Post-Grunge",
    "country": "Canada",
    "active": "1995–present",
    "type": "band",
    "bio": "One of the best-selling rock acts of the 2000s and one of the most mocked — polished post-grunge radio hits that sold tens of millions of records regardless. Despite being one of the decade's biggest sellers, the band became a fixture of internet mockery through the 2000s and 2010s.",
    "albums": [
      "Silver Side Up (2001)",
      "All the Right Reasons (2005)"
    ],
    "achievements": [
      "Juno Award for Group of the Year, multiple times",
      "Silver Side Up reached No. 1 in Canada, the US and the UK",
      "Estimated 50 million records sold worldwide"
    ],
    "tags": [
      "post-grunge"
    ]
  },
  {
    "slug": "sum-41",
    "name": "Sum 41",
    "era": "00s",
    "genre": "Pop Punk",
    "country": "Canada",
    "active": "1996–present",
    "type": "band",
    "bio": "Metal riffs bolted onto pop-punk speed made All Killer No Filler one of the genre's biggest early-2000s commercial breakthroughs. Named themselves after forming on the 41st day of summer vacation in 1996.",
    "albums": [
      "All Killer No Filler (2001)",
      "Chuck (2004)"
    ],
    "achievements": [
      "Juno Award for Best New Group, 2002",
      "All Killer No Filler is certified double platinum in the US",
      "Grammy nominee, Best Hard Rock Performance"
    ],
    "tags": [
      "pop-punk"
    ]
  },
  {
    "slug": "billy-talent",
    "name": "Billy Talent",
    "era": "00s",
    "genre": "Post-Hardcore",
    "country": "Canada",
    "active": "1993–present",
    "type": "band",
    "bio": "Melodic post-hardcore that became a genuine arena act in Canada and Europe while staying comparatively under-the-radar in the U.S. Took their name from a fictional band in the 1991 film Hard Core Logo before forming under it for real.",
    "albums": [
      "Billy Talent (2003)",
      "Billy Talent II (2006)"
    ],
    "achievements": [
      "6 Juno Award nominations",
      "Billy Talent II debuted at No. 1 on the Canadian Albums Chart",
      "One of Canada's most consistent arena-touring rock exports of the 2000s"
    ],
    "tags": [
      "post-hardcore",
      "punk-rock"
    ]
  },
  {
    "slug": "metric",
    "name": "Metric",
    "era": "00s",
    "genre": "Indie Rock",
    "country": "Canada",
    "active": "1998–present",
    "type": "band",
    "bio": "Emily Haines's cool, synth-laced vocals over new-wave-indebted guitars made Metric one of Canadian indie rock's most consistent exports. Emily Haines has also released solo material and performed with Broken Social Scene alongside her work fronting Metric.",
    "albums": [
      "Fantasies (2009)",
      "Live It Out (2005)"
    ],
    "achievements": [
      "Juno Award for Alternative Album of the Year, 2010",
      "Fantasies was long-listed for the Polaris Music Prize",
      "Regular presence on major film and TV soundtracks through the 2000s"
    ],
    "tags": [
      "indie-rock"
    ]
  },
  {
    "slug": "death-from-above-1979",
    "name": "Death From Above 1979",
    "era": "00s",
    "genre": "Dance-Punk",
    "country": "Canada",
    "active": "2001–present",
    "type": "band",
    "bio": "Just bass and drums, distorted past recognition into something between punk and dance music — a direct precursor to Royal Blood's whole approach. Broke up in 2006 shortly after their debut, then reunited in 2011 for a second album years later.",
    "albums": [
      "You're a Woman, I'm a Machine (2004)",
      "The Physical World (2014)"
    ],
    "achievements": [
      "You're a Woman, I'm a Machine widely cited as a direct influence on Royal Blood's sound",
      "Juno Award nominee",
      "One of the most acclaimed Canadian rock debuts of the mid-2000s"
    ],
    "tags": [
      "garage-rock-revival"
    ]
  },
  {
    "slug": "alvvays",
    "name": "Alvvays",
    "era": "10s",
    "genre": "Dream Pop",
    "country": "Canada",
    "active": "2011–present",
    "type": "band",
    "bio": "Jangly, reverb-soaked guitar pop that became one of the 2010s' most critically loved dream-pop exports. Frontwoman Molly Rankin comes from a well-known Cape Breton musical family, the Rankin Family.",
    "albums": [
      "Alvvays (2014)",
      "Antisocialites (2017)"
    ],
    "achievements": [
      "Juno Award for Alternative Album of the Year, 2015 and 2018",
      "Antisocialites appeared on numerous best-of-2017 critics' lists",
      "Polaris Music Prize shortlist nominee"
    ],
    "tags": [
      "dream-pop",
      "indie-rock"
    ]
  },
  {
    "slug": "godspeed-you-black-emperor",
    "name": "Godspeed You! Black Emperor",
    "era": "90s",
    "genre": "Post-Rock",
    "country": "Canada",
    "active": "1994–present",
    "type": "band",
    "bio": "Sprawling, wordless orchestral-rock suites built for maximum dread and catharsis — one of post-rock's most uncompromising acts. Performs largely without interviews or promotional photography, letting the sprawling instrumental music speak for the band's identity.",
    "albums": [
      "Lift Your Skinny Fists Like Antennas to Heaven (2000)",
      "F♯ A♯ ∞ (1997)"
    ],
    "achievements": [
      "Polaris Music Prize winner, 2013, for Allelujah! Don't Bend! Ascend!",
      "Widely credited as one of post-rock's most influential and uncompromising acts",
      "Lift Your Skinny Fists is frequently ranked among the genre's essential records"
    ],
    "tags": [
      "post-rock"
    ]
  },
  {
    "slug": "mac-demarco",
    "name": "Mac DeMarco",
    "era": "10s",
    "genre": "Indie Rock",
    "country": "Canada",
    "active": "2008–present",
    "type": "solo",
    "bio": "Slacker charm and warbly, detuned “jizz jazz” guitar tone turned him into one of the 2010s' most influential lo-fi indie rock voices. Known for a deliberately lo-fi, DIY home-recording approach that became a defining aesthetic for a wave of 2010s indie musicians.",
    "albums": [
      "Salad Days (2014)",
      "This Old Dog (2017)"
    ],
    "achievements": [
      "Polaris Music Prize shortlist nominee",
      "Salad Days appeared on numerous best-of-2014 critics' lists",
      "Widely cited as a major influence on the 2010s bedroom-pop and lo-fi indie scene"
    ],
    "tags": [
      "indie-rock"
    ]
  },
  {
    "slug": "japandroids",
    "name": "Japandroids",
    "era": "00s",
    "genre": "Garage Rock Revival",
    "country": "Canada",
    "active": "2006–present",
    "type": "band",
    "bio": "Just guitar and drums, played at maximum volume and maximum sincerity — anthemic garage rock built entirely around the feeling of being young. Nearly broke up before recording their debut, staying together only to finish material they'd already written.",
    "albums": [
      "Celebration Rock (2012)",
      "Post-Nothing (2009)"
    ],
    "achievements": [
      "Celebration Rock appeared on numerous best-of-2012 critics' lists",
      "Polaris Music Prize shortlist nominee",
      "Widely praised for reviving anthemic, maximalist two-piece garage rock"
    ],
    "tags": [
      "garage-rock-revival"
    ]
  },
  {
    "slug": "metz",
    "name": "METZ",
    "era": "00s",
    "genre": "Hardcore Punk",
    "country": "Canada",
    "active": "2008–present",
    "type": "band",
    "bio": "Abrasive, feedback-drenched three-piece punk that split the difference between hardcore aggression and noise rock's chaos. Formed in Ottawa before relocating to Toronto, where they became fixtures of that city's noisier underground rock scene.",
    "albums": [
      "METZ (2012)",
      "II (2015)"
    ],
    "achievements": [
      "Polaris Music Prize shortlist nominee",
      "Self-titled debut named to numerous best-of-2012 punk and noise rock lists",
      "Signed to Sub Pop, the label that first broke Nirvana"
    ],
    "tags": [
      "hardcore-punk",
      "punk-rock"
    ]
  },
  {
    "slug": "ac-dc",
    "name": "AC/DC",
    "era": "70s",
    "genre": "Hard Rock",
    "country": "Australia",
    "active": "1973–present",
    "type": "band",
    "bio": "Stripped hard rock down to its bluntest possible form — a riff, a scream and a beat — and Back in Black became one of the best-selling albums ever made. Original singer Bon Scott died in 1980; the band recruited Brian Johnson and released Back in Black just months later as a tribute.",
    "albums": [
      "Back in Black (1980)",
      "Highway to Hell (1979)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2003",
      "Back in Black is the second-best-selling album in history, behind only Thriller",
      "Estimated 200+ million records sold worldwide"
    ],
    "tags": [
      "hard-rock"
    ]
  },
  {
    "slug": "inxs",
    "name": "INXS",
    "era": "80s",
    "genre": "New Wave",
    "country": "Australia",
    "active": "1977–2012",
    "type": "band",
    "bio": "Funk grooves and Michael Hutchence's magnetic stage presence turned new wave into genuine stadium rock by the late 80s. Frontman Michael Hutchence died in 1997; the band later held a globally televised singer search, Rock Star: INXS, to find a replacement.",
    "albums": [
      "Kick (1987)",
      "The Swing (1984)"
    ],
    "achievements": [
      "ARIA Hall of Fame inductee, 2001",
      "Kick is certified 6x platinum in the US",
      "One of Australia's best-selling rock exports of all time"
    ],
    "tags": [
      "new-wave"
    ]
  },
  {
    "slug": "midnight-oil",
    "name": "Midnight Oil",
    "era": "80s",
    "genre": "Alternative Rock",
    "country": "Australia",
    "active": "1976–present",
    "type": "band",
    "bio": "Openly political alternative rock built around Indigenous rights and environmentalism — “Beds Are Burning” became an unlikely global hit. Frontman Peter Garrett later left music for politics, serving as an Australian federal cabinet minister from 2007 to 2013.",
    "albums": [
      "Diesel and Dust (1987)",
      "10, 9, 8, 7, 6, 5, 4, 3, 2, 1 (1982)"
    ],
    "achievements": [
      "ARIA Hall of Fame inductee, 2006",
      "\"Beds Are Burning\" became a global hit centered on Indigenous Australian land rights",
      "Grammy nominee, Best Hard Rock Performance"
    ],
    "tags": [
      "alternative-rock"
    ]
  },
  {
    "slug": "nick-cave-and-the-bad-seeds",
    "name": "Nick Cave and the Bad Seeds",
    "era": "80s",
    "genre": "Post-Punk",
    "country": "Australia",
    "active": "1983–present",
    "type": "band",
    "bio": "Gothic, literary post-punk built around Cave's baritone and increasingly theatrical songwriting — one of the genre's longest, most restless careers. Cave has also published novels and screenplays alongside his music career, including the acclaimed The Death of Bunny Munro.",
    "albums": [
      "Murder Ballads (1996)",
      "The Boatman's Call (1997)"
    ],
    "achievements": [
      "ARIA Hall of Fame inductee, 2007",
      "Murder Ballads reached the UK top 10 and went gold",
      "Ivor Novello Award nominee for songwriting"
    ],
    "tags": [
      "post-punk",
      "gothic-rock"
    ]
  },
  {
    "slug": "silverchair",
    "name": "Silverchair",
    "era": "90s",
    "genre": "Grunge",
    "country": "Australia",
    "active": "1992–2011",
    "type": "band",
    "bio": "Teenagers when their grunge-indebted debut broke, they spent the rest of the 90s outgrowing the Nirvana comparisons entirely. Signed a major record deal at 15 after winning a national demo competition with an early version of \"Tomorrow.\"",
    "albums": [
      "Frogstomp (1995)",
      "Freak Show (1997)"
    ],
    "achievements": [
      "ARIA Award for Album of the Year, 2003 (Diorama)",
      "Frogstomp debuted at No. 1 in Australia",
      "Youngest act ever to win an ARIA Award at the time"
    ],
    "tags": [
      "grunge"
    ]
  },
  {
    "slug": "the-vines",
    "name": "The Vines",
    "era": "00s",
    "genre": "Garage Rock Revival",
    "country": "Australia",
    "active": "1999–present",
    "type": "band",
    "bio": "Landed right alongside The Strokes and The White Stripes in the early-2000s garage rock revival wave, Australia's loudest contribution to it. Frontman Craig Nicholls's erratic live performances, later linked to Asperger's syndrome, became as talked-about as the band's records.",
    "albums": [
      "Highly Evolved (2002)",
      "Winning Days (2004)"
    ],
    "achievements": [
      "Highly Evolved reached the UK and Australian top 10",
      "NME Award nominee, Best New Band",
      "One of the earliest acts grouped into the early-2000s garage rock revival alongside The Strokes"
    ],
    "tags": [
      "garage-rock-revival"
    ]
  },
  {
    "slug": "jet",
    "name": "Jet",
    "era": "00s",
    "genre": "Garage Rock Revival",
    "country": "Australia",
    "active": "2003–present",
    "type": "band",
    "bio": "“Are You Gonna Be My Girl” became one of the revival era's most inescapable riffs, largely through sheer commercial ubiquity in ads and trailers. \"Are You Gonna Be My Girl\" became ubiquitous through licensing to Apple's iPod Nano campaign and numerous film trailers.",
    "albums": [
      "Get Born (2003)",
      "Shine On (2006)"
    ],
    "achievements": [
      "ARIA Award for Best Group, 2004",
      "Get Born is certified platinum in the US",
      "One of the most licensed rock singles of the mid-2000s"
    ],
    "tags": [
      "garage-rock-revival"
    ]
  },
  {
    "slug": "wolfmother",
    "name": "Wolfmother",
    "era": "00s",
    "genre": "Hard Rock Revival",
    "country": "Australia",
    "active": "2004–present",
    "type": "band",
    "bio": "Sabbath riffs and Zeppelin howls revived almost wholesale for a mid-2000s audience that had mostly forgotten what real hard rock sounded like. Frontman Andrew Stockdale later continued the band under the same name through several complete lineup changes.",
    "albums": [
      "Wolfmother (2005)",
      "Cosmic Egg (2009)"
    ],
    "achievements": [
      "Grammy Award for Best Hard Rock Performance, 2007 (\"Woman\")",
      "ARIA Award for Best Group, 2006",
      "Self-titled debut certified platinum in the US"
    ],
    "tags": [
      "hard-rock",
      "stoner-rock"
    ]
  },
  {
    "slug": "tame-impala",
    "name": "Tame Impala",
    "era": "10s",
    "genre": "Psychedelic Rock",
    "country": "Australia",
    "active": "2007–present",
    "type": "solo",
    "bio": "Kevin Parker's one-man psychedelic project turned 60s studio experimentation into some of the 2010s' most influential, festival-headlining rock. Kevin Parker writes, performs and produces almost every element of the project's recordings entirely on his own.",
    "albums": [
      "Currents (2015)",
      "Lonerism (2012)"
    ],
    "achievements": [
      "Grammy nominee, Best Alternative Music Album, twice",
      "ARIA Award for Album of the Year, 2015 (Currents)",
      "Headlined Coachella, 2019"
    ],
    "tags": [
      "psychedelic-rock",
      "modern-alt-rock"
    ]
  },
  {
    "slug": "courtney-barnett",
    "name": "Courtney Barnett",
    "era": "10s",
    "genre": "Indie Rock",
    "country": "Australia",
    "active": "2013–present",
    "type": "solo",
    "bio": "Deadpan, hyper-detailed observational lyrics over loose, garage-indebted guitar rock made her one of the decade's sharpest new songwriting voices. Runs her own independent label, Milk! Records, releasing her own music alongside other Australian artists.",
    "albums": [
      "Sometimes I Sit and Think, and Sometimes I Just Sit (2015)",
      "Tell Me How You Really Feel (2018)"
    ],
    "achievements": [
      "Grammy nominee, Best New Artist, 2016",
      "ARIA Award for Best Female Artist, multiple years",
      "Sometimes I Sit and Think was shortlisted for the Australian Music Prize"
    ],
    "tags": [
      "indie-rock"
    ]
  },
  {
    "slug": "crowded-house",
    "name": "Crowded House",
    "era": "80s",
    "genre": "Alternative Rock",
    "country": "New Zealand",
    "active": "1985–present",
    "type": "band",
    "bio": "Neil Finn's effortless pop songwriting instincts made this trans-Tasman band one of the era's most reliable hitmakers without ever chasing trends. Split for over a decade before reforming in 2006, and has continued releasing new music with rotating lineups since.",
    "albums": [
      "Woodface (1991)",
      "Together Alone (1993)"
    ],
    "achievements": [
      "ARIA Hall of Fame inductee, 2016",
      "Grammy nominee, Best New Artist, 1987",
      "Estimated 12 million records sold worldwide"
    ],
    "tags": [
      "alternative-rock"
    ]
  },
  {
    "slug": "the-naked-and-famous",
    "name": "The Naked and Famous",
    "era": "10s",
    "genre": "Modern Alt Rock",
    "country": "New Zealand",
    "active": "2008–present",
    "type": "band",
    "bio": "Synth-heavy modern alt rock that broke internationally on the strength of “Young Blood” at the start of the 2010s. \"Young Blood\" became one of the most-played alternative radio singles of 2011 in both the UK and US.",
    "albums": [
      "Passive Me, Aggressive You (2010)",
      "In Rolling Waves (2013)"
    ],
    "achievements": [
      "Passive Me, Aggressive You reached No. 1 on the New Zealand Albums Chart",
      "\"Young Blood\" topped the Billboard Alternative Songs chart",
      "One of New Zealand's biggest rock exports of the 2010s"
    ],
    "tags": [
      "modern-alt-rock"
    ]
  },
  {
    "slug": "thin-lizzy",
    "name": "Thin Lizzy",
    "era": "70s",
    "genre": "Hard Rock",
    "country": "Ireland",
    "active": "1969–1984",
    "type": "band",
    "bio": "Phil Lynott's twin-guitar-harmony sound and storytelling lyrics made “The Boys Are Back in Town” a hard rock standard that's outlived the band by decades. Frontman Phil Lynott died in 1986 from complications related to drug and alcohol addiction, at just 36.",
    "albums": [
      "Jailbreak (1976)",
      "Live and Dangerous (1978)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame nominee",
      "A statue of Phil Lynott stands on Dublin's Harry Street",
      "Live and Dangerous is regularly ranked among the greatest live albums ever made"
    ],
    "tags": [
      "hard-rock"
    ]
  },
  {
    "slug": "my-bloody-valentine",
    "name": "My Bloody Valentine",
    "era": "80s",
    "genre": "Shoegaze",
    "country": "Ireland",
    "active": "1983–present",
    "type": "band",
    "bio": "Loveless basically invented shoegaze's wall-of-sound template — layered, detuned guitar noise treated as its own kind of melody. Loveless reportedly cost so much and took so long to make that it nearly bankrupted their label, Creation Records.",
    "albums": [
      "Loveless (1991)",
      "Isn't Anything (1988)"
    ],
    "achievements": [
      "Loveless is consistently ranked among the greatest albums of the 1990s",
      "Widely credited as the record that defined shoegaze's sound",
      "NME's Album of the Year, 1991"
    ],
    "tags": [
      "shoegaze"
    ]
  },
  {
    "slug": "the-cranberries",
    "name": "The Cranberries",
    "era": "90s",
    "genre": "Alternative Rock",
    "country": "Ireland",
    "active": "1989–2019",
    "type": "band",
    "bio": "Dolores O'Riordan's yodel-inflected vocals over jangly alternative rock guitars made “Zombie” and “Linger” inescapable 90s radio staples. Singer Dolores O'Riordan died suddenly in 2018, midway through what would have been the band's final album, In the End.",
    "albums": [
      "Everybody Else Is Doing It, So Why Can't We? (1993)",
      "No Need to Argue (1994)"
    ],
    "achievements": [
      "Estimated 40 million records sold worldwide",
      "\"Zombie\" has over a billion YouTube views",
      "Grammy nominee, Best Alternative Music Performance"
    ],
    "tags": [
      "alternative-rock"
    ]
  },
  {
    "slug": "inhaler",
    "name": "Inhaler",
    "era": "10s",
    "genre": "Modern Alt Rock",
    "country": "Ireland",
    "active": "2017–present",
    "type": "band",
    "bio": "Part of a new wave of Irish and UK guitar bands drawing directly on U2 and Joy Division's post-punk-indebted arena rock. Frontman Elijah Hewson is the son of U2's Bono, a lineage the band has openly addressed rather than avoided.",
    "albums": [
      "It Won't Always Be Like This (2021)",
      "Cuts & Bruises (2021)"
    ],
    "achievements": [
      "It Won't Always Be Like This debuted at No. 1 on the UK and Irish Albums Charts",
      "BBC Sound of 2020 longlist inclusion",
      "One of the most prominent Irish guitar bands to emerge in the late 2010s"
    ],
    "tags": [
      "modern-alt-rock"
    ]
  },
  {
    "slug": "kraftwerk",
    "name": "Kraftwerk",
    "era": "70s",
    "genre": "Krautrock",
    "country": "Germany",
    "active": "1970–present",
    "type": "band",
    "bio": "Started as an experimental rock band before going almost entirely electronic — their rigid, robotic rhythms rewired the DNA of everything from post-punk to hip-hop. Their custom-built electronic instruments and robotic stage presence became as influential visually as their music was sonically.",
    "albums": [
      "Trans-Europe Express (1977)",
      "Autobahn (1974)",
      "Computer World (1981)"
    ],
    "achievements": [
      "Grammy Lifetime Achievement Award, 2014",
      "Widely credited as a foundational influence on hip-hop, techno and synth-pop",
      "Rock and Roll Hall of Fame nominee"
    ],
    "tags": [
      "krautrock"
    ]
  },
  {
    "slug": "can",
    "name": "Can",
    "era": "70s",
    "genre": "Krautrock",
    "country": "Germany",
    "active": "1968–1979",
    "type": "band",
    "bio": "Hypnotic, groove-locked improvisation that became one of krautrock's most sampled and cited influences on post-punk, indie and electronic music alike. Bassist Holger Czukay's tape-editing techniques, borrowed from his studies under composer Karlheinz Stockhausen, shaped the band's studio approach.",
    "albums": [
      "Tago Mago (1971)",
      "Ege Bamyasi (1972)"
    ],
    "achievements": [
      "Tago Mago is consistently ranked among the most influential experimental rock albums ever made",
      "Widely cited as a direct influence on post-punk, Radiohead and LCD Soundsystem",
      "Echo Award for lifetime achievement in German music"
    ],
    "tags": [
      "krautrock"
    ]
  },
  {
    "slug": "neu",
    "name": "Neu!",
    "era": "70s",
    "genre": "Krautrock",
    "country": "Germany",
    "active": "1971–1975",
    "type": "band",
    "bio": "Invented the relentless, motorik drumbeat that became krautrock's signature and a direct influence on Bowie, Radiohead and countless others. Klaus Dinger and Michael Rother formed the band after both leaving Kraftwerk's early lineup.",
    "albums": [
      "Neu! (1972)",
      "Neu! 2 (1973)"
    ],
    "achievements": [
      "The \"motorik\" beat they invented remains a standard term in rock criticism",
      "Cited directly by David Bowie, Radiohead and Sonic Youth as an influence",
      "Neu! 75 is frequently ranked among krautrock's essential records"
    ],
    "tags": [
      "krautrock"
    ]
  },
  {
    "slug": "scorpions",
    "name": "Scorpions",
    "era": "70s",
    "genre": "Heavy Metal",
    "country": "Germany",
    "active": "1965–present",
    "type": "band",
    "bio": "Germany's biggest hard rock export, and “Wind of Change” became an unlikely anthem for the end of the Cold War. \"Wind of Change\" became one of the best-selling singles by a German band and an unofficial anthem of German reunification.",
    "albums": [
      "Blackout (1982)",
      "Love at First Sting (1984)"
    ],
    "achievements": [
      "Estimated 100+ million records sold worldwide",
      "One of the best-selling German rock acts of all time",
      "Performed at the first major Western rock concert in Moscow, 1988"
    ],
    "tags": [
      "heavy-metal",
      "hard-rock"
    ]
  },
  {
    "slug": "rammstein",
    "name": "Rammstein",
    "era": "90s",
    "genre": "Industrial Rock",
    "country": "Germany",
    "active": "1994–present",
    "type": "band",
    "bio": "Pyrotechnic-heavy industrial rock, sung entirely in German, that became one of the biggest non-English-language rock exports of the modern era. Known for elaborate pyrotechnic stage shows that have occasionally set off real fire alarms and safety investigations at venues.",
    "albums": [
      "Mutter (2001)",
      "Herzeleid (1995)"
    ],
    "achievements": [
      "Grammy nominee, Best Metal Performance",
      "Mutter is certified multi-platinum across several European countries",
      "One of the best-selling non-English-language rock acts in history"
    ],
    "tags": [
      "industrial-rock"
    ]
  },
  {
    "slug": "tokio-hotel",
    "name": "Tokio Hotel",
    "era": "00s",
    "genre": "Modern Alt Rock",
    "country": "Germany",
    "active": "2001–present",
    "type": "band",
    "bio": "Teenage German rockers who became a genuine pan-European pop-rock phenomenon in the mid-2000s. Twin brothers Bill and Tom Kaulitz have led the band since their early teens, becoming a major German pop-culture phenomenon.",
    "albums": [
      "Scream (2007)",
      "Zimmer 483 (2007)"
    ],
    "achievements": [
      "Multiple ECHO Awards, Germany's top music honor",
      "Scream reached No. 1 on the German album charts",
      "Sold over 10 million records worldwide"
    ],
    "tags": [
      "modern-alt-rock"
    ]
  },
  {
    "slug": "the-hives",
    "name": "The Hives",
    "era": "00s",
    "genre": "Garage Rock Revival",
    "country": "Sweden",
    "active": "1993–present",
    "type": "band",
    "bio": "Matching suits and a manic live show made this Swedish band one of the garage rock revival's most purely fun acts. Perform in matching black-and-white suits, part of a deliberately theatrical stage persona built around fictional manager \"Randy Fitzsimmons.\"",
    "albums": [
      "Veni Vidi Vicious (2000)",
      "Tyrannosaurus Hives (2004)"
    ],
    "achievements": [
      "Grammis Award (Swedish Grammy) winner, multiple categories",
      "Veni Vidi Vicious is regularly cited among the essential garage rock revival records",
      "NME Award nominee"
    ],
    "tags": [
      "garage-rock-revival"
    ]
  },
  {
    "slug": "ghost",
    "name": "Ghost",
    "era": "10s",
    "genre": "Doom Metal",
    "country": "Sweden",
    "active": "2006–present",
    "type": "band",
    "bio": "Anonymous, robe-wearing occult theatrics wrapped around surprisingly melodic, almost pop-structured heavy metal songwriting. Frontman Tobias Forge performed anonymously behind the persona \"Papa Emeritus\" for years before a lawsuit from former bandmates forced his identity into the open.",
    "albums": [
      "Meliora (2015)",
      "Prequelle (2018)"
    ],
    "achievements": [
      "Grammy Award for Best Metal Performance, 2016 (\"Cirice\")",
      "Prequelle reached the Billboard 200 top 3",
      "Grammis Award for Best Hard Rock/Metal, multiple years"
    ],
    "tags": [
      "doom-metal",
      "heavy-metal"
    ]
  },
  {
    "slug": "in-flames",
    "name": "In Flames",
    "era": "90s",
    "genre": "Death Metal",
    "country": "Sweden",
    "active": "1990–present",
    "type": "band",
    "bio": "One of the founding bands of the melodic death metal sound that came to be known as the Gothenburg scene. Widely credited alongside At the Gates and Dark Tranquillity as one of the founders of the Gothenburg melodic death metal sound.",
    "albums": [
      "Colony (1999)",
      "Clayman (2000)"
    ],
    "achievements": [
      "Grammis Award for Best Hard Rock/Metal, multiple years",
      "One of the most commercially successful melodic death metal bands globally",
      "Colony is regularly cited as a genre-defining record"
    ],
    "tags": [
      "death-metal"
    ]
  },
  {
    "slug": "opeth",
    "name": "Opeth",
    "era": "90s",
    "genre": "Death Metal",
    "country": "Sweden",
    "active": "1989–present",
    "type": "band",
    "bio": "Blended death growls with acoustic, jazz-inflected prog passages inside the same songs, often the same minute of music. Mikael Åkerfeldt's decision to move fully into progressive rock territory on 2011's Heritage divided longtime metal fans.",
    "albums": [
      "Blackwater Park (2001)",
      "Ghost Reveries (2005)"
    ],
    "achievements": [
      "Grammis Award for Best Hard Rock/Metal",
      "Blackwater Park is regularly ranked among the greatest progressive metal albums ever made",
      "Regular headliner at major European metal festivals"
    ],
    "tags": [
      "death-metal",
      "prog-rock"
    ]
  },
  {
    "slug": "refused",
    "name": "Refused",
    "era": "90s",
    "genre": "Post-Hardcore",
    "country": "Sweden",
    "active": "1991–present",
    "type": "band",
    "bio": "The Shape of Punk to Come fused hardcore, jazz and electronic experimentation into a record that took years to be recognized as a landmark. Broke up the same year The Shape of Punk to Come was released, only to see the record's reputation grow enormously in the years after.",
    "albums": [
      "The Shape of Punk to Come (1998)",
      "Songs to Fan the Flames of Discontent (1996)"
    ],
    "achievements": [
      "The Shape of Punk to Come is now widely regarded as a landmark hardcore record",
      "Reunited for a heavily anticipated 2012 tour over a decade after breaking up",
      "Cited as a direct influence on the post-hardcore and metalcore scenes of the 2000s"
    ],
    "tags": [
      "post-hardcore",
      "hardcore-punk"
    ]
  },
  {
    "slug": "mando-diao",
    "name": "Mando Diao",
    "era": "00s",
    "genre": "Garage Rock Revival",
    "country": "Sweden",
    "active": "1999–present",
    "type": "band",
    "bio": "Swedish garage rock revivalists who became substantially bigger in continental Europe than they ever did in the U.S. Achieved substantially greater commercial success across continental Europe than in the English-speaking rock press.",
    "albums": [
      "Bring 'em In (2002)",
      "Hurricane Bar (2004)"
    ],
    "achievements": [
      "Multiple Grammis Award nominations",
      "Several No. 1 albums on the Swedish charts",
      "One of Sweden's most consistently touring rock exports of the 2000s"
    ],
    "tags": [
      "garage-rock-revival"
    ]
  },
  {
    "slug": "meshuggah",
    "name": "Meshuggah",
    "era": "90s",
    "genre": "Death Metal",
    "country": "Sweden",
    "active": "1987–present",
    "type": "band",
    "bio": "Polyrhythmic, downtuned technical extremity that essentially invented the djent subgenre almost by itself. Their extreme rhythmic complexity gave rise to an entire metal subgenre, djent, named after the guitar chugging sound they popularized.",
    "albums": [
      "Destroy Erase Improve (1995)",
      "Nothing (2002)"
    ],
    "achievements": [
      "Grammis Award for Best Hard Rock/Metal Album",
      "Widely credited as the originators of the djent subgenre",
      "Cited as a direct influence by Tool, Periphery and countless technical metal bands"
    ],
    "tags": [
      "death-metal"
    ]
  },
  {
    "slug": "mayhem",
    "name": "Mayhem",
    "era": "80s",
    "genre": "Black Metal",
    "country": "Norway",
    "active": "1984–present",
    "type": "band",
    "bio": "At the violent center of the early-90s Norwegian black metal scene — church burnings and a band member's death became as notorious as the music itself. Guitarist Euronymous was murdered by former bandmate Varg Vikernes in 1993, an event that became central to black metal's notorious early history.",
    "albums": [
      "De Mysteriis Dom Sathanas (1994)",
      "Ordo Ad Chao (2007)"
    ],
    "achievements": [
      "De Mysteriis Dom Sathanas is widely regarded as one of black metal's most essential albums",
      "Widely credited as pioneers of the Norwegian black metal scene",
      "Subject of the 2018 biographical film Lords of Chaos"
    ],
    "tags": [
      "black-metal"
    ]
  },
  {
    "slug": "darkthrone",
    "name": "Darkthrone",
    "era": "80s",
    "genre": "Black Metal",
    "country": "Norway",
    "active": "1986–present",
    "type": "band",
    "bio": "Transilvanian Hunger's raw, lo-fi production became a defining aesthetic reference point for black metal as a genre. Deliberately rejected major-label offers and modern production values, staying committed to a raw lo-fi sound across their entire catalogue.",
    "albums": [
      "Transilvanian Hunger (1994)",
      "A Blaze in the Northern Sky (1992)"
    ],
    "achievements": [
      "Transilvanian Hunger is widely cited as a defining black metal aesthetic statement",
      "Remained independent and self-produced across a four-decade career",
      "Cited as a major influence on the entire second wave of black metal"
    ],
    "tags": [
      "black-metal"
    ]
  },
  {
    "slug": "a-ha",
    "name": "a-ha",
    "era": "80s",
    "genre": "New Wave",
    "country": "Norway",
    "active": "1982–present",
    "type": "band",
    "bio": "“Take On Me” and its animated video made this Norwegian trio one of new wave's biggest global one-song phenomena — the rest of their catalogue is deeper than the hit suggests. The stop-motion-and-live-action video for \"Take On Me\" won six MTV Video Music Awards in 1986.",
    "albums": [
      "Hunting High and Low (1985)",
      "Scoundrel Days (1986)"
    ],
    "achievements": [
      "\"Take On Me\" reached No. 1 on the Billboard Hot 100, 1985",
      "MTV Video Music Award winner, 6 categories, 1986",
      "Estimated 50 million records sold worldwide"
    ],
    "tags": [
      "new-wave"
    ]
  },
  {
    "slug": "kvelertak",
    "name": "Kvelertak",
    "era": "00s",
    "genre": "Black Metal",
    "country": "Norway",
    "active": "2007–present",
    "type": "band",
    "bio": "Black metal's ferocity fused with classic hard rock songcraft, sung entirely in Norwegian, and still landing with international festival crowds. Sing entirely in Norwegian while still drawing large international festival crowds outside Scandinavia.",
    "albums": [
      "Kvelertak (2010)",
      "Meir (2013)"
    ],
    "achievements": [
      "Spellemannprisen (Norwegian Grammy) winner, Best Metal Album",
      "Self-titled debut widely praised by both metal and hard rock press",
      "Regularly toured as support for Metallica and Mastodon"
    ],
    "tags": [
      "black-metal",
      "hard-rock"
    ]
  },
  {
    "slug": "him",
    "name": "HIM",
    "era": "90s",
    "genre": "Gothic Rock",
    "country": "Finland",
    "active": "1991–2017",
    "type": "band",
    "bio": "Coined their own genre tag, “love metal,” for a sound that mixed goth rock atmosphere with straightforward hard rock hooks. Coined the term \"love metal\" to describe their own sound, using a heart-and-cross \"heartagram\" logo as the band's visual brand.",
    "albums": [
      "Razorblade Romance (2000)",
      "Deep Shadows and Brilliant Highlights (2001)"
    ],
    "achievements": [
      "Razorblade Romance reached No. 1 in Finland",
      "First Finnish rock act to receive a US major-label deal in the modern era",
      "Multiple Emma Awards, Finland's national music honor"
    ],
    "tags": [
      "gothic-rock"
    ]
  },
  {
    "slug": "nightwish",
    "name": "Nightwish",
    "era": "90s",
    "genre": "Heavy Metal",
    "country": "Finland",
    "active": "1996–present",
    "type": "band",
    "bio": "Operatic vocals over symphonic, orchestra-backed metal made them one of Europe's biggest metal exports of the 2000s. Has cycled through several lead vocalists over its history, each bringing a distinct operatic or rock-oriented style to the band's sound.",
    "albums": [
      "Once (2004)",
      "Wishmaster (2000)"
    ],
    "achievements": [
      "Multiple Emma Awards, Finland's national music honor",
      "Once reached No. 1 on the Finnish albums chart",
      "One of the best-selling symphonic metal bands in the world"
    ],
    "tags": [
      "heavy-metal"
    ]
  },
  {
    "slug": "mew",
    "name": "Mew",
    "era": "90s",
    "genre": "Dream Pop",
    "country": "Denmark",
    "active": "1994–present",
    "type": "band",
    "bio": "Ethereal, prog-tinged dream pop that built a devoted following well beyond Denmark's borders without ever chasing an obvious hit. Built a devoted following through word-of-mouth and constant touring rather than radio hits.",
    "albums": [
      "Frengers (2003)",
      "And the Glass Handed Kites (2005)"
    ],
    "achievements": [
      "Danish Music Award for Best Danish Album",
      "Frengers gained a cult following well beyond Denmark's borders",
      "Regularly cited by prog and dream pop fans as an underrated influence"
    ],
    "tags": [
      "dream-pop"
    ]
  },
  {
    "slug": "volbeat",
    "name": "Volbeat",
    "era": "00s",
    "genre": "Heavy Metal",
    "country": "Denmark",
    "active": "2001–present",
    "type": "band",
    "bio": "Rockabilly swagger bolted onto thrash-adjacent metal riffs — a genuinely odd combination that became a huge European arena draw. Frontman Michael Poulsen's earlier band, Dominus, was a straightforward death metal act before he pivoted to Volbeat's rockabilly-metal hybrid.",
    "albums": [
      "Beyond Hell/Above Heaven (2010)",
      "Rock the Rebel/Metal the Devil (2007)"
    ],
    "achievements": [
      "Danish Music Award for Best Danish Live Act",
      "Beyond Hell/Above Heaven reached No. 1 in Denmark",
      "One of Europe's biggest arena-touring metal acts of the 2010s"
    ],
    "tags": [
      "heavy-metal"
    ]
  },
  {
    "slug": "sigur-ros",
    "name": "Sigur Rós",
    "era": "90s",
    "genre": "Post-Rock",
    "country": "Iceland",
    "active": "1994–present",
    "type": "band",
    "bio": "Bowed guitars and a partly invented language turned post-rock's instrumental swells into something closer to devotional music. Recorded much of their catalogue in a converted swimming pool in rural Iceland that they turned into a studio.",
    "albums": [
      "Ágætis byrjun (1999)",
      "( ) (2002)"
    ],
    "achievements": [
      "Icelandic Music Award winner, multiple years",
      "Ágætis byrjun is widely regarded as one of post-rock's essential records",
      "Scored music for numerous major films and the BBC's Planet Earth II"
    ],
    "tags": [
      "post-rock"
    ]
  },
  {
    "slug": "of-monsters-and-men",
    "name": "Of Monsters and Men",
    "era": "10s",
    "genre": "Indie Folk",
    "country": "Iceland",
    "active": "2010–present",
    "type": "band",
    "bio": "Anthemic, horn-heavy indie folk that turned “Little Talks” into one of the decade's biggest folk-rock crossover radio hits. Won Iceland's national Músíktilraunir band competition in 2010, which directly launched their international career.",
    "albums": [
      "My Head Is an Animal (2011)",
      "Beneath the Skin (2015)"
    ],
    "achievements": [
      "\"Little Talks\" reached No. 1 on the Billboard Alternative Songs chart",
      "My Head Is an Animal certified platinum in the US",
      "Grammy nominee for packaging design"
    ],
    "tags": [
      "indie-folk"
    ]
  },
  {
    "slug": "golden-earring",
    "name": "Golden Earring",
    "era": "60s",
    "genre": "Hard Rock",
    "country": "Netherlands",
    "active": "1961–2021",
    "type": "band",
    "bio": "The Netherlands' longest-running rock act, best known internationally for the hard rock staple “Radar Love.” Active in some form for six decades, making them one of the longest-running rock bands from continental Europe.",
    "albums": [
      "Moontan (1973)",
      "Switch (1975)"
    ],
    "achievements": [
      "Edison Award, the Dutch music industry's top honor, multiple times",
      "\"Radar Love\" is a classic-rock radio staple across Europe and the US",
      "Sold over 25 million records worldwide"
    ],
    "tags": [
      "hard-rock"
    ]
  },
  {
    "slug": "shocking-blue",
    "name": "Shocking Blue",
    "era": "60s",
    "genre": "Garage Rock",
    "country": "Netherlands",
    "active": "1967–1975",
    "type": "band",
    "bio": "“Venus” became a global No. 1 hit, one of the biggest chart successes for any Dutch rock band before or since. \"Venus\" was later covered by Bananarama in 1986, itself becoming a second global hit.",
    "albums": [
      "At Home (1969)",
      "Scorpio's Dance (1970)"
    ],
    "achievements": [
      "\"Venus\" reached No. 1 on the Billboard Hot 100, 1970",
      "First Dutch band to top the US charts",
      "Edison Award winner"
    ],
    "tags": [
      "garage-rock"
    ]
  },
  {
    "slug": "focus",
    "name": "Focus",
    "era": "70s",
    "genre": "Prog Rock",
    "country": "Netherlands",
    "active": "1969–present",
    "type": "band",
    "bio": "Yodeling vocals and virtuoso guitar work on “Hocus Pocus” made this Dutch prog band an unlikely international hit act. Guitarist Jan Akkerman was voted the world's best guitarist in a 1973 Melody Maker readers' poll, ahead of Eric Clapton and Jimmy Page.",
    "albums": [
      "Moving Waves (1971)",
      "Focus 3 (1972)"
    ],
    "achievements": [
      "\"Hocus Pocus\" reached the Billboard Hot 100 top 10, 1973",
      "Edison Award winner",
      "One of the few Dutch prog acts to break through internationally"
    ],
    "tags": [
      "prog-rock"
    ]
  },
  {
    "slug": "phoenix",
    "name": "Phoenix",
    "era": "00s",
    "genre": "Indie Rock",
    "country": "France",
    "active": "1999–present",
    "type": "band",
    "bio": "Glossy, hook-forward indie rock that turned Wolfgang Amadeus Phoenix into a genuine festival-headlining breakthrough abroad. Frontman Thomas Mars is married to filmmaker Sofia Coppola, who has featured the band's music in several of her films.",
    "albums": [
      "Wolfgang Amadeus Phoenix (2009)",
      "Bankrupt! (2013)"
    ],
    "achievements": [
      "Grammy Award for Best Alternative Music Album, 2010",
      "Wolfgang Amadeus Phoenix reached the Billboard 200 top 40",
      "Victoires de la Musique Award, France's top music honor"
    ],
    "tags": [
      "indie-rock"
    ]
  },
  {
    "slug": "gojira",
    "name": "Gojira",
    "era": "00s",
    "genre": "Death Metal",
    "country": "France",
    "active": "1996–present",
    "type": "band",
    "bio": "Environmentally themed technical death metal precise enough to become one of modern metal's most critically respected bands. Environmental and animal-rights themes run through nearly every album, tied to frontman Joe Duplantier's own activism.",
    "albums": [
      "L'Enfant Sauvage (2012)",
      "Magma (2016)"
    ],
    "achievements": [
      "Grammy nominee, Best Metal Performance, multiple times",
      "Performed at the 2024 Paris Olympics opening ceremony",
      "Widely regarded as modern death metal's most critically respected band"
    ],
    "tags": [
      "death-metal"
    ]
  },
  {
    "slug": "magma",
    "name": "Magma",
    "era": "70s",
    "genre": "Prog Rock",
    "country": "France",
    "active": "1969–present",
    "type": "band",
    "bio": "Invented their own constructed language, Kobaïan, to sing over a genre they also basically invented — a jazz-classical-metal hybrid called zeuhl. Founder Christian Vander has continued leading various incarnations of the band across more than five decades.",
    "albums": [
      "Mekanïk Destruktïw Kommandöh (1973)",
      "Köhntarkösz (1974)"
    ],
    "achievements": [
      "Widely credited as the sole originators of the zeuhl genre",
      "Académie Charles Cros award for French musical heritage",
      "Cited as an influence by King Crimson-adjacent prog and jazz-fusion artists alike"
    ],
    "tags": [
      "prog-rock"
    ]
  },
  {
    "slug": "heroes-del-silencio",
    "name": "Héroes del Silencio",
    "era": "80s",
    "genre": "Alternative Rock",
    "country": "Spain",
    "active": "1984–1996",
    "type": "band",
    "bio": "Spain's biggest rock export of the era, blending post-punk atmosphere with arena-ready alternative rock hooks sung entirely in Spanish. Their 2007 reunion tour became one of the best-attended concert runs in Spanish rock history.",
    "albums": [
      "Senderos de Traición (1990)",
      "El Espíritu del Vino (1993)"
    ],
    "achievements": [
      "Widely regarded as Spain's most commercially successful rock band",
      "Senderos de Traición is certified multi-platinum in Spain",
      "Latin Grammy nominee catalogue honoree"
    ],
    "tags": [
      "alternative-rock"
    ]
  },
  {
    "slug": "maneskin",
    "name": "Måneskin",
    "era": "10s",
    "genre": "Glam Rock",
    "country": "Italy",
    "active": "2016–present",
    "type": "band",
    "bio": "Won Eurovision in 2021 and rode it into an improbable global rock revival moment, glam swagger and all, for a genre pop radio had mostly abandoned. Formed as street performers in Rome before entering Italy's X Factor in 2017, then winning Eurovision in 2021.",
    "albums": [
      "Teatro d'ira Vol. I (2021)",
      "Rush! (2023)"
    ],
    "achievements": [
      "Eurovision Song Contest winner, 2021",
      "First rock act since Rammstein to reach the Billboard Hot 100 top 20 with a non-English original single (\"Zitti e Buoni\")",
      "Multiple Italian Music Award wins"
    ],
    "tags": [
      "glam-rock",
      "hard-rock"
    ]
  },
  {
    "slug": "x-japan",
    "name": "X Japan",
    "era": "80s",
    "genre": "Heavy Metal",
    "country": "Japan",
    "active": "1982–present",
    "type": "band",
    "bio": "Pioneered the visual kei movement — elaborate makeup and costuming fused with speed-metal intensity — and became one of Japan's biggest rock acts ever. Drummer and leader Yoshiki has continued the band through the 1998 death of guitarist hide and periods of hiatus.",
    "albums": [
      "Blue Blood (1989)",
      "Jealousy (1991)"
    ],
    "achievements": [
      "Best-selling act to emerge from Japan's visual kei movement",
      "Multiple Japan Gold Disc Awards",
      "Headlined the first Japanese rock concert at Madison Square Garden, 2014"
    ],
    "tags": [
      "heavy-metal",
      "glam-rock"
    ]
  },
  {
    "slug": "the-yellow-monkey",
    "name": "The Yellow Monkey",
    "era": "90s",
    "genre": "Glam Rock",
    "country": "Japan",
    "active": "1988–present",
    "type": "band",
    "bio": "Bowie-indebted glam rock theatrics that made them one of 90s Japan's most consistently popular rock exports domestically. Reunited in 2016 after a decade-long hiatus, drawing some of the largest domestic Japanese rock crowds of that era.",
    "albums": [
      "Sicks (1997)",
      "Punch Drunkard'z High (1996)"
    ],
    "achievements": [
      "Multiple Japan Gold Disc Award wins",
      "Sicks reached No. 1 on Japan's Oricon albums chart",
      "One of Japan's most consistently popular domestic rock exports of the 1990s"
    ],
    "tags": [
      "glam-rock"
    ]
  },
  {
    "slug": "guitar-wolf",
    "name": "Guitar Wolf",
    "era": "90s",
    "genre": "Garage Rock",
    "country": "Japan",
    "active": "1987–present",
    "type": "band",
    "bio": "Deliberately overdriven, blown-out garage punk played at maximum distortion — self-described “jet rock 'n' roll.” Frontman Seiji has led the band under the same leather-jacket persona since the late 1980s, with almost no lineup changes to the core sound.",
    "albums": [
      "Jet Generation (1999)",
      "Wild Zero soundtrack (1999)"
    ],
    "achievements": [
      "Starred in the cult film Wild Zero, 1999",
      "Built a devoted international following through relentless touring outside Japan",
      "Widely cited as a key influence on the garage punk revival scene"
    ],
    "tags": [
      "garage-rock",
      "punk-rock"
    ]
  },
  {
    "slug": "boris",
    "name": "Boris",
    "era": "90s",
    "genre": "Doom Metal",
    "country": "Japan",
    "active": "1992–present",
    "type": "band",
    "bio": "Genre-hopping between crushing doom drone and shoegaze-pop within the same catalogue, sometimes the same album. Named themselves after a song by the drone band Melvins, an early influence on their own sound.",
    "albums": [
      "Pink (2005)",
      "Flood (2000)"
    ],
    "achievements": [
      "Pink appeared on numerous best-of-2005 metal and rock critics' lists",
      "Collaborated with Sunn O))) and Merzbow among others",
      "Widely credited as one of the most genre-defying acts in modern heavy music"
    ],
    "tags": [
      "doom-metal",
      "stoner-rock"
    ]
  },
  {
    "slug": "babymetal",
    "name": "BABYMETAL",
    "era": "10s",
    "genre": "Heavy Metal",
    "country": "Japan",
    "active": "2010–present",
    "type": "band",
    "bio": "Idol-pop vocals over genuinely punishing metal instrumentation — an odd hybrid that built a surprisingly large international metal fanbase. Originated as a sub-unit of a larger Japanese idol group before becoming a standalone act with its own dedicated metal fanbase abroad.",
    "albums": [
      "Babymetal (2014)",
      "Metal Resistance (2016)"
    ],
    "achievements": [
      "First Japanese act to headline a UK arena tour in the genre",
      "Reached the Billboard 200 top 40, unusually high for a Japanese act",
      "Regularly toured alongside major Western metal bands"
    ],
    "tags": [
      "heavy-metal"
    ]
  },
  {
    "slug": "sepultura",
    "name": "Sepultura",
    "era": "80s",
    "genre": "Thrash Metal",
    "country": "Brazil",
    "active": "1984–present",
    "type": "band",
    "bio": "Brazil's biggest metal export, and Roots fused thrash metal with Indigenous Brazilian percussion to genuinely original effect. Founding brothers Max and Igor Cavalera later split from the band in the late 1990s amid a bitter internal dispute.",
    "albums": [
      "Roots (1996)",
      "Chaos A.D. (1993)"
    ],
    "achievements": [
      "Grammy nominee, Best Metal Performance, multiple times",
      "Roots is widely regarded as a landmark fusion of thrash metal and Indigenous Brazilian music",
      "Latin Grammy Award for Best Rock Album"
    ],
    "tags": [
      "thrash-metal",
      "death-metal"
    ]
  },
  {
    "slug": "os-mutantes",
    "name": "Os Mutantes",
    "era": "60s",
    "genre": "Psychedelic Rock",
    "country": "Brazil",
    "active": "1966–1978",
    "type": "band",
    "bio": "Central to Brazil's Tropicália movement, blending psychedelic rock with Brazilian pop and avant-garde studio experimentation. David Byrne and Kurt Cobain both cited the band as a key influence, helping spark a wider international rediscovery decades later.",
    "albums": [
      "Os Mutantes (1968)",
      "A Divina Comédia ou Ando Meio Desligado (1970)"
    ],
    "achievements": [
      "Central figures of Brazil's Tropicália cultural movement",
      "Reunited in 2006 after nearly three decades apart, playing to new international audiences",
      "Widely cited as a major influence on psychedelic and indie rock revivalists"
    ],
    "tags": [
      "psychedelic-rock"
    ]
  },
  {
    "slug": "soda-stereo",
    "name": "Soda Stereo",
    "era": "80s",
    "genre": "New Wave",
    "country": "Argentina",
    "active": "1982–1997",
    "type": "band",
    "bio": "The single most influential Latin American rock band of the 80s — new wave hooks that defined an entire generation of Spanish-language rock. Frontman Gustavo Cerati died in 2014 after four years in a coma following a stroke suffered onstage in Venezuela.",
    "albums": [
      "Signos (1986)",
      "Canción Animal (1990)"
    ],
    "achievements": [
      "Latin Grammy Lifetime Achievement Award, 2014",
      "Widely regarded as the most influential Latin American rock band of all time",
      "Sold over 7 million records across Latin America"
    ],
    "tags": [
      "new-wave"
    ]
  },
  {
    "slug": "sumo",
    "name": "Sumo",
    "era": "80s",
    "genre": "Post-Punk",
    "country": "Argentina",
    "active": "1981–1987",
    "type": "band",
    "bio": "Italian-Argentine frontman Luca Prodan led one of Argentine rock's most influential post-punk bands despite lasting barely six years. Frontman Luca Prodan died of alcohol-related illness in 1987, shortly before the band's popularity peaked in Argentina.",
    "albums": [
      "Divididos por la Felicidad (1985)",
      "Llegando los Monos (1986)"
    ],
    "achievements": [
      "Widely credited as one of the founding acts of Argentine rock's post-punk wave",
      "Members went on to form the influential Divididos and Las Pelotas",
      "Regularly cited as a key influence on subsequent generations of Argentine rock"
    ],
    "tags": [
      "post-punk"
    ]
  },
  {
    "slug": "cafe-tacvba",
    "name": "Café Tacvba",
    "era": "90s",
    "genre": "Alternative Rock",
    "country": "Mexico",
    "active": "1989–present",
    "type": "band",
    "bio": "Genre-blending Mexican alternative rock that mixed regional folk instrumentation with punk and electronic textures. Blended traditional Mexican folk instrumentation with punk, electronic and alternative rock across a genre-hopping catalogue.",
    "albums": [
      "Re (1994)",
      "Avalancha de Éxitos (1996)"
    ],
    "achievements": [
      "4 Latin Grammy Awards",
      "Grammy Award for Best Latin Rock/Alternative Album, 2003",
      "Widely regarded as one of the most influential Latin American rock bands of the 1990s"
    ],
    "tags": [
      "alternative-rock"
    ]
  },
  {
    "slug": "molotov",
    "name": "Molotov",
    "era": "90s",
    "genre": "Alternative Rock",
    "country": "Mexico",
    "active": "1995–present",
    "type": "band",
    "bio": "Bilingual rap-rock built on deliberately confrontational lyrics — one of the biggest and most controversial Mexican rock exports of the 90s. Their confrontational, sexually explicit lyrics led to censorship controversies and album bans in several Latin American countries.",
    "albums": [
      "¿Dónde Jugarán las Niñas? (1997)",
      "Apocalypshit (1999)"
    ],
    "achievements": [
      "Grammy Award for Best Latin Rock/Alternative Album, 2004",
      "¿Dónde Jugarán las Niñas? is certified multi-platinum across Latin America",
      "Among the most commercially successful Mexican rock bands of the 1990s"
    ],
    "tags": [
      "alternative-rock",
      "nu-metal"
    ]
  },
  {
    "slug": "the-jam",
    "name": "The Jam",
    "era": "70s",
    "genre": "Punk Rock",
    "country": "United Kingdom",
    "active": "1972–1982",
    "type": "band",
    "bio": "Mod revival sharpness inside punk's speed and aggression — Paul Weller's songwriting made them one of the UK's most beloved punk-era bands. Paul Weller disbanded the group at their commercial peak in 1982 to form the soul-influenced Style Council instead.",
    "albums": [
      "All Mod Cons (1978)",
      "Setting Sons (1979)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame nominee",
      "4 UK No. 1 singles",
      "Widely credited as leaders of the late-70s mod revival"
    ],
    "tags": [
      "punk-rock"
    ]
  },
  {
    "slug": "the-stranglers",
    "name": "The Stranglers",
    "era": "70s",
    "genre": "Punk Rock",
    "country": "United Kingdom",
    "active": "1974–present",
    "type": "band",
    "bio": "Punk's aggression with an organ-driven, almost prog musicality underneath it — always slightly apart from the rest of the class of '77. Often excluded from the core punk canon by critics due to their musicianship and organ-driven sound, despite emerging from the same scene.",
    "albums": [
      "Rattus Norvegicus (1977)",
      "No More Heroes (1977)"
    ],
    "achievements": [
      "Rattus Norvegicus reached No. 4 on the UK Albums Chart",
      "One of the best-selling acts from the original UK punk wave",
      "Continued releasing new music for over four decades"
    ],
    "tags": [
      "punk-rock"
    ]
  },
  {
    "slug": "buzzcocks",
    "name": "Buzzcocks",
    "era": "70s",
    "genre": "Punk Rock",
    "country": "United Kingdom",
    "active": "1976–present",
    "type": "band",
    "bio": "Proved punk could carry genuine pop melody without losing its speed or bite — a direct blueprint for pop punk decades later. Pete Shelley's openly bisexual love songs were unusually direct for punk's late-70s scene.",
    "albums": [
      "Another Music in a Different Kitchen (1978)",
      "Love Bites (1978)"
    ],
    "achievements": [
      "Widely credited as a direct blueprint for pop punk decades later",
      "\"Ever Fallen in Love\" remains one of punk's most covered songs",
      "NME's Godlike Genius Award"
    ],
    "tags": [
      "punk-rock"
    ]
  },
  {
    "slug": "wire",
    "name": "Wire",
    "era": "70s",
    "genre": "Post-Punk",
    "country": "United Kingdom",
    "active": "1976–present",
    "type": "band",
    "bio": "Pink Flag compressed art-punk ideas into songs sometimes under a minute long — a direct influence on hardcore and post-punk alike. Pink Flag's songs averaging under two minutes each influenced hardcore punk as directly as it influenced post-punk.",
    "albums": [
      "Pink Flag (1977)",
      "Chairs Missing (1978)"
    ],
    "achievements": [
      "Pink Flag is preserved in numerous punk and post-punk canon lists",
      "Covered by Minor Threat, R.E.M. and Guided by Voices among others",
      "Continued releasing acclaimed new material into the 2020s"
    ],
    "tags": [
      "post-punk"
    ]
  },
  {
    "slug": "gang-of-four",
    "name": "Gang of Four",
    "era": "70s",
    "genre": "Post-Punk",
    "country": "United Kingdom",
    "active": "1976–present",
    "type": "band",
    "bio": "Angular, funk-influenced guitar scratches over openly Marxist lyrics — one of post-punk's most directly political and most sampled bands. Their scratchy, funk-inflected guitar sound was directly sampled and cited by artists from Red Hot Chili Peppers to St. Vincent.",
    "albums": [
      "Entertainment! (1979)",
      "Solid Gold (1981)"
    ],
    "achievements": [
      "Entertainment! is consistently ranked among the greatest post-punk albums ever made",
      "Cited directly as an influence by Franz Ferdinand and Bloc Party",
      "NME ranked Entertainment! among its all-time greatest albums"
    ],
    "tags": [
      "post-punk"
    ]
  },
  {
    "slug": "xtc",
    "name": "XTC",
    "era": "70s",
    "genre": "New Wave",
    "country": "United Kingdom",
    "active": "1972–2005",
    "type": "band",
    "bio": "Nervy, hook-dense new wave songwriting that quietly influenced several generations of British guitar pop despite never becoming huge themselves. Frontman Andy Partridge's crippling stage fright led the band to stop touring entirely after 1982, becoming a studio-only act.",
    "albums": [
      "Drums and Wires (1979)",
      "English Settlement (1982)"
    ],
    "achievements": [
      "Widely cited as an influence on Blur, XTC-indebted Britpop songwriting broadly",
      "Q Magazine's Songwriters of the era honorees",
      "Skylarking (1986) is regularly ranked among the era's best pop-rock records"
    ],
    "tags": [
      "new-wave"
    ]
  },
  {
    "slug": "elvis-costello",
    "name": "Elvis Costello",
    "era": "70s",
    "genre": "New Wave",
    "country": "United Kingdom",
    "active": "1974–present",
    "type": "solo",
    "bio": "Punk's urgency channelled into some of new wave's smartest, most acidic songwriting — a career restless enough to touch country and jazz too. Backed by The Attractions for much of his early career before moving fluidly across country, jazz and orchestral collaborations.",
    "albums": [
      "This Year's Model (1978)",
      "Armed Forces (1979)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2003",
      "Grammy Lifetime Achievement Award nominee catalogue",
      "Ranked among Rolling Stone's Greatest Artists of All Time"
    ],
    "tags": [
      "new-wave",
      "punk-rock"
    ]
  },
  {
    "slug": "echo-and-the-bunnymen",
    "name": "Echo & the Bunnymen",
    "era": "80s",
    "genre": "Post-Punk",
    "country": "United Kingdom",
    "active": "1978–present",
    "type": "band",
    "bio": "Widescreen, reverb-heavy post-punk that helped define Liverpool's early-80s scene alongside a genuine flair for pop melody. Drummer Pete de Freitas died in a 1989 motorcycle accident shortly after briefly leaving and rejoining the band.",
    "albums": [
      "Ocean Rain (1984)",
      "Crocodiles (1980)"
    ],
    "achievements": [
      "Ocean Rain reached the UK Albums Chart top 5",
      "Widely credited as one of Liverpool's defining post-punk bands",
      "NME ranked them among the most influential UK bands of the era"
    ],
    "tags": [
      "post-punk"
    ]
  },
  {
    "slug": "cocteau-twins",
    "name": "Cocteau Twins",
    "era": "80s",
    "genre": "Dream Pop",
    "country": "United Kingdom",
    "active": "1979–1997",
    "type": "band",
    "bio": "Elizabeth Fraser's largely invented, wordless vocal style over shimmering guitar textures basically wrote dream pop's rulebook. Elizabeth Fraser's vocal style was often deliberately non-lexical, prioritizing sound and emotion over legible lyrics.",
    "albums": [
      "Heaven or Las Vegas (1990)",
      "Treasure (1984)"
    ],
    "achievements": [
      "Heaven or Las Vegas is consistently ranked among dream pop's essential records",
      "Cited as a direct influence on Sigur Rós, Beach House and Slowdive",
      "NME's most influential UK acts of the 1980s list honoree"
    ],
    "tags": [
      "dream-pop"
    ]
  },
  {
    "slug": "slowdive",
    "name": "Slowdive",
    "era": "80s",
    "genre": "Shoegaze",
    "country": "United Kingdom",
    "active": "1989–present",
    "type": "band",
    "bio": "Dreamy, heavily effected guitar layers that made Souvlaki one of shoegaze's most quietly influential records after the genre's initial backlash. Broke up in 1995 after harsh critical reviews, then reunited to widespread acclaim two decades later in 2014.",
    "albums": [
      "Souvlaki (1993)",
      "Slowdive (2017)"
    ],
    "achievements": [
      "Souvlaki was reassessed decades later as one of shoegaze's defining records",
      "2017 reunion album reached the UK Albums Chart top 20",
      "Cited as a direct influence on the 2010s shoegaze revival"
    ],
    "tags": [
      "shoegaze"
    ]
  },
  {
    "slug": "ride",
    "name": "Ride",
    "era": "80s",
    "genre": "Shoegaze",
    "country": "United Kingdom",
    "active": "1988–present",
    "type": "band",
    "bio": "Nowhere is one of shoegaze's essential texts — walls of guitar noise anchored by genuinely strong pop songwriting underneath. Broke up in 1996 before reuniting in 2014 for new music and touring, riding the same shoegaze revival as Slowdive.",
    "albums": [
      "Nowhere (1990)",
      "Going Blank Again (1992)"
    ],
    "achievements": [
      "Nowhere is consistently ranked among shoegaze's essential albums",
      "NME Award for Best New Act, 1990",
      "Regularly cited alongside My Bloody Valentine as genre founders"
    ],
    "tags": [
      "shoegaze"
    ]
  },
  {
    "slug": "lush",
    "name": "Lush",
    "era": "80s",
    "genre": "Shoegaze",
    "country": "United Kingdom",
    "active": "1987–1998",
    "type": "band",
    "bio": "Split the difference between shoegaze's noise and dream pop's clarity, with two distinct songwriting voices trading off across their catalogue. Drummer Chris Acland's death in 1996 led the band to disband shortly after, decades before a brief 2015 reunion.",
    "albums": [
      "Spooky (1992)",
      "Split (1994)"
    ],
    "achievements": [
      "Spooky reached the UK Albums Chart top 10",
      "Widely regarded as a key act bridging shoegaze and dream pop",
      "2015 reunion EP received acclaim from a new generation of critics"
    ],
    "tags": [
      "shoegaze",
      "dream-pop"
    ]
  },
  {
    "slug": "suede",
    "name": "Suede",
    "era": "90s",
    "genre": "Britpop",
    "country": "United Kingdom",
    "active": "1989–present",
    "type": "band",
    "bio": "Often credited with kicking off Britpop before the genre had its name — glam-indebted guitar drama well ahead of Oasis and Blur. Their self-titled debut became the fastest-selling debut album in UK chart history at the time of release.",
    "albums": [
      "Suede (1993)",
      "Dog Man Star (1994)"
    ],
    "achievements": [
      "Mercury Prize winner, 1993, for their debut album",
      "Brit Award for Best British Newcomer, 1993",
      "Widely credited as igniting Britpop before the genre had its name"
    ],
    "tags": [
      "britpop"
    ]
  },
  {
    "slug": "elastica",
    "name": "Elastica",
    "era": "90s",
    "genre": "Britpop",
    "country": "United Kingdom",
    "active": "1992–2001",
    "type": "band",
    "bio": "Wiry, post-punk-indebted Britpop that borrowed as openly from Wire as it did from anything else in the genre's mid-90s wave. Faced a publishing lawsuit from Wire over song similarities, settled out of court after their debut's release.",
    "albums": [
      "Elastica (1995)",
      "The Menace (2000)"
    ],
    "achievements": [
      "Self-titled debut became the fastest-selling debut album in UK history at the time",
      "NME Award for Best New Band, 1995",
      "Reached No. 1 on the UK Albums Chart"
    ],
    "tags": [
      "britpop",
      "punk-rock"
    ]
  },
  {
    "slug": "ash",
    "name": "Ash",
    "era": "90s",
    "genre": "Britpop",
    "country": "United Kingdom",
    "active": "1992–present",
    "type": "band",
    "bio": "Teenagers from Northern Ireland when they broke through, mixing Britpop hooks with a punkier, faster energy than most of their peers. Guitarist Tim Wheeler was still in his teens when the band's debut, 1977, became a UK No. 1 album.",
    "albums": [
      "1977 (1996)",
      "Free All Angels (2001)"
    ],
    "achievements": [
      "1977 reached No. 1 on the UK Albums Chart",
      "NME Award for Best Live Act",
      "One of the youngest acts to headline UK festival main stages in the 90s"
    ],
    "tags": [
      "britpop"
    ]
  },
  {
    "slug": "stereophonics",
    "name": "Stereophonics",
    "era": "90s",
    "genre": "Alternative Rock",
    "country": "United Kingdom",
    "active": "1992–present",
    "type": "band",
    "bio": "Welsh post-Britpop rock built on Kelly Jones's gravel-throated vocals and straightforward, radio-ready guitar hooks. Named after a family friend's old record player, discovered in the small Welsh village where the band formed.",
    "albums": [
      "Word Gets Around (1997)",
      "Performance and Cocktails (1999)"
    ],
    "achievements": [
      "Brit Award for Best British Group, 1998",
      "Multiple UK No. 1 albums",
      "One of Wales's best-selling rock exports"
    ],
    "tags": [
      "alternative-rock"
    ]
  },
  {
    "slug": "travis",
    "name": "Travis",
    "era": "90s",
    "genre": "Alternative Rock",
    "country": "United Kingdom",
    "active": "1990–present",
    "type": "band",
    "bio": "The Man Who's gentle, melancholic alternative rock directly paved the way for Coldplay's sound a few years later. Radiohead's Thom Yorke and Jonny Greenwood personally championed the band early in their career after seeing them live.",
    "albums": [
      "The Man Who (1999)",
      "The Invisible Band (2001)"
    ],
    "achievements": [
      "2 Brit Awards including Best British Group, 2000",
      "The Man Who reached No. 1 on the UK Albums Chart",
      "Ivor Novello Award for Songwriters of the Year"
    ],
    "tags": [
      "alternative-rock"
    ]
  },
  {
    "slug": "coldplay",
    "name": "Coldplay",
    "era": "00s",
    "genre": "Alternative Rock",
    "country": "United Kingdom",
    "active": "1996–present",
    "type": "band",
    "bio": "Turned post-Britpop melancholy into one of the biggest arena rock acts in the world, evolving into full pop territory over two decades. Chris Martin has cited Travis's The Man Who as directly opening the commercial door for Coldplay's own debut a year later.",
    "albums": [
      "A Rush of Blood to the Head (2002)",
      "Parachutes (2000)",
      "Viva la Vida (2008)"
    ],
    "achievements": [
      "9 Grammy Awards",
      "Estimated 100 million records sold worldwide",
      "One of the highest-grossing touring acts in music history"
    ],
    "tags": [
      "alternative-rock"
    ]
  },
  {
    "slug": "snow-patrol",
    "name": "Snow Patrol",
    "era": "00s",
    "genre": "Alternative Rock",
    "country": "United Kingdom",
    "active": "1994–present",
    "type": "band",
    "bio": "“Chasing Cars” became one of the 2000s' most ubiquitous alternative rock ballads, a genuine slow-burn hit years after the band's formation. \"Chasing Cars\" became one of the most-played songs in UK radio history years after its original release.",
    "albums": [
      "Final Straw (2003)",
      "Eyes Open (2006)"
    ],
    "achievements": [
      "Ivor Novello Award for Most Performed Work",
      "Eyes Open sold over 3 million copies in the UK",
      "Estimated 17 million records sold worldwide"
    ],
    "tags": [
      "alternative-rock"
    ]
  },
  {
    "slug": "bloc-party",
    "name": "Bloc Party",
    "era": "00s",
    "genre": "Post-Punk",
    "country": "United Kingdom",
    "active": "1998–present",
    "type": "band",
    "bio": "Danceable, angular post-punk revival guitars that made Silent Alarm one of the mid-2000s' most influential UK indie records. Formed after members met at a Reading Festival, and were quickly championed by NME during the mid-2000s UK indie boom.",
    "albums": [
      "Silent Alarm (2005)",
      "A Weekend in the City (2007)"
    ],
    "achievements": [
      "Silent Alarm was voted NME's Album of the Year, 2005",
      "Mercury Prize nominee",
      "Widely credited as central to the mid-2000s UK post-punk revival"
    ],
    "tags": [
      "garage-rock-revival",
      "post-punk"
    ]
  },
  {
    "slug": "foals",
    "name": "Foals",
    "era": "00s",
    "genre": "Math Rock",
    "country": "United Kingdom",
    "active": "2005–present",
    "type": "band",
    "bio": "Started in math rock's angular, technical territory before gradually expanding into full arena-rock ambition over successive albums. Evolved from Oxford's math rock scene into one of the UK's biggest headlining arena rock acts by the late 2010s.",
    "albums": [
      "Antidotes (2008)",
      "Everything Not Saved Will Be Lost, Part 1 (2019)"
    ],
    "achievements": [
      "Grammy Award for Best Rock Album, 2020 (Everything Not Saved...)",
      "Mercury Prize nominee, multiple times",
      "Headlined major UK festivals including Glastonbury's Other Stage"
    ],
    "tags": [
      "math-rock",
      "indie-rock"
    ]
  },
  {
    "slug": "two-door-cinema-club",
    "name": "Two Door Cinema Club",
    "era": "00s",
    "genre": "Indie Rock",
    "country": "United Kingdom",
    "active": "2007–present",
    "type": "band",
    "bio": "Bright, synth-flecked indie rock from Northern Ireland that became a festival mainstay through the early 2010s. Formed while the members were still in secondary school in Bangor, Northern Ireland.",
    "albums": [
      "Tourist History (2010)",
      "Beacon (2012)"
    ],
    "achievements": [
      "Tourist History reached the UK Albums Chart top 10",
      "NME Award nominee, Best New Band",
      "One of the most-streamed indie rock acts of the early 2010s festival circuit"
    ],
    "tags": [
      "indie-rock"
    ]
  },
  {
    "slug": "alt-j",
    "name": "alt-J",
    "era": "10s",
    "genre": "Modern Alt Rock",
    "country": "United Kingdom",
    "active": "2007–present",
    "type": "band",
    "bio": "Odd vocal harmonies and unusual song structures made An Awesome Wave one of the most distinctive UK rock debuts of the decade. Took their name from the keyboard shortcut for the delta symbol, Δ, used in their early logo.",
    "albums": [
      "An Awesome Wave (2012)",
      "This Is All Yours (2014)"
    ],
    "achievements": [
      "Mercury Prize winner, 2012, for An Awesome Wave",
      "This Is All Yours debuted at No. 1 on the UK Albums Chart",
      "Grammy nominee, Best Alternative Music Album"
    ],
    "tags": [
      "modern-alt-rock"
    ]
  },
  {
    "slug": "catfish-and-the-bottlemen",
    "name": "Catfish and the Bottlemen",
    "era": "10s",
    "genre": "Modern Alt Rock",
    "country": "United Kingdom",
    "active": "2007–present",
    "type": "band",
    "bio": "Straightforward, riff-driven Welsh guitar rock that filled UK arenas at a time when few new guitar bands could. Built their following almost entirely through relentless UK club touring before any major radio exposure.",
    "albums": [
      "The Balcony (2014)",
      "The Balance (2019)"
    ],
    "achievements": [
      "The Balcony was certified platinum in the UK",
      "NME Award for Best New Band, 2014",
      "Headlined UK arena tours off the strength of just two albums"
    ],
    "tags": [
      "modern-alt-rock"
    ]
  },
  {
    "slug": "sports-team",
    "name": "Sports Team",
    "era": "10s",
    "genre": "Post-Punk",
    "country": "United Kingdom",
    "active": "2016–present",
    "type": "band",
    "bio": "Wry, chaotic post-punk revival energy that became part of a broader late-2010s UK guitar band resurgence. Built a cult following through chaotic, theatrical live shows before their debut album's release.",
    "albums": [
      "Deep Down Happy (2020)",
      "Gulp! (2022)"
    ],
    "achievements": [
      "Deep Down Happy narrowly missed the UK No. 1 album spot, reaching No. 2",
      "Mercury Prize nominee",
      "Part of a broader late-2010s UK guitar band resurgence alongside Shame and IDLES"
    ],
    "tags": [
      "post-punk"
    ]
  },
  {
    "slug": "shame",
    "name": "Shame",
    "era": "10s",
    "genre": "Post-Punk",
    "country": "United Kingdom",
    "active": "2014–present",
    "type": "band",
    "bio": "South London post-punk built on confrontational live shows and tightly wound, politically aware lyrics. Formed as teenagers rehearsing above a South London pub, the Queen's Head, which became central to their early scene.",
    "albums": [
      "Songs of Praise (2018)",
      "Drunk Tank Pink (2021)"
    ],
    "achievements": [
      "Songs of Praise was widely named among the best debuts of 2018",
      "NME Award nominee",
      "Part of the same South London scene that produced Goat Girl and black midi"
    ],
    "tags": [
      "post-punk"
    ]
  },
  {
    "slug": "black-midi",
    "name": "Black Midi",
    "era": "10s",
    "genre": "Math Rock",
    "country": "United Kingdom",
    "active": "2017–present",
    "type": "band",
    "bio": "Wildly technical, genre-scrambling math rock that made them one of the most talked-about UK live acts of the late 2010s. Formed while members were students at the BRIT School, the same institution that produced Adele and Amy Winehouse.",
    "albums": [
      "Schlagenheim (2019)",
      "Cavalcade (2021)"
    ],
    "achievements": [
      "Mercury Prize nominee for Schlagenheim",
      "Widely regarded as one of the most technically ambitious UK bands of their generation",
      "Regularly cited for genuinely unpredictable live improvisation"
    ],
    "tags": [
      "math-rock"
    ]
  },
  {
    "slug": "black-country-new-road",
    "name": "Black Country, New Road",
    "era": "10s",
    "genre": "Post-Rock",
    "country": "United Kingdom",
    "active": "2018–present",
    "type": "band",
    "bio": "Klezmer, post-rock and spoken-word all crammed into the same unclassifiable, critically adored debut. Lead vocalist Isaac Wood departed just before For the First Time's follow-up release, prompting the band to restructure entirely.",
    "albums": [
      "For the First Time (2021)",
      "Ants from Up There (2022)"
    ],
    "achievements": [
      "For the First Time was the highest-rated debut album on Metacritic for years",
      "Mercury Prize nominee",
      "Ants from Up There reached the UK Albums Chart top 5"
    ],
    "tags": [
      "post-rock"
    ]
  },
  {
    "slug": "yungblud",
    "name": "Yungblud",
    "era": "10s",
    "genre": "Modern Alt Rock",
    "country": "United Kingdom",
    "active": "2017–present",
    "type": "solo",
    "bio": "Pop-punk energy and openly emotional lyrics built a young, devoted fanbase almost entirely outside traditional rock radio. Built a devoted young fanbase largely through social media rather than traditional rock radio.",
    "albums": [
      "21st Century Liability (2018)",
      "Weird! (2020)"
    ],
    "achievements": [
      "Weird! reached No. 1 on the UK Albums Chart",
      "MTV Europe Music Award for Best Alternative act",
      "Regularly cited as bridging pop-punk and emo for a new generation"
    ],
    "tags": [
      "modern-alt-rock"
    ]
  },
  {
    "slug": "sam-fender",
    "name": "Sam Fender",
    "era": "10s",
    "genre": "Modern Alt Rock",
    "country": "United Kingdom",
    "active": "2017–present",
    "type": "solo",
    "bio": "Springsteen-indebted heartland rock relocated to the North East of England, working-class detail and all. Grew up in North Shields, and much of his songwriting draws directly on the region's post-industrial decline.",
    "albums": [
      "Hypersonic Missiles (2019)",
      "Seventeen Going Under (2021)"
    ],
    "achievements": [
      "Brit Award for Best New Artist, 2019",
      "Seventeen Going Under won the Ivor Novello Album Award",
      "2 UK No. 1 albums"
    ],
    "tags": [
      "modern-alt-rock"
    ]
  },
  {
    "slug": "motorhead",
    "name": "Motörhead",
    "era": "70s",
    "genre": "Heavy Metal",
    "country": "United Kingdom",
    "active": "1975–2015",
    "type": "band",
    "bio": "Lemmy's band sat right at the collision point of punk and metal, faster and dirtier than either genre's mainstream — a direct ancestor of thrash. Lemmy Kilmister remained the band's only constant member across three decades until his death in 2015.",
    "albums": [
      "Ace of Spades (1980)",
      "Overkill (1979)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame nominee",
      "Grammy Award for Best Metal Performance, 2005",
      "Ace of Spades is widely regarded as a landmark record bridging punk and metal"
    ],
    "tags": [
      "heavy-metal",
      "thrash-metal"
    ]
  },
  {
    "slug": "napalm-death",
    "name": "Napalm Death",
    "era": "80s",
    "genre": "Death Metal",
    "country": "United Kingdom",
    "active": "1981–present",
    "type": "band",
    "bio": "Basically invented grindcore — songs sometimes seconds long, played at maximum extremity, with a genuinely political streak underneath. Their song \"You Suffer,\" at roughly one second long, is listed by Guinness World Records as the shortest song ever recorded.",
    "albums": [
      "Scum (1987)",
      "From Enslavement to Obliteration (1988)"
    ],
    "achievements": [
      "Widely credited as the originators of grindcore",
      "Guinness World Record for shortest recorded song",
      "Kerrang! Hall of Fame inductee"
    ],
    "tags": [
      "death-metal",
      "hardcore-punk"
    ]
  },
  {
    "slug": "paradise-lost",
    "name": "Paradise Lost",
    "era": "80s",
    "genre": "Doom Metal",
    "country": "United Kingdom",
    "active": "1988–present",
    "type": "band",
    "bio": "One of the founding bands of gothic metal, fusing doom's crawl with gothic rock's atmosphere. Their shift from doom metal toward gothic atmosphere on Gothic and Icon directly named an entire subgenre.",
    "albums": [
      "Gothic (1991)",
      "Icon (1993)"
    ],
    "achievements": [
      "Widely credited as founders of gothic metal alongside My Dying Bride and Anathema",
      "Kerrang! Award nominee",
      "Regular headliner at major European doom and gothic metal festivals"
    ],
    "tags": [
      "doom-metal",
      "gothic-rock"
    ]
  },
  {
    "slug": "cradle-of-filth",
    "name": "Cradle of Filth",
    "era": "90s",
    "genre": "Black Metal",
    "country": "United Kingdom",
    "active": "1991–present",
    "type": "band",
    "bio": "Theatrical, symphonic black metal with a flair for shock-value imagery that made them one of the genre's most commercially visible acts. Known for elaborate corpse-paint imagery and provocative t-shirt designs that drew repeated media controversy in the UK.",
    "albums": [
      "Dusk... and Her Embrace (1996)",
      "Cruelty and the Beast (1998)"
    ],
    "achievements": [
      "Kerrang! Award for Best British Band",
      "Dusk... and Her Embrace is regularly ranked among symphonic black metal's essential albums",
      "One of the most commercially visible extreme metal bands to emerge from the UK"
    ],
    "tags": [
      "black-metal"
    ]
  },
  {
    "slug": "bring-me-the-horizon",
    "name": "Bring Me the Horizon",
    "era": "00s",
    "genre": "Post-Hardcore",
    "country": "United Kingdom",
    "active": "2004–present",
    "type": "band",
    "bio": "Started in deathcore's extremity and kept reinventing themselves across every album since, ending up somewhere closer to arena rock. Started as one of deathcore's most extreme acts before gradually reinventing themselves into an arena-scale alternative rock band.",
    "albums": [
      "Sempiternal (2013)",
      "That's the Spirit (2015)"
    ],
    "achievements": [
      "Grammy nominee, Best Rock Album",
      "Kerrang! Award for Best British Band, multiple years",
      "One of the UK's most commercially successful heavy rock exports of the 2010s"
    ],
    "tags": [
      "post-hardcore",
      "screamo"
    ]
  },
  {
    "slug": "architects",
    "name": "Architects",
    "era": "00s",
    "genre": "Post-Hardcore",
    "country": "United Kingdom",
    "active": "2004–present",
    "type": "band",
    "bio": "Technical, emotionally direct metalcore that became one of the UK's biggest heavy exports of the 2010s. Guitarist and primary songwriter Tom Searle died of cancer in 2016; the band continued with his twin brother Dan on drums.",
    "albums": [
      "Holy Hell (2018)",
      "For Those That Wish to Exist (2021)"
    ],
    "achievements": [
      "For Those That Wish to Exist debuted at No. 1 on the UK Albums Chart",
      "Kerrang! Award for Best British Band",
      "One of the UK's biggest metalcore exports of the 2010s"
    ],
    "tags": [
      "post-hardcore"
    ]
  },
  {
    "slug": "bullet-for-my-valentine",
    "name": "Bullet for My Valentine",
    "era": "00s",
    "genre": "Heavy Metal",
    "country": "United Kingdom",
    "active": "1998–present",
    "type": "band",
    "bio": "Welsh metalcore that leaned harder into melody and hooks than most of its American peers, built The Poison into a genre landmark. Formed in Bridgend, Wales, part of a small-town scene that also produced Funeral for a Friend and Kids in Glass Houses.",
    "albums": [
      "The Poison (2005)",
      "Scream Aim Fire (2008)"
    ],
    "achievements": [
      "Kerrang! Award for Best British Newcomer",
      "The Poison certified gold in the US",
      "One of the best-selling metalcore acts of the mid-2000s"
    ],
    "tags": [
      "heavy-metal",
      "post-hardcore"
    ]
  },
  {
    "slug": "enter-shikari",
    "name": "Enter Shikari",
    "era": "00s",
    "genre": "Post-Hardcore",
    "country": "United Kingdom",
    "active": "2003–present",
    "type": "band",
    "bio": "Fused post-hardcore aggression with electronic and drum-and-bass elements years before genre-blending like that was common. Self-released their debut independently before it charted, an unusually successful DIY approach for the genre at the time.",
    "albums": [
      "Take to the Skies (2007)",
      "Common Dreads (2009)"
    ],
    "achievements": [
      "Take to the Skies reached the UK Albums Chart top 5 as an independent release",
      "Kerrang! Award nominee",
      "Widely credited as pioneers of blending post-hardcore with electronic and drum-and-bass elements"
    ],
    "tags": [
      "post-hardcore"
    ]
  },
  {
    "slug": "mogwai",
    "name": "Mogwai",
    "era": "90s",
    "genre": "Post-Rock",
    "country": "United Kingdom",
    "active": "1995–present",
    "type": "band",
    "bio": "Scottish instrumental post-rock built on the quiet-loud dynamic, extended and stretched out across entire songs at a time. Once released a t-shirt reading \"Blur: Are Shite\" during a mid-90s spat with the Britpop band, a stunt that briefly overshadowed their music.",
    "albums": [
      "Young Team (1997)",
      "Rock Action (2001)"
    ],
    "achievements": [
      "Scottish Album of the Year Award winner, 2021",
      "Young Team is regularly ranked among the essential post-rock records",
      "Scored numerous acclaimed film and TV soundtracks"
    ],
    "tags": [
      "post-rock"
    ]
  },
  {
    "slug": "whitesnake",
    "name": "Whitesnake",
    "era": "70s",
    "genre": "Hard Rock",
    "country": "United Kingdom",
    "active": "1978–present",
    "type": "band",
    "bio": "David Coverdale's post-Deep Purple project became an 80s hard rock and glam metal MTV fixture in its own right. David Coverdale formed the band shortly after leaving Deep Purple, initially in a bluesier hard rock style before pivoting toward glam metal.",
    "albums": [
      "Whitesnake (1987)",
      "Slide It In (1984)"
    ],
    "achievements": [
      "Whitesnake (1987) reached No. 2 on the Billboard 200",
      "Estimated 20+ million records sold worldwide",
      "MTV heavy rotation staple during the late-80s glam metal boom"
    ],
    "tags": [
      "hard-rock"
    ]
  },
  {
    "slug": "pj-harvey",
    "name": "PJ Harvey",
    "era": "90s",
    "genre": "Alternative Rock",
    "country": "United Kingdom",
    "active": "1988–present",
    "type": "solo",
    "bio": "Raw, blues-inflected alternative rock delivered with a directness few of her peers matched — a career built on never repeating herself. The only artist to win the Mercury Prize twice, for two different albums released a decade apart.",
    "albums": [
      "Rid of Me (1993)",
      "Let England Shake (2011)"
    ],
    "achievements": [
      "Mercury Prize winner, 2001 and 2011",
      "MBE for services to music, 2013",
      "Rolling Stone ranked her among the greatest songwriters of her era"
    ],
    "tags": [
      "alternative-rock"
    ]
  },
  {
    "slug": "steppenwolf",
    "name": "Steppenwolf",
    "era": "60s",
    "genre": "Hard Rock",
    "country": "United States",
    "active": "1967–present",
    "type": "band",
    "bio": "“Born to Be Wild” practically wrote the phrase “heavy metal” into the language, years before the genre existed with that name. Frontman John Kay's lyric on \"Born to Be Wild\" is often credited with putting the phrase \"heavy metal thunder\" into rock's vocabulary first.",
    "albums": [
      "Steppenwolf (1968)",
      "Steppenwolf the Second (1968)"
    ],
    "achievements": [
      "\"Born to Be Wild\" is preserved in the Grammy Hall of Fame",
      "Featured prominently in the 1969 film Easy Rider, cementing its road-anthem status",
      "Estimated 25 million records sold worldwide"
    ],
    "tags": [
      "hard-rock"
    ]
  },
  {
    "slug": "grateful-dead",
    "name": "Grateful Dead",
    "era": "60s",
    "genre": "Psychedelic Rock",
    "country": "United States",
    "active": "1965–1995",
    "type": "band",
    "bio": "Built an entire touring subculture around extended live improvisation — the studio records were almost beside the point. Jerry Garcia's death in 1995 ended the band's original run, but its touring subculture, the \"Deadhead\" community, persisted for decades after.",
    "albums": [
      "American Beauty (1970)",
      "Workingman's Dead (1970)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 1994",
      "Grammy Lifetime Achievement Award, 2007",
      "Estimated 35 million records sold worldwide despite rarely charting singles"
    ],
    "tags": [
      "psychedelic-rock"
    ]
  },
  {
    "slug": "creedence-clearwater-revival",
    "name": "Creedence Clearwater Revival",
    "era": "60s",
    "genre": "Southern Rock",
    "country": "United States",
    "active": "1967–1972",
    "type": "band",
    "bio": "Swamp-rock imagery and radio-ready hooks made them one of the most consistently charting American bands of their brief run. Broke up acrimoniously in 1972 after internal disputes over songwriting and business control, despite being one of the era's biggest-selling bands.",
    "albums": [
      "Cosmo's Factory (1970)",
      "Willy and the Poor Boys (1969)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 1993",
      "Never had a No. 1 single despite five Hot 100 songs reaching No. 2",
      "Estimated 26 million records sold in the US alone"
    ],
    "tags": [
      "southern-rock",
      "rock-n-roll"
    ]
  },
  {
    "slug": "steely-dan",
    "name": "Steely Dan",
    "era": "70s",
    "genre": "Classic Rock",
    "country": "United States",
    "active": "1972–present",
    "type": "band",
    "bio": "Jazz-trained studio perfectionism applied to rock songwriting — famously exacting about musicianship, endlessly quotable lyrically. Stopped touring for most of the 1970s to focus entirely on meticulous studio recording, reportedly using dozens of session musicians per track.",
    "albums": [
      "Aja (1977)",
      "Pretzel Logic (1974)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2001",
      "Grammy Award for Album of the Year, 2001 (Two Against Nature)",
      "Aja is regularly ranked among the best-produced rock albums ever made"
    ],
    "tags": [
      "hard-rock"
    ]
  },
  {
    "slug": "boston",
    "name": "Boston",
    "era": "70s",
    "genre": "Arena Rock",
    "country": "United States",
    "active": "1975–present",
    "type": "band",
    "bio": "Tom Scholz's meticulously engineered guitar layers made their self-titled debut one of the best-selling debuts in rock history. Tom Scholz built much of the debut album's guitar sound in his own home basement studio before it was finished professionally.",
    "albums": [
      "Boston (1976)",
      "Don't Look Back (1978)"
    ],
    "achievements": [
      "Boston is certified diamond (17x platinum) in the US",
      "One of the best-selling debut albums in music history",
      "\"More Than a Feeling\" remains a classic-rock radio staple"
    ],
    "tags": [
      "hard-rock"
    ]
  },
  {
    "slug": "journey",
    "name": "Journey",
    "era": "70s",
    "genre": "Arena Rock",
    "country": "United States",
    "active": "1973–present",
    "type": "band",
    "bio": "“Don't Stop Believin'” alone has outlived just about every trend rock has gone through since — arena rock's most durable anthem. \"Don't Stop Believin'\" saw a major resurgence in popularity after its use in the 2007 finale of The Sopranos.",
    "albums": [
      "Escape (1981)",
      "Frontiers (1983)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2017",
      "\"Don't Stop Believin'\" is the best-selling digital song from the 20th century in the US",
      "Estimated 100 million records sold worldwide"
    ],
    "tags": [
      "hard-rock"
    ]
  },
  {
    "slug": "kansas",
    "name": "Kansas",
    "era": "70s",
    "genre": "Prog Rock",
    "country": "United States",
    "active": "1973–present",
    "type": "band",
    "bio": "American prog rock rare enough to break through commercially — “Carry On Wayward Son” became a genuine rock radio staple. \"Dust in the Wind\" became an unlikely acoustic radio hit for a band otherwise known for elaborate progressive arrangements.",
    "albums": [
      "Leftoverture (1976)",
      "Point of Know Return (1977)"
    ],
    "achievements": [
      "\"Dust in the Wind\" reached the Billboard Hot 100 top 10",
      "Leftoverture is certified triple platinum in the US",
      "One of the few American prog rock acts to achieve mainstream commercial success"
    ],
    "tags": [
      "prog-rock"
    ]
  },
  {
    "slug": "styx",
    "name": "Styx",
    "era": "70s",
    "genre": "Arena Rock",
    "country": "United States",
    "active": "1972–present",
    "type": "band",
    "bio": "Theatrical, keyboard-heavy arena rock that walked the line between prog ambition and straightforward radio hooks. First rock band to have four consecutive triple-platinum albums in the US, a run through the late 1970s and early 1980s.",
    "albums": [
      "The Grand Illusion (1977)",
      "Paradise Theatre (1981)"
    ],
    "achievements": [
      "First rock band with four consecutive triple-platinum albums in the US",
      "\"Come Sail Away\" and \"Renegade\" remain classic-rock radio staples",
      "Estimated 30 million records sold in the US"
    ],
    "tags": [
      "hard-rock",
      "prog-rock"
    ]
  },
  {
    "slug": "van-halen",
    "name": "Van Halen",
    "era": "70s",
    "genre": "Hard Rock",
    "country": "United States",
    "active": "1972–2020",
    "type": "band",
    "bio": "Eddie Van Halen's tapping technique reset the bar for rock guitar virtuosity almost overnight, wrapped around David Lee Roth's showmanship. David Lee Roth's departure in 1985 and replacement by Sammy Hagar split the band's fanbase for decades afterward.",
    "albums": [
      "Van Halen (1978)",
      "1984 (1984)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2007",
      "Estimated 80 million records sold worldwide",
      "Eddie Van Halen's tapping technique on \"Eruption\" reset the standard for rock guitar virtuosity"
    ],
    "tags": [
      "hard-rock",
      "heavy-metal"
    ]
  },
  {
    "slug": "alice-cooper",
    "name": "Alice Cooper",
    "era": "70s",
    "genre": "Glam Rock",
    "country": "United States",
    "active": "1964–present",
    "type": "solo",
    "bio": "Built shock rock as a genre almost single-handedly — guillotines, snakes and horror-theater staging wrapped around genuinely sharp hard rock songs. His theatrical stage shows, featuring mock executions and live boa constrictors, drew censorship attempts throughout the 1970s.",
    "albums": [
      "Billion Dollar Babies (1973)",
      "Welcome to My Nightmare (1975)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2011",
      "Widely credited as the originator of shock rock as a genre",
      "Estimated 50 million records sold worldwide"
    ],
    "tags": [
      "glam-rock",
      "hard-rock"
    ]
  },
  {
    "slug": "kiss",
    "name": "KISS",
    "era": "70s",
    "genre": "Glam Rock",
    "country": "United States",
    "active": "1973–present",
    "type": "band",
    "bio": "Face paint, fire-breathing and blood-spitting stagecraft turned into one of rock's most successful merchandising empires, hits included. Performed entirely in face paint and full costume for years without revealing their real identities to the public.",
    "albums": [
      "Destroyer (1976)",
      "Alive! (1975)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2014",
      "Certified gold or platinum albums by more acts than any other American rock band per RIAA counts of the era",
      "Estimated 75 million records sold worldwide"
    ],
    "tags": [
      "glam-rock",
      "hard-rock"
    ]
  },
  {
    "slug": "bon-jovi",
    "name": "Bon Jovi",
    "era": "80s",
    "genre": "Heavy Metal",
    "country": "United States",
    "active": "1983–present",
    "type": "band",
    "bio": "Slippery When Wet turned glam metal's sound into stadium-filling, radio-dominating pop-rock without losing the genre's core hooks. Slippery When Wet became the best-selling album of 1987 in the US, an unusual feat for a hard rock record that year.",
    "albums": [
      "Slippery When Wet (1986)",
      "New Jersey (1988)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2018",
      "Estimated 130 million records sold worldwide",
      "Slippery When Wet spent 8 weeks at No. 1 on the Billboard 200"
    ],
    "tags": [
      "heavy-metal"
    ]
  },
  {
    "slug": "poison",
    "name": "Poison",
    "era": "80s",
    "genre": "Heavy Metal",
    "country": "United States",
    "active": "1983–present",
    "type": "band",
    "bio": "Sunset Strip glam metal at its most unapologetically fun — big hooks, bigger hair, built entirely for MTV rotation. Frontman Bret Michaels later became a reality TV fixture with Rock of Love, extending the band's visibility well past the glam metal era.",
    "albums": [
      "Open Up and Say... Ahh! (1988)",
      "Flesh & Blood (1990)"
    ],
    "achievements": [
      "Estimated 45 million records sold worldwide",
      "Open Up and Say... Ahh! is certified quintuple platinum in the US",
      "One of the defining commercial acts of the Sunset Strip glam metal scene"
    ],
    "tags": [
      "heavy-metal"
    ]
  },
  {
    "slug": "warrant",
    "name": "Warrant",
    "era": "80s",
    "genre": "Heavy Metal",
    "country": "United States",
    "active": "1984–present",
    "type": "band",
    "bio": "One of the last big glam metal bands to break before grunge changed the entire conversation around rock in 1991. Frontman Jani Lane, who wrote most of the band's biggest hits, died in 2011 after years of struggles with addiction.",
    "albums": [
      "Cherry Pie (1990)",
      "Dog Eat Dog (1992)"
    ],
    "achievements": [
      "Cherry Pie is certified double platinum in the US",
      "One of the last major glam metal breakthroughs before grunge reshaped rock radio",
      "\"Cherry Pie\" remains a defining single of the era"
    ],
    "tags": [
      "heavy-metal"
    ]
  },
  {
    "slug": "faith-no-more",
    "name": "Faith No More",
    "era": "80s",
    "genre": "Alternative Rock",
    "country": "United States",
    "active": "1979–present",
    "type": "band",
    "bio": "Fused funk, metal and pop within the same song years before nu metal made that combination a genre unto itself. Mike Patton's arrival as vocalist in 1988 redirected the band toward the genre-scrambling sound that made The Real Thing a breakthrough.",
    "albums": [
      "The Real Thing (1989)",
      "Angel Dust (1992)"
    ],
    "achievements": [
      "Grammy nominee, Best Hard Rock Performance",
      "The Real Thing is certified platinum in the US",
      "Widely credited as a direct precursor to nu metal's genre-blending"
    ],
    "tags": [
      "nu-metal",
      "alternative-rock"
    ]
  },
  {
    "slug": "janes-addiction",
    "name": "Jane's Addiction",
    "era": "80s",
    "genre": "Alternative Rock",
    "country": "United States",
    "active": "1985–present",
    "type": "band",
    "bio": "Founded Lollapalooza and helped define what “alternative rock” even meant as a marketable radio format going into the 90s. Perry Farrell founded Lollapalooza in 1991 partly as the band's farewell tour, and it became a defining festival of alternative rock's rise.",
    "albums": [
      "Nothing's Shocking (1988)",
      "Ritual de lo Habitual (1990)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame nominee",
      "Nothing's Shocking is regularly ranked among the essential alternative rock albums of the 1980s",
      "Founded Lollapalooza, one of the most influential rock festivals of the 1990s"
    ],
    "tags": [
      "alternative-rock"
    ]
  },
  {
    "slug": "hole",
    "name": "Hole",
    "era": "90s",
    "genre": "Grunge",
    "country": "United States",
    "active": "1989–2002",
    "type": "band",
    "bio": "Courtney Love's raw, confrontational songwriting on Live Through This made it one of the defining grunge-era records by a woman-led band. Released Live Through This just days after Kurt Cobain's death, a coincidence of timing that shaped how the record was initially received.",
    "albums": [
      "Live Through This (1994)",
      "Celebrity Skin (1998)"
    ],
    "achievements": [
      "Live Through This is certified platinum in the US",
      "Grammy nominee, Best Hard Rock Performance",
      "Regularly ranked among the essential albums of the grunge era"
    ],
    "tags": [
      "grunge"
    ]
  },
  {
    "slug": "l7",
    "name": "L7",
    "era": "80s",
    "genre": "Grunge",
    "country": "United States",
    "active": "1985–2001",
    "type": "band",
    "bio": "Heavier and more punk-indebted than most of the Seattle scene, and a direct influence on riot grrrl's DIY ethic. Founded Rock for Choice, a benefit concert series supporting reproductive rights, alongside the Feminist Majority Foundation.",
    "albums": [
      "Bricks Are Heavy (1992)",
      "Smell the Magic (1990)"
    ],
    "achievements": [
      "Bricks Are Heavy reached the UK Albums Chart top 30",
      "Widely credited as a direct influence on riot grrrl's DIY ethic",
      "Founded the Rock for Choice benefit concert series"
    ],
    "tags": [
      "grunge",
      "punk-rock"
    ]
  },
  {
    "slug": "bikini-kill",
    "name": "Bikini Kill",
    "era": "90s",
    "genre": "Punk Rock",
    "country": "United States",
    "active": "1990–1997",
    "type": "band",
    "bio": "Kathleen Hanna's confrontational lyrics and zine culture around the band effectively founded riot grrrl as a movement, not just a sound. Kathleen Hanna's fanzine writing and \"Girls to the Front\" concert policy became foundational texts of the riot grrrl movement.",
    "albums": [
      "Pussy Whip (1993)",
      "Reject All American (1996)"
    ],
    "achievements": [
      "Widely credited as the band that founded riot grrrl as a named movement",
      "Rock and Roll Hall of Fame Music Masters honoree catalogue",
      "Continued to influence feminist punk scenes for decades after breaking up in 1997"
    ],
    "tags": [
      "punk-rock",
      "hardcore-punk"
    ]
  },
  {
    "slug": "sleater-kinney",
    "name": "Sleater-Kinney",
    "era": "90s",
    "genre": "Punk Rock",
    "country": "United States",
    "active": "1994–present",
    "type": "band",
    "bio": "Two guitars, no bass, and some of the sharpest political songwriting to come out of the riot grrrl scene's second wave. Went on an extended hiatus from 2006 to 2014 before returning with acclaimed new material.",
    "albums": [
      "Dig Me Out (1997)",
      "The Woods (2005)"
    ],
    "achievements": [
      "Grammy nominee catalogue honoree",
      "Regularly ranked among the most influential riot grrrl-adjacent bands",
      "Rolling Stone named them among the greatest American rock bands of their era"
    ],
    "tags": [
      "punk-rock",
      "indie-rock"
    ]
  },
  {
    "slug": "fugazi",
    "name": "Fugazi",
    "era": "80s",
    "genre": "Post-Hardcore",
    "country": "United States",
    "active": "1986–2003",
    "type": "band",
    "bio": "Built their own DIY infrastructure around $5 shows and a refusal to sign to a major label — post-hardcore's most influential ethical blueprint. Kept ticket prices at $5 and refused to sell band merchandise with their own name on it for most of their career.",
    "albums": [
      "13 Songs (1989)",
      "Repeater (1990)"
    ],
    "achievements": [
      "Widely cited as post-hardcore's most influential ethical and musical blueprint",
      "Rock and Roll Hall of Fame nominee catalogue",
      "Ian MacKaye's Dischord Records became a model independent label for the DIY scene"
    ],
    "tags": [
      "post-hardcore",
      "hardcore-punk"
    ]
  },
  {
    "slug": "at-the-drive-in",
    "name": "At the Drive-In",
    "era": "90s",
    "genre": "Post-Hardcore",
    "country": "United States",
    "active": "1993–present",
    "type": "band",
    "bio": "Relationship of Command's controlled chaos became one of the defining post-hardcore records of the early 2000s. Broke up abruptly in 2001 shortly after Relationship of Command's release, at what many considered their commercial peak.",
    "albums": [
      "Relationship of Command (2000)",
      "In/Casino/Out (1998)"
    ],
    "achievements": [
      "Relationship of Command is regularly ranked among the essential post-hardcore albums of the 2000s",
      "Split members went on to form The Mars Volta and Sparta",
      "Reunited multiple times for acclaimed tours starting in 2012"
    ],
    "tags": [
      "post-hardcore"
    ]
  },
  {
    "slug": "the-mars-volta",
    "name": "The Mars Volta",
    "era": "00s",
    "genre": "Post-Hardcore",
    "country": "United States",
    "active": "2001–present",
    "type": "band",
    "bio": "Took post-hardcore's intensity and stretched it across sprawling, prog-length songs full of Latin rhythms and studio experimentation. Formed by two former At the Drive-In members immediately after that band's breakup, pursuing a far more experimental direction.",
    "albums": [
      "De-Loused in the Comatorium (2003)",
      "Frances the Mute (2005)"
    ],
    "achievements": [
      "Grammy Award for Best Hard Rock Performance, 2009",
      "De-Loused in the Comatorium regularly ranked among the era's most ambitious rock records",
      "Known for extended, prog-length live improvisation"
    ],
    "tags": [
      "post-hardcore",
      "prog-rock"
    ]
  },
  {
    "slug": "sunny-day-real-estate",
    "name": "Sunny Day Real Estate",
    "era": "90s",
    "genre": "Emo",
    "country": "United States",
    "active": "1992–present",
    "type": "band",
    "bio": "Diary is widely cited as the record that turned emo from a hardcore offshoot into its own distinct, melodic genre. Broke up shortly after Diary's release, then reformed multiple times over the following two decades.",
    "albums": [
      "Diary (1994)",
      "LP2 (Pink Album) (1995)"
    ],
    "achievements": [
      "Diary is widely credited with establishing emo as a distinct genre separate from hardcore",
      "Regularly cited by Foo Fighters' Dave Grohl, who briefly played drums with the band",
      "Cited as a direct influence on Jimmy Eat World and the Get Up Kids"
    ],
    "tags": [
      "emo"
    ]
  },
  {
    "slug": "jimmy-eat-world",
    "name": "Jimmy Eat World",
    "era": "90s",
    "genre": "Emo",
    "country": "United States",
    "active": "1993–present",
    "type": "band",
    "bio": "Clarity became an emo touchstone, and “The Middle” a few years later took the genre's sound all the way to mainstream radio. Were dropped by their major label after Clarity underperformed commercially, only to break through with the follow-up as a self-funded independent release.",
    "albums": [
      "Clarity (1999)",
      "Bleed American (2001)"
    ],
    "achievements": [
      "\"The Middle\" reached the Billboard Hot 100 top 5",
      "Bleed American certified platinum in the US",
      "Clarity was later reassessed as a foundational emo record"
    ],
    "tags": [
      "emo",
      "pop-punk"
    ]
  },
  {
    "slug": "the-get-up-kids",
    "name": "The Get Up Kids",
    "era": "90s",
    "genre": "Emo",
    "country": "United States",
    "active": "1995–present",
    "type": "band",
    "bio": "One of the defining bands of emo's late-90s Midwest scene, melodic and hook-forward against the genre's more abrasive roots. Toured relentlessly through the late 1990s Midwest DIY circuit, helping build the infrastructure for the emo scene that followed.",
    "albums": [
      "Something to Write Home About (1999)",
      "On a Wire (2002)"
    ],
    "achievements": [
      "Something to Write Home About is widely regarded as an emo genre landmark",
      "Founded Heroes & Villains Records to support other Midwest emo bands",
      "Cited as a direct influence on the 2000s emo revival"
    ],
    "tags": [
      "emo"
    ]
  },
  {
    "slug": "taking-back-sunday",
    "name": "Taking Back Sunday",
    "era": "00s",
    "genre": "Emo",
    "country": "United States",
    "active": "1999–present",
    "type": "band",
    "bio": "Dual-vocalist drama and mic-swinging live shows made Tell All Your Friends a defining record of emo's early-2000s mainstream wave. Dual vocalists Adam Lazzara and Fred Mascherino's onstage chemistry and mic-swinging performances defined the band's early live shows.",
    "albums": [
      "Tell All Your Friends (2002)",
      "Where You Want to Be (2004)"
    ],
    "achievements": [
      "Tell All Your Friends is certified platinum in the US",
      "Where You Want to Be debuted in the Billboard 200 top 10",
      "Widely credited as leaders of early-2000s mainstream emo"
    ],
    "tags": [
      "emo"
    ]
  },
  {
    "slug": "brand-new",
    "name": "Brand New",
    "era": "00s",
    "genre": "Emo",
    "country": "United States",
    "active": "2000–2018",
    "type": "band",
    "bio": "Moved from pop-punk-adjacent emo toward darker, more ambitious territory across each successive record. Deja Entendu's shift from pop-punk toward darker, more ambitious songwriting reshaped critical expectations of what emo bands could attempt.",
    "albums": [
      "Deja Entendu (2003)",
      "The Devil and God Are Raging Inside Me (2006)"
    ],
    "achievements": [
      "Deja Entendu is regularly ranked among the essential 2000s emo albums",
      "The Devil and God Are Raging Inside Me debuted in the Billboard 200 top 20",
      "Widely cited as a major influence on the mid-2000s emo scene's darker turn"
    ],
    "tags": [
      "emo"
    ]
  },
  {
    "slug": "thursday",
    "name": "Thursday",
    "era": "00s",
    "genre": "Screamo",
    "country": "United States",
    "active": "1997–present",
    "type": "band",
    "bio": "Full Collapse helped define screamo's more melodic, radio-adjacent wing just as the genre was breaking into the mainstream. Full Collapse became a touchstone record just as screamo and post-hardcore were crossing into mainstream rock radio.",
    "albums": [
      "Full Collapse (2001)",
      "War All the Time (2003)"
    ],
    "achievements": [
      "War All the Time debuted in the Billboard 200 top 10",
      "Full Collapse is regularly cited as a defining record of early-2000s screamo",
      "Founding member Geoff Rickly later ran the influential label Collect Records"
    ],
    "tags": [
      "screamo",
      "emo"
    ]
  },
  {
    "slug": "circa-survive",
    "name": "Circa Survive",
    "era": "00s",
    "genre": "Post-Hardcore",
    "country": "United States",
    "active": "2004–present",
    "type": "band",
    "bio": "Anthony Green's falsetto over intricate, atmospheric post-hardcore guitar work set them apart from the genre's heavier wing. Anthony Green also fronts the band Saosin briefly and has released prolific solo material alongside Circa Survive's work.",
    "albums": [
      "Juturna (2005)",
      "On Letting Go (2007)"
    ],
    "achievements": [
      "On Letting Go debuted in the Billboard 200 top 20",
      "Juturna is regularly cited among the essential mid-2000s post-hardcore records",
      "Built a devoted fanbase largely independent of mainstream radio play"
    ],
    "tags": [
      "post-hardcore"
    ]
  },
  {
    "slug": "every-time-i-die",
    "name": "Every Time I Die",
    "era": "00s",
    "genre": "Heavy Metal",
    "country": "United States",
    "active": "1998–present",
    "type": "band",
    "bio": "Southern-rock swagger bolted onto metalcore's aggression, with a sense of humor most of the genre's bands didn't bother with. Known for chaotic, southern-rock-tinged live shows that stood apart from the more straightforward metalcore scene around them.",
    "albums": [
      "Hot Damn! (2003)",
      "Gutter Phenomenon (2005)"
    ],
    "achievements": [
      "Regularly ranked among the most respected bands in 2000s metalcore for musicianship",
      "Kerrang! Award nominee",
      "Maintained a cult following across nine studio albums"
    ],
    "tags": [
      "post-hardcore",
      "heavy-metal"
    ]
  },
  {
    "slug": "converge",
    "name": "Converge",
    "era": "90s",
    "genre": "Hardcore Punk",
    "country": "United States",
    "active": "1990–present",
    "type": "band",
    "bio": "Jane Doe is considered one of the essential metalcore records — technical, chaotic and genuinely emotionally devastating. Jane Doe was recorded during vocalist Jacob Bannon's breakup, giving the record's chaos a genuinely personal edge.",
    "albums": [
      "Jane Doe (2001)",
      "You Fail Me (2004)"
    ],
    "achievements": [
      "Jane Doe is consistently ranked among the greatest metalcore albums ever made",
      "Bannon's own label, Deathwish Inc., became a major independent heavy music label",
      "Cited as a direct influence on the entire 2000s mathcore and metalcore scene"
    ],
    "tags": [
      "hardcore-punk",
      "post-hardcore"
    ]
  },
  {
    "slug": "glassjaw",
    "name": "Glassjaw",
    "era": "90s",
    "genre": "Post-Hardcore",
    "country": "United States",
    "active": "1993–present",
    "type": "band",
    "bio": "Long Island post-hardcore whose 2000 debut became a foundational influence on the genre's next decade despite the band's own scarcity of output. Long gaps between releases, sometimes a decade or more, only deepened the band's cult reputation rather than diminishing it.",
    "albums": [
      "Everything You Ever Wanted to Know About Silence (2000)",
      "Worship and Tribute (2002)"
    ],
    "achievements": [
      "Everything You Ever Wanted to Know About Silence is widely cited as a foundational post-hardcore record of the 2000s",
      "Cited directly by Bring Me the Horizon and other 2010s metalcore acts as an influence",
      "Maintained a devoted fanbase despite a famously sparse release schedule"
    ],
    "tags": [
      "post-hardcore"
    ]
  },
  {
    "slug": "thrice",
    "name": "Thrice",
    "era": "90s",
    "genre": "Post-Hardcore",
    "country": "United States",
    "active": "1998–present",
    "type": "band",
    "bio": "Moved from straightforward post-hardcore toward increasingly ambitious, genre-spanning concept records across their career. Released The Alchemy Index, a four-disc concept series each themed around a classical element, across 2007 and 2008.",
    "albums": [
      "The Artist in the Ambulance (2003)",
      "Vheissu (2005)"
    ],
    "achievements": [
      "The Artist in the Ambulance is certified gold in the US",
      "Widely respected for consistently ambitious, genre-expanding concept records",
      "Maintained a dedicated fanbase across two decades of releases"
    ],
    "tags": [
      "post-hardcore"
    ]
  },
  {
    "slug": "afi",
    "name": "AFI",
    "era": "90s",
    "genre": "Hardcore Punk",
    "country": "United States",
    "active": "1991–present",
    "type": "band",
    "bio": "Started in straightforward hardcore before drifting into gothic, new-wave-tinged territory on their biggest commercial records. Frontman Davey Havok's shift toward gothic, new-wave-influenced imagery on Sing the Sorrow marked a deliberate reinvention from the band's hardcore roots.",
    "albums": [
      "Sing the Sorrow (2003)",
      "The Art of Drowning (2000)"
    ],
    "achievements": [
      "Sing the Sorrow is certified platinum in the US",
      "\"Girl's Not Grey\" reached mainstream modern rock radio",
      "Successfully transitioned from hardcore punk roots into gothic rock territory"
    ],
    "tags": [
      "hardcore-punk",
      "gothic-rock"
    ]
  },
  {
    "slug": "rancid",
    "name": "Rancid",
    "era": "90s",
    "genre": "Punk Rock",
    "country": "United States",
    "active": "1991–present",
    "type": "band",
    "bio": "Kept 70s UK punk's spirit alive through the 90s, and leaned into ska on some of the genre's most beloved crossover songs. Turned down a reported million-dollar major label offer in the mid-90s to stay on the independent Epitaph Records.",
    "albums": [
      "...And Out Come the Wolves (1995)",
      "Let's Go (1994)"
    ],
    "achievements": [
      "...And Out Come the Wolves is certified platinum in the US",
      "Widely credited as a key act in punk's mid-90s mainstream resurgence",
      "Grammy nominee, Best Alternative Music Performance"
    ],
    "tags": [
      "punk-rock",
      "ska-punk"
    ]
  },
  {
    "slug": "nofx",
    "name": "NOFX",
    "era": "80s",
    "genre": "Punk Rock",
    "country": "United States",
    "active": "1983–present",
    "type": "band",
    "bio": "Fast, funny, deliberately juvenile punk that became one of the genre's most durable and prolific independent-label success stories. Never signed to a major label across their entire career, remaining independent while still selling millions of records.",
    "albums": [
      "Punk in Drublic (1994)",
      "The Decline (1999)"
    ],
    "achievements": [
      "Punk in Drublic is certified gold in the US, unusually high for an independent-label punk band",
      "Founded Fat Wreck Chords, one of punk's most influential independent labels",
      "Maintained one of punk's longest and most prolific active careers"
    ],
    "tags": [
      "punk-rock",
      "ska-punk"
    ]
  },
  {
    "slug": "bad-religion",
    "name": "Bad Religion",
    "era": "80s",
    "genre": "Hardcore Punk",
    "country": "United States",
    "active": "1979–present",
    "type": "band",
    "bio": "Melodic hardcore built on unusually literate, philosophically minded lyrics — one of the genre's most influential and longest-running acts. Guitarist Brett Gurewitz founded Epitaph Records, which became one of the most important independent punk labels of the 1990s.",
    "albums": [
      "Suffer (1988)",
      "Stranger Than Fiction (1994)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame nominee catalogue",
      "Founded Epitaph Records, a major independent punk label",
      "Widely regarded as one of hardcore punk's most influential and durable bands"
    ],
    "tags": [
      "hardcore-punk"
    ]
  },
  {
    "slug": "social-distortion",
    "name": "Social Distortion",
    "era": "70s",
    "genre": "Punk Rock",
    "country": "United States",
    "active": "1978–present",
    "type": "band",
    "bio": "Fused punk with rockabilly and country twang, giving Southern California punk a distinctly outlaw, roots-rock edge. Frontman Mike Ness's own struggles with addiction and recovery became a recurring theme across the band's catalogue.",
    "albums": [
      "Social Distortion (1990)",
      "White Light White Heat White Trash (1996)"
    ],
    "achievements": [
      "Self-titled 1990 album is certified gold in the US",
      "Widely credited for fusing punk with rockabilly and outlaw country influences",
      "Maintained a consistent cult following across four decades"
    ],
    "tags": [
      "punk-rock"
    ]
  },
  {
    "slug": "descendents",
    "name": "Descendents",
    "era": "70s",
    "genre": "Hardcore Punk",
    "country": "United States",
    "active": "1978–present",
    "type": "band",
    "bio": "Fast, melodic hardcore about girls, coffee and boredom that directly wrote pop punk's entire template a decade before Green Day. Milo Goes to College's title referenced singer Milo Aukerman's real decision to leave the band temporarily to pursue a biology degree.",
    "albums": [
      "Milo Goes to College (1982)",
      "Everything Sucks (1996)"
    ],
    "achievements": [
      "Milo Goes to College is widely credited as directly inventing pop punk's template a decade before Green Day",
      "Cited by name as a direct influence by blink-182 and Green Day",
      "Continued releasing new music across five decades"
    ],
    "tags": [
      "hardcore-punk",
      "pop-punk"
    ]
  },
  {
    "slug": "the-mighty-mighty-bosstones",
    "name": "The Mighty Mighty Bosstones",
    "era": "80s",
    "genre": "Ska Punk",
    "country": "United States",
    "active": "1983–present",
    "type": "band",
    "bio": "Horn-driven ska punk that rode the genre's mid-90s mainstream wave harder and longer than almost anyone else. Rode ska punk's mid-90s mainstream wave alongside Sublime and No Doubt, anchored by their horn section's distinct sound.",
    "albums": [
      "Let's Face It (1997)",
      "Question the Answers (1994)"
    ],
    "achievements": [
      "Let's Face It is certified platinum in the US",
      "\"The Impression That I Get\" reached the Billboard Hot 100 top 40",
      "One of the most commercially successful ska punk bands of the 1990s"
    ],
    "tags": [
      "ska-punk"
    ]
  },
  {
    "slug": "sublime",
    "name": "Sublime",
    "era": "80s",
    "genre": "Ska Punk",
    "country": "United States",
    "active": "1988–1996",
    "type": "band",
    "bio": "Blended ska, punk, reggae and hip-hop into a loose Southern California sound that became massively popular right as the band's frontman died. Frontman Bradley Nowell died of a heroin overdose in 1996, just two months before their self-titled breakthrough album's release.",
    "albums": [
      "Sublime (1996)",
      "40oz. to Freedom (1992)"
    ],
    "achievements": [
      "Self-titled 1996 album is certified 5x platinum in the US",
      "\"Santeria\" and \"What I Got\" became enduring rock radio staples",
      "Estimated 17 million records sold in the US"
    ],
    "tags": [
      "ska-punk"
    ]
  },
  {
    "slug": "sonic-youth",
    "name": "Sonic Youth",
    "era": "80s",
    "genre": "Alternative Rock",
    "country": "United States",
    "active": "1981–2011",
    "type": "band",
    "bio": "Detuned, dissonant guitar experimentation that became a direct bridge between no wave's noise and 90s alternative rock's mainstream breakthrough. Their alternate guitar tunings and detuned experimentation directly shaped the guitar approach of Nirvana and much of 90s alternative rock.",
    "albums": [
      "Daydream Nation (1988)",
      "Goo (1990)"
    ],
    "achievements": [
      "Daydream Nation was added to the National Recording Registry by the Library of Congress",
      "Widely credited as a direct bridge between no wave and mainstream alternative rock",
      "Rolling Stone ranked them among the most influential American bands of their era"
    ],
    "tags": [
      "alternative-rock"
    ]
  },
  {
    "slug": "dinosaur-jr",
    "name": "Dinosaur Jr.",
    "era": "80s",
    "genre": "Alternative Rock",
    "country": "United States",
    "active": "1984–present",
    "type": "band",
    "bio": "J Mascis's wall of guitar feedback over mumbled, melodic vocals directly shaped grunge's guitar tone before grunge had a name. J Mascis's guitar tone and volume directly influenced the sound of grunge before the genre had a name.",
    "albums": [
      "You're Living All Over Me (1987)",
      "Green Mind (1991)"
    ],
    "achievements": [
      "You're Living All Over Me is consistently ranked among the essential alternative rock albums of the 1980s",
      "Cited as a direct influence by Kurt Cobain and My Bloody Valentine",
      "Reunited the classic lineup in 2005 for acclaimed new material"
    ],
    "tags": [
      "alternative-rock"
    ]
  },
  {
    "slug": "husker-du",
    "name": "Hüsker Dü",
    "era": "70s",
    "genre": "Hardcore Punk",
    "country": "United States",
    "active": "1979–1988",
    "type": "band",
    "bio": "Sped hardcore up further and added genuine pop melody underneath — a direct bridge from punk to what became alternative rock. Broke up in 1988 amid internal tension and the death of their manager, just as they were reaching a wider mainstream audience.",
    "albums": [
      "Zen Arcade (1984)",
      "New Day Rising (1985)"
    ],
    "achievements": [
      "Zen Arcade is widely credited as a landmark bridging hardcore punk and alternative rock",
      "Rock and Roll Hall of Fame nominee catalogue",
      "Cited directly as an influence by the Foo Fighters and the Pixies"
    ],
    "tags": [
      "hardcore-punk",
      "alternative-rock"
    ]
  },
  {
    "slug": "the-replacements",
    "name": "The Replacements",
    "era": "70s",
    "genre": "Alternative Rock",
    "country": "United States",
    "active": "1979–1991",
    "type": "band",
    "bio": "Sloppy, deeply felt college rock that became one of the most influential American bands never to have a hit single. Notorious for chaotic, sometimes deliberately sabotaged live shows that undercut their own commercial prospects.",
    "albums": [
      "Let It Be (1984)",
      "Tim (1985)"
    ],
    "achievements": [
      "Let It Be is consistently ranked among the greatest American rock albums ever made",
      "Rock and Roll Hall of Fame nominee catalogue",
      "Widely credited as one of the most influential college rock bands never to have a hit single"
    ],
    "tags": [
      "alternative-rock",
      "punk-rock"
    ]
  },
  {
    "slug": "pixies",
    "name": "Pixies",
    "era": "80s",
    "genre": "Alternative Rock",
    "country": "United States",
    "active": "1986–present",
    "type": "band",
    "bio": "The loud-quiet-loud dynamic on Doolittle became one of the single most copied structural ideas in 90s alternative rock, Nirvana included. Kurt Cobain has repeatedly credited the loud-quiet-loud dynamic on Doolittle as the direct model for \"Smells Like Teen Spirit.\"",
    "albums": [
      "Doolittle (1989)",
      "Surfer Rosa (1988)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame nominee catalogue",
      "Doolittle is consistently ranked among the greatest albums of the 1980s",
      "Cited directly by Nirvana, Radiohead and David Bowie as a major influence"
    ],
    "tags": [
      "alternative-rock"
    ]
  },
  {
    "slug": "big-star",
    "name": "Big Star",
    "era": "70s",
    "genre": "Classic Rock",
    "country": "United States",
    "active": "1971–1978",
    "type": "band",
    "bio": "Sold almost nothing at the time but became one of the most cited influences in power pop, alternative rock and indie for decades after. Sold so few copies on release that the band effectively broke up out of frustration before recording their third album.",
    "albums": [
      "#1 Record (1972)",
      "Radio City (1974)"
    ],
    "achievements": [
      "#1 Record is now regularly ranked among the most influential power pop albums ever made",
      "Cited directly by R.E.M., The Replacements and Teenage Fanclub as a major influence",
      "Subject of the acclaimed 2012 documentary Nothing Can Hurt Me"
    ],
    "tags": [
      "alternative-rock"
    ]
  },
  {
    "slug": "guided-by-voices",
    "name": "Guided by Voices",
    "era": "80s",
    "genre": "Indie Rock",
    "country": "United States",
    "active": "1983–present",
    "type": "band",
    "bio": "Robert Pollard's absurdly prolific lo-fi songwriting made Bee Thousand a foundational text of American indie rock's fidelity-be-damned aesthetic. Robert Pollard worked as a fourth-grade teacher while writing hundreds of songs in his basement before the band found an audience.",
    "albums": [
      "Bee Thousand (1994)",
      "Alien Lanes (1995)"
    ],
    "achievements": [
      "Pollard has released well over 100 albums across his career, one of rock's most prolific songwriting outputs",
      "Bee Thousand is consistently ranked among the essential lo-fi indie rock records",
      "Cited as a direct influence on the 1990s American indie rock underground"
    ],
    "tags": [
      "indie-rock"
    ]
  },
  {
    "slug": "pavement",
    "name": "Pavement",
    "era": "90s",
    "genre": "Indie Rock",
    "country": "United States",
    "active": "1989–1999",
    "type": "band",
    "bio": "Slack, ironic, deliberately unpolished guitar rock that became the single most influential American indie rock band of the 90s. Broke up in 1999 partly due to tension between founder Stephen Malkmus and drummer Bob Nastanovich, reuniting only occasionally since.",
    "albums": [
      "Crooked Rain, Crooked Rain (1994)",
      "Wowee Zowee (1995)"
    ],
    "achievements": [
      "Crooked Rain, Crooked Rain is consistently ranked among the greatest albums of the 1990s",
      "Cited directly by countless 2000s and 2010s indie rock bands as a foundational influence",
      "Rolling Stone ranked them among the most influential American bands of their era"
    ],
    "tags": [
      "indie-rock"
    ]
  },
  {
    "slug": "built-to-spill",
    "name": "Built to Spill",
    "era": "90s",
    "genre": "Indie Rock",
    "country": "United States",
    "active": "1992–present",
    "type": "band",
    "bio": "Extended, guitar-heroics-friendly indie rock out of Idaho that proved the genre didn't have to stay lo-fi to stay independent. Doug Martsch built the band's sound around extended, guitar-solo-driven song structures unusual for indie rock's lo-fi mid-90s scene.",
    "albums": [
      "Perfect from Now On (1997)",
      "Keep It Like a Secret (1999)"
    ],
    "achievements": [
      "Perfect from Now On is regularly ranked among the essential 1990s indie rock records",
      "Cited as a key influence on the 2000s indie rock guitar revival",
      "Maintained a devoted cult following across three decades"
    ],
    "tags": [
      "indie-rock"
    ]
  },
  {
    "slug": "yo-la-tengo",
    "name": "Yo La Tengo",
    "era": "80s",
    "genre": "Indie Rock",
    "country": "United States",
    "active": "1984–present",
    "type": "band",
    "bio": "Genre-agnostic indie rock veterans who've moved between noise, pop and jazz-inflected quiet across a remarkably consistent four-decade catalogue. Married couple Ira Kaplan and Georgia Hubley have led the band since 1984, one of indie rock's longest-running creative partnerships.",
    "albums": [
      "I Can Hear the Heart Beating as One (1997)",
      "And Then Nothing Turned Itself Inside-Out (2000)"
    ],
    "achievements": [
      "I Can Hear the Heart Beating as One is regularly ranked among the essential indie rock albums of the 1990s",
      "Known for genre-spanning between noise, jazz and pop across a remarkably consistent catalogue",
      "Longtime hosts of an annual Hanukkah charity concert series in New York"
    ],
    "tags": [
      "indie-rock"
    ]
  },
  {
    "slug": "wilco",
    "name": "Wilco",
    "era": "90s",
    "genre": "Indie Rock",
    "country": "United States",
    "active": "1994–present",
    "type": "band",
    "bio": "Started in alt-country before Yankee Hotel Foxtrot pushed them into experimental, studio-warped indie rock territory entirely. Their label rejected Yankee Hotel Foxtrot as too uncommercial; the band streamed it free online before it was picked up and released by another label to acclaim.",
    "albums": [
      "Yankee Hotel Foxtrot (2002)",
      "A Ghost Is Born (2004)"
    ],
    "achievements": [
      "Grammy Award for Best Alternative Music Album, 2005 (A Ghost Is Born)",
      "Yankee Hotel Foxtrot is consistently ranked among the greatest albums of the 2000s",
      "Documented in the acclaimed 2002 film I Am Trying to Break Your Heart"
    ],
    "tags": [
      "indie-rock",
      "southern-rock"
    ]
  },
  {
    "slug": "my-morning-jacket",
    "name": "My Morning Jacket",
    "era": "90s",
    "genre": "Indie Rock",
    "country": "United States",
    "active": "1998–present",
    "type": "band",
    "bio": "Reverb-drenched Southern indie rock that mixed jam-band ambition with genuinely strong, hook-driven songwriting. Recorded early albums in a converted grain silo in Kentucky, giving their guitar tone its distinctive reverb-heavy sound.",
    "albums": [
      "Z (2005)",
      "It Still Moves (2003)"
    ],
    "achievements": [
      "Grammy nominee, Best Alternative Music Album",
      "Z appeared on numerous best-of-2005 critics' lists",
      "Regular headliner at major US festivals including Bonnaroo"
    ],
    "tags": [
      "indie-rock",
      "southern-rock"
    ]
  },
  {
    "slug": "the-war-on-drugs",
    "name": "The War on Drugs",
    "era": "00s",
    "genre": "Indie Rock",
    "country": "United States",
    "active": "2005–present",
    "type": "band",
    "bio": "Heartland rock filtered through hazy, synth-laced studio production — Lost in the Dream became one of the 2010s' most acclaimed indie rock records. Founding member Kurt Vile left early on to pursue his own solo career, with Adam Granduciel continuing to lead the band.",
    "albums": [
      "Lost in the Dream (2014)",
      "A Deeper Understanding (2017)"
    ],
    "achievements": [
      "Grammy Award for Best Rock Album, 2018 (A Deeper Understanding)",
      "Lost in the Dream appeared on numerous best-of-2014 critics' lists",
      "Widely credited as reviving heartland rock for a new generation"
    ],
    "tags": [
      "indie-rock"
    ]
  },
  {
    "slug": "real-estate",
    "name": "Real Estate",
    "era": "00s",
    "genre": "Indie Rock",
    "country": "United States",
    "active": "2008–present",
    "type": "band",
    "bio": "Gentle, sun-bleached suburban jangle pop that became one of the defining sounds of early-2010s indie rock. Formed in suburban New Jersey, and much of their early songwriting drew directly on that specific, unglamorous setting.",
    "albums": [
      "Days (2011)",
      "Atlas (2014)"
    ],
    "achievements": [
      "Days appeared on numerous best-of-2011 critics' lists",
      "Regularly credited as central to the early-2010s jangle-pop indie revival",
      "Atlas debuted in the Billboard 200 top 40"
    ],
    "tags": [
      "indie-rock",
      "dream-pop"
    ]
  },
  {
    "slug": "diiv",
    "name": "DIIV",
    "era": "10s",
    "genre": "Shoegaze",
    "country": "United States",
    "active": "2011–present",
    "type": "band",
    "bio": "Shimmering, interlocking guitar lines that helped lead a broader early-2010s shoegaze and dream pop revival. Frontman Zachary Cole Smith's publicized struggles with addiction became intertwined with the band's early media coverage.",
    "albums": [
      "Oshin (2012)",
      "Is the Is Are (2016)"
    ],
    "achievements": [
      "Oshin was widely credited with helping lead an early-2010s shoegaze and dream pop revival",
      "Regularly toured alongside Beach Fossils and other Captured Tracks labelmates",
      "Is the Is Are appeared on numerous best-of-2016 critics' lists"
    ],
    "tags": [
      "shoegaze",
      "dream-pop"
    ]
  },
  {
    "slug": "beach-fossils",
    "name": "Beach Fossils",
    "era": "10s",
    "genre": "Dream Pop",
    "country": "United States",
    "active": "2009–present",
    "type": "band",
    "bio": "Woozy, reverb-soaked guitar pop that became part of the same Brooklyn dream pop scene DIIV and Real Estate emerged from. Frontman Dustin Payseur founded Bayonet Records, later home to acts including Snail Mail and Japanese Breakfast.",
    "albums": [
      "Clash the Truth (2013)",
      "What a Pleasure (2011)"
    ],
    "achievements": [
      "Central to the early-2010s Brooklyn dream pop and jangle-pop scene",
      "Founded the influential independent label Bayonet Records",
      "Clash the Truth appeared on numerous best-of-2013 critics' lists"
    ],
    "tags": [
      "dream-pop",
      "indie-rock"
    ]
  },
  {
    "slug": "best-coast",
    "name": "Best Coast",
    "era": "10s",
    "genre": "Dream Pop",
    "country": "United States",
    "active": "2009–present",
    "type": "band",
    "bio": "Fuzzy, surf-tinged California dream pop built around Bethany Cosentino's direct, unfussy songwriting. Bethany Cosentino built an early following largely through Myspace and blog buzz before signing to Mexican Summer.",
    "albums": [
      "Crazy for You (2010)",
      "The Only Place (2012)"
    ],
    "achievements": [
      "Crazy for You appeared on numerous best-of-2010 critics' lists",
      "Regularly credited as central to the early-2010s lo-fi California dream pop revival",
      "Cosentino later released acclaimed solo material after the band's hiatus"
    ],
    "tags": [
      "dream-pop"
    ]
  },
  {
    "slug": "deafheaven",
    "name": "Deafheaven",
    "era": "10s",
    "genre": "Black Metal",
    "country": "United States",
    "active": "2010–present",
    "type": "band",
    "bio": "Sunbather fused black metal's blast beats and shrieked vocals with shoegaze's melodic haze — a genuinely divisive, genuinely influential hybrid. Sunbather's pink album cover was a deliberate provocation aimed at black metal's traditionally stark, monochrome imagery.",
    "albums": [
      "Sunbather (2013)",
      "New Bermuda (2015)"
    ],
    "achievements": [
      "Sunbather was ranked album of the year by Spin and numerous other outlets in 2013",
      "Grammy nominee, Best Metal Performance",
      "Widely credited as popularizing the \"blackgaze\" fusion of black metal and shoegaze"
    ],
    "tags": [
      "black-metal",
      "shoegaze"
    ]
  },
  {
    "slug": "chelsea-wolfe",
    "name": "Chelsea Wolfe",
    "era": "10s",
    "genre": "Doom Metal",
    "country": "United States",
    "active": "2006–present",
    "type": "solo",
    "bio": "Doom's heaviness filtered through gothic folk atmosphere and a genuinely haunting vocal presence. Blends doom metal's heaviness with folk, industrial and gothic textures across a genre-resistant catalogue.",
    "albums": [
      "Abyss (2015)",
      "Hiss Spun (2017)"
    ],
    "achievements": [
      "Abyss appeared on numerous best-of-2015 metal and rock critics' lists",
      "Collaborated with members of Russian Circles among other heavy music acts",
      "Regularly cited as one of contemporary doom's most distinctive vocalists"
    ],
    "tags": [
      "doom-metal",
      "gothic-rock"
    ]
  },
  {
    "slug": "queens-of-the-stone-age",
    "name": "Queens of the Stone Age",
    "era": "90s",
    "genre": "Stoner Rock",
    "country": "United States",
    "active": "1996–present",
    "type": "band",
    "bio": "Josh Homme's project turned desert-scene stoner rock's grooves into some of the smartest, most structurally strange hard rock of the 2000s. Josh Homme formed the band from the ashes of Kyuss, pulling in collaborators from Screaming Trees, Foo Fighters and Nirvana across various albums.",
    "albums": [
      "Songs for the Deaf (2002)",
      "...Like Clockwork (2013)"
    ],
    "achievements": [
      "Grammy nominee, Best Rock Album, multiple times",
      "Songs for the Deaf is consistently ranked among the essential 2000s rock albums",
      "...Like Clockwork debuted at No. 1 on the Billboard 200"
    ],
    "tags": [
      "stoner-rock",
      "hard-rock"
    ]
  },
  {
    "slug": "kyuss",
    "name": "Kyuss",
    "era": "80s",
    "genre": "Stoner Rock",
    "country": "United States",
    "active": "1987–1995",
    "type": "band",
    "bio": "Recorded generator-powered shows in the California desert and basically invented stoner rock's entire sludgy, downtuned sound. Recorded some of their earliest material at generator-powered parties in the California desert outside Palm Springs.",
    "albums": [
      "Welcome to Sky Valley (1994)",
      "Blues for the Red Sun (1992)"
    ],
    "achievements": [
      "Widely credited as the originators of stoner rock as a genre",
      "Welcome to Sky Valley is consistently ranked among stoner rock's essential records",
      "Members went on to form Queens of the Stone Age and Fu Manchu-adjacent projects"
    ],
    "tags": [
      "stoner-rock"
    ]
  },
  {
    "slug": "eagles-of-death-metal",
    "name": "Eagles of Death Metal",
    "era": "90s",
    "genre": "Garage Rock Revival",
    "country": "United States",
    "active": "1998–present",
    "type": "band",
    "bio": "Josh Homme side project with a tongue-in-cheek name and a genuinely fun, glammy garage rock sound underneath it. Were performing at the Bataclan in Paris during the November 2015 terrorist attack, an experience that reshaped the band's later work.",
    "albums": [
      "Peace Love Death Metal (2004)",
      "Death by Sexy (2006)"
    ],
    "achievements": [
      "Peace Love Death Metal is regularly cited among the more purely fun entries in the Homme-adjacent desert rock catalogue",
      "Returned to the Bataclan for an emotional 2016 concert following the 2015 attack",
      "Josh Homme has produced or contributed to every studio album"
    ],
    "tags": [
      "garage-rock-revival",
      "stoner-rock"
    ]
  },
  {
    "slug": "them-crooked-vultures",
    "name": "Them Crooked Vultures",
    "era": "00s",
    "genre": "Hard Rock",
    "country": "United States",
    "active": "2009–present",
    "type": "band",
    "bio": "A one-off supergroup of Josh Homme, Dave Grohl and John Paul Jones that made exactly one record of pure riff-driven hard rock. Formed in secret and played warm-up club shows under a fake band name before the supergroup's lineup was even confirmed publicly.",
    "albums": [
      "Them Crooked Vultures (2009)"
    ],
    "achievements": [
      "Grammy Award for Best Hard Rock Performance, 2011",
      "Self-titled album debuted in the Billboard 200 top 20",
      "A rare full-length collaboration between three separately legendary rock musicians"
    ],
    "tags": [
      "hard-rock",
      "stoner-rock"
    ]
  },
  {
    "slug": "mastodon",
    "name": "Mastodon",
    "era": "90s",
    "genre": "Sludge Metal",
    "country": "United States",
    "active": "1999–present",
    "type": "band",
    "bio": "Concept albums built on nautical and mythological themes, wrapped around technically ambitious sludge and progressive metal. Each of their early concept albums is built around a different classical element or mythological theme, from Leviathan's whaling narrative onward.",
    "albums": [
      "Leviathan (2004)",
      "Crack the Skye (2009)"
    ],
    "achievements": [
      "Grammy Award for Best Metal Performance, 2018",
      "Leviathan is consistently ranked among the essential progressive metal albums of the 2000s",
      "Grammy nominee across multiple additional albums"
    ],
    "tags": [
      "sludge-metal"
    ]
  },
  {
    "slug": "baroness",
    "name": "Baroness",
    "era": "00s",
    "genre": "Sludge Metal",
    "country": "United States",
    "active": "2003–present",
    "type": "band",
    "bio": "Melodic, almost classic-rock-indebted songwriting layered over sludge metal's weight and distortion. Survived a catastrophic 2012 tour bus crash in the UK that seriously injured several band members, including drummer Allen Blickle who did not return.",
    "albums": [
      "Yellow & Green (2012)",
      "Purple (2015)"
    ],
    "achievements": [
      "Grammy nominee, Best Metal Performance",
      "Purple was ranked album of the year by numerous metal outlets in 2015",
      "Yellow & Green appeared on numerous best-of-2012 critics' lists"
    ],
    "tags": [
      "sludge-metal"
    ]
  },
  {
    "slug": "high-on-fire",
    "name": "High on Fire",
    "era": "90s",
    "genre": "Sludge Metal",
    "country": "United States",
    "active": "1998–present",
    "type": "band",
    "bio": "Formed from Sleep's ashes, pushing stoner metal's riffs into faster, more aggressive sludge and thrash territory. Formed by guitarist Matt Pike after the breakup of Sleep, carrying that band's riff-heavy stoner metal into faster, thrashier territory.",
    "albums": [
      "Blessed Black Wings (2005)",
      "Snakes for the Divine (2010)"
    ],
    "achievements": [
      "Grammy Award for Best Metal Performance, 2019 (Electric Messiah)",
      "Regularly cited among the most respected acts in modern stoner and sludge metal",
      "Matt Pike also leads the acclaimed doom band Sleep"
    ],
    "tags": [
      "sludge-metal",
      "stoner-rock"
    ]
  },
  {
    "slug": "explosions-in-the-sky",
    "name": "Explosions in the Sky",
    "era": "90s",
    "genre": "Post-Rock",
    "country": "United States",
    "active": "1999–present",
    "type": "band",
    "bio": "Instrumental, crescendo-built post-rock that became a go-to soundtrack sound well beyond the genre's usual audience. Their music became widely known through its use in the 2004 film Friday Night Lights, expanding their audience well past post-rock's usual listeners.",
    "albums": [
      "The Earth Is Not a Cold Dead Place (2003)",
      "All of a Sudden I Miss Everyone (2007)"
    ],
    "achievements": [
      "Scored the acclaimed Friday Night Lights film and later TV series",
      "The Earth Is Not a Cold Dead Place is regularly ranked among post-rock's essential records",
      "Built a large following largely through instrumental soundtrack placements"
    ],
    "tags": [
      "post-rock"
    ]
  },
  {
    "slug": "the-black-keys",
    "name": "The Black Keys",
    "era": "00s",
    "genre": "Garage Rock Revival",
    "country": "United States",
    "active": "2001–present",
    "type": "band",
    "bio": "Two guys, a garage and a blues-rock riff — proved the White Stripes formula wasn't a one-band phenomenon. Dan Auerbach and Patrick Carney recorded their earliest albums in a converted Akron, Ohio basement before achieving mainstream success.",
    "albums": [
      "Brothers (2010)",
      "El Camino (2011)"
    ],
    "achievements": [
      "2 Grammy Awards, including Best Alternative Music Album, 2011",
      "Brothers and El Camino both certified platinum in the US",
      "Widely credited alongside The White Stripes for reviving stripped-down blues-rock duos"
    ],
    "tags": [
      "garage-rock-revival"
    ]
  },
  {
    "slug": "cage-the-elephant",
    "name": "Cage the Elephant",
    "era": "00s",
    "genre": "Alternative Rock",
    "country": "United States",
    "active": "2006–present",
    "type": "band",
    "bio": "Kentucky alternative rock that stayed a consistent modern rock radio presence across five albums and counting. Frontman Matt Shultz is known for unpredictable, often chaotic stage performances that became central to the band's live reputation.",
    "albums": [
      "Melophobia (2013)",
      "Thank You, Happy Birthday (2011)"
    ],
    "achievements": [
      "Grammy Award for Best Rock Album, 2017 (Tell Me I'm Pretty)",
      "Multiple No. 1 singles on the Billboard Alternative Songs chart",
      "One of modern rock radio's most consistent 2010s presences"
    ],
    "tags": [
      "alternative-rock"
    ]
  },
  {
    "slug": "alabama-shakes",
    "name": "Alabama Shakes",
    "era": "10s",
    "genre": "Southern Rock",
    "country": "United States",
    "active": "2009–present",
    "type": "band",
    "bio": "Brittany Howard's voice alone made Sound & Color one of the most acclaimed blues-and-soul-inflected rock records of the 2010s. Brittany Howard formed the band while working day jobs in Athens, Alabama, before a grassroots blog following turned into a major-label deal.",
    "albums": [
      "Sound & Color (2015)",
      "Boys & Girls (2012)"
    ],
    "achievements": [
      "3 Grammy Awards, including Best Alternative Music Album, 2016",
      "Sound & Color debuted at No. 1 on the Billboard 200",
      "Howard later launched an acclaimed solo career alongside the band"
    ],
    "tags": [
      "southern-rock",
      "blues"
    ]
  },
  {
    "slug": "gary-clark-jr",
    "name": "Gary Clark Jr.",
    "era": "10s",
    "genre": "Blues",
    "country": "United States",
    "active": "2001–present",
    "type": "solo",
    "bio": "Modern blues-rock guitar playing sharp enough to earn comparisons to Hendrix from the genre's own elder statesmen. Barack Obama personally invited him to perform at the White House in 2010, an early sign of his crossover appeal.",
    "albums": [
      "Blak and Blu (2012)",
      "This Land (2019)"
    ],
    "achievements": [
      "2 Grammy Awards for Best Contemporary Blues Album",
      "Named a torch-bearer for modern blues-rock by B.B. King and Eric Clapton",
      "Performed at the White House and multiple major blues festivals as a career-defining showcase artist"
    ],
    "tags": [
      "blues",
      "hard-rock"
    ]
  },
  {
    "slug": "the-kills",
    "name": "The Kills",
    "era": "00s",
    "genre": "Garage Rock Revival",
    "country": "United States",
    "active": "2000–present",
    "type": "band",
    "bio": "Stripped-down, drum-machine-driven garage blues that ran parallel to the White Stripes' duo formula with a colder, moodier edge. Alison Mosshart also fronts the rock supergroup The Dead Weather alongside Jack White, splitting her time between both projects.",
    "albums": [
      "No Wow (2005)",
      "Midnight Boom (2008)"
    ],
    "achievements": [
      "No Wow appeared on numerous best-of-2005 critics' lists",
      "Built a devoted following as one of the more stripped-down acts of the garage rock revival",
      "Mosshart's dual career with The Dead Weather widened the band's audience"
    ],
    "tags": [
      "garage-rock-revival"
    ]
  },
  {
    "slug": "haim",
    "name": "HAIM",
    "era": "10s",
    "genre": "Indie Rock",
    "country": "United States",
    "active": "2007–present",
    "type": "band",
    "bio": "Three sisters blending 70s soft rock and R&B grooves into some of the 2010s' most critically loved indie rock records. Sisters Este, Danielle and Alana Haim were raised performing together in a family cover band before forming HAIM as teenagers.",
    "albums": [
      "Days Are Gone (2013)",
      "Something to Tell You (2017)"
    ],
    "achievements": [
      "Grammy nominee, Album of the Year, 2021 (Women in Music Pt. III)",
      "Days Are Gone appeared on numerous best-of-2013 critics' lists",
      "Brit Award for International Group"
    ],
    "tags": [
      "indie-rock"
    ]
  },
  {
    "slug": "warpaint",
    "name": "Warpaint",
    "era": "00s",
    "genre": "Indie Rock",
    "country": "United States",
    "active": "2004–present",
    "type": "band",
    "bio": "Hazy, rhythm-forward indie rock built on interlocking guitar lines and a genuinely collaborative songwriting process. Actress Shannyn Sossamon was an early member of the band before departing to focus on acting, ahead of their debut album.",
    "albums": [
      "The Fool (2010)",
      "Warpaint (2014)"
    ],
    "achievements": [
      "The Fool appeared on numerous best-of-2010 critics' lists",
      "Built a devoted following through hazy, rhythm-forward live shows",
      "Regularly cited as a key act in the 2010s indie rock scene's more atmospheric wing"
    ],
    "tags": [
      "indie-rock",
      "dream-pop"
    ]
  },
  {
    "slug": "iggy-pop",
    "name": "Iggy Pop",
    "era": "70s",
    "genre": "Punk Rock",
    "country": "United States",
    "active": "1967–present",
    "type": "solo",
    "bio": "The Stooges' frontman turned solo, and his feral stage presence became the direct template for punk performance itself. David Bowie personally produced and co-wrote much of Iggy Pop's most acclaimed solo material during their mid-70s Berlin period together.",
    "albums": [
      "The Idiot (1977)",
      "Lust for Life (1977)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2010, as a member of The Stooges",
      "Widely dubbed \"the Godfather of Punk\" by the rock press",
      "Grammy Lifetime Achievement Award nominee catalogue"
    ],
    "tags": [
      "punk-rock",
      "hard-rock"
    ]
  },
  {
    "slug": "the-stooges",
    "name": "The Stooges",
    "era": "60s",
    "genre": "Punk Rock",
    "country": "United States",
    "active": "1967–1974",
    "type": "band",
    "bio": "Sold almost nothing at the time but Fun House is now considered one of the direct blueprints for punk rock as a genre. Sold poorly on release and broke up by 1974, only to be rediscovered as a foundational influence during punk's mid-70s emergence.",
    "albums": [
      "Fun House (1970)",
      "The Stooges (1969)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2010",
      "Fun House is consistently ranked among the most influential proto-punk albums ever made",
      "Cited directly by the Sex Pistols and Ramones as a founding influence"
    ],
    "tags": [
      "punk-rock",
      "hard-rock"
    ]
  },
  {
    "slug": "mc5",
    "name": "MC5",
    "era": "60s",
    "genre": "Punk Rock",
    "country": "United States",
    "active": "1963–1972",
    "type": "band",
    "bio": "Openly political Detroit proto-punk played at maximum volume — Kick Out the Jams is a direct ancestor of both punk and hard rock. Openly aligned with the radical White Panther Party, making them one of the most explicitly political rock bands of the late 1960s.",
    "albums": [
      "Kick Out the Jams (1969)",
      "Back in the USA (1970)"
    ],
    "achievements": [
      "Kick Out the Jams is widely credited as a direct blueprint for both punk and hard rock",
      "Detroit Sound Conservancy honorees for their influence on the city's music scene",
      "Cited directly by the Ramones and Rage Against the Machine as an influence"
    ],
    "tags": [
      "punk-rock",
      "hard-rock"
    ]
  },
  {
    "slug": "lou-reed",
    "name": "Lou Reed",
    "era": "70s",
    "genre": "Alternative Rock",
    "country": "United States",
    "active": "1964–2013",
    "type": "solo",
    "bio": "Left the Velvet Underground and kept writing unflinching, street-level songwriting that shaped punk and alternative rock for decades after. Transformer, produced by David Bowie, gave him his only major commercial hit with \"Walk on the Wild Side\" despite its then-taboo subject matter.",
    "albums": [
      "Transformer (1972)",
      "Berlin (1973)"
    ],
    "achievements": [
      "Rock and Roll Hall of Fame inductee, 2015, as a solo artist, and 1996 with The Velvet Underground",
      "Grammy Lifetime Achievement Award nominee catalogue",
      "Rolling Stone ranked him among the greatest songwriters in rock history"
    ],
    "tags": [
      "alternative-rock",
      "punk-rock"
    ]
  },
  {
    "slug": "beck",
    "name": "Beck",
    "era": "90s",
    "genre": "Alternative Rock",
    "country": "United States",
    "active": "1988–present",
    "type": "solo",
    "bio": "Genre-hopping between folk, hip-hop and noise within the same album made Odelay one of the 90s' most inventive alternative rock records. \"Loser,\" his breakthrough single, was recorded almost as a joke in a friend's kitchen before becoming an unexpected radio hit.",
    "albums": [
      "Odelay (1996)",
      "Sea Change (2002)"
    ],
    "achievements": [
      "Grammy Award for Album of the Year, 2015 (Morning Phase)",
      "Odelay won 2 Grammy Awards including Best Alternative Music Album",
      "Regularly ranked among the most inventive American songwriters of the 1990s"
    ],
    "tags": [
      "alternative-rock"
    ]
  },
  {
    "slug": "elliott-smith",
    "name": "Elliott Smith",
    "era": "90s",
    "genre": "Indie Folk",
    "country": "United States",
    "active": "1991–2003",
    "type": "solo",
    "bio": "Whispered, devastatingly direct songwriting over fingerpicked guitar became a foundational reference point for an entire generation of indie folk artists. His song \"Miss Misery,\" featured in Good Will Hunting, earned him a surprise Academy Award nomination in 1998.",
    "albums": [
      "Either/Or (1997)",
      "XO (1998)"
    ],
    "achievements": [
      "Academy Award nominee, Best Original Song, 1998",
      "Either/Or is consistently ranked among the essential indie folk albums of the 1990s",
      "Cited as a foundational influence on an entire generation of confessional singer-songwriters"
    ],
    "tags": [
      "indie-folk"
    ]
  },
  {
    "slug": "cat-power",
    "name": "Cat Power",
    "era": "90s",
    "genre": "Indie Folk",
    "country": "United States",
    "active": "1992–present",
    "type": "solo",
    "bio": "Chan Marshall's raw, unpredictable live performances and hushed songwriting made her one of indie folk's most singular voices. Chan Marshall's early live shows were notoriously unpredictable, sometimes ending mid-song, adding to her cult mystique.",
    "albums": [
      "Moon Pix (1998)",
      "The Greatest (2006)"
    ],
    "achievements": [
      "Moon Pix is regularly ranked among the essential indie folk records of the 1990s",
      "NME and Pitchfork both named her among the most influential female singer-songwriters of her generation",
      "The Greatest earned some of her widest mainstream critical acclaim"
    ],
    "tags": [
      "indie-folk"
    ]
  },
  {
    "slug": "st-vincent",
    "name": "St. Vincent",
    "era": "00s",
    "genre": "Alternative Rock",
    "country": "United States",
    "active": "2003–present",
    "type": "solo",
    "bio": "Annie Clark's precise, angular guitar playing and increasingly theatrical persona made her one of the 2010s' most acclaimed alternative rock artists. Collaborated with David Byrne of Talking Heads on the 2012 album Love This Giant before her self-titled breakthrough.",
    "albums": [
      "St. Vincent (2014)",
      "Strange Mercy (2011)"
    ],
    "achievements": [
      "3 Grammy Awards, including Best Alternative Music Album, twice",
      "Self-titled 2014 album debuted in the Billboard 200 top 20",
      "Widely regarded as one of the most acclaimed guitarists of her generation"
    ],
    "tags": [
      "alternative-rock"
    ]
  },
  {
    "slug": "sharon-van-etten",
    "name": "Sharon Van Etten",
    "era": "00s",
    "genre": "Indie Folk",
    "country": "United States",
    "active": "2008–present",
    "type": "solo",
    "bio": "Started in hushed confessional folk before gradually pushing toward fuller, more rock-oriented production over successive albums. Left an emotionally abusive relationship before recording her earliest material, a period that directly shaped her confessional early songwriting.",
    "albums": [
      "Are We There (2014)",
      "Tramp (2012)"
    ],
    "achievements": [
      "Are We There appeared on numerous best-of-2014 critics' lists",
      "Regularly cited as a key voice in the 2010s indie folk revival",
      "Later branched into acting alongside her music career"
    ],
    "tags": [
      "indie-folk"
    ]
  },
  {
    "slug": "angel-olsen",
    "name": "Angel Olsen",
    "era": "10s",
    "genre": "Indie Folk",
    "country": "United States",
    "active": "2010–present",
    "type": "solo",
    "bio": "Moved from stark, reverb-heavy folk to fuller, more theatrical rock arrangements without losing her distinctive vocal power. Began her career singing backup for Bonnie \"Prince\" Billy before launching her own acclaimed solo work.",
    "albums": [
      "My Woman (2016)",
      "Burn Your Fire for No Witness (2014)"
    ],
    "achievements": [
      "My Woman appeared on numerous best-of-2016 critics' lists",
      "Grammy nominee catalogue honoree",
      "Regularly ranked among the most distinctive vocalists of the 2010s indie folk scene"
    ],
    "tags": [
      "indie-folk"
    ]
  },
  {
    "slug": "mitski",
    "name": "Mitski",
    "era": "10s",
    "genre": "Indie Rock",
    "country": "United States",
    "active": "2012–present",
    "type": "solo",
    "bio": "Be the Cowboy's compressed, emotionally intense songwriting made her one of the decade's most influential indie rock voices. Be the Cowboy became a surprise streaming phenomenon years after release, driven largely by a viral TikTok resurgence of \"Nobody.\"",
    "albums": [
      "Be the Cowboy (2018)",
      "Puberty 2 (2016)"
    ],
    "achievements": [
      "Be the Cowboy appeared on numerous best-of-2018 critics' lists, including Pitchfork's top albums of the decade",
      "Grammy nominee catalogue honoree",
      "Regularly ranked among the most influential indie rock songwriters of her generation"
    ],
    "tags": [
      "indie-rock",
      "indie-folk"
    ]
  },
  {
    "slug": "big-thief",
    "name": "Big Thief",
    "era": "10s",
    "genre": "Indie Folk",
    "country": "United States",
    "active": "2015–present",
    "type": "band",
    "bio": "Adrianne Lenker's intimate songwriting over loose, organic arrangements made them one of the most acclaimed indie folk bands of the late 2010s. Adrianne Lenker also maintains an acclaimed parallel solo career, releasing intimate folk records alongside the band's work.",
    "albums": [
      "U.F.O.F. (2019)",
      "Two Hands (2019)"
    ],
    "achievements": [
      "2 Grammy nominations, including Best Alternative Music Album",
      "U.F.O.F. and Two Hands both appeared on numerous best-of-2019 critics' lists",
      "Regularly ranked among the most acclaimed indie folk bands of the late 2010s"
    ],
    "tags": [
      "indie-folk"
    ]
  },
  {
    "slug": "julien-baker",
    "name": "Julien Baker",
    "era": "10s",
    "genre": "Indie Folk",
    "country": "United States",
    "active": "2013–present",
    "type": "solo",
    "bio": "Spare, confessional indie folk built around faith and addiction that made her a defining voice of the genre's mid-2010s wave. Also performs as one third of the supergroup boygenius alongside Phoebe Bridgers and Lucy Dacus.",
    "albums": [
      "Turn Out the Lights (2017)",
      "Sprained Ankle (2015)"
    ],
    "achievements": [
      "Turn Out the Lights appeared on numerous best-of-2017 critics' lists",
      "Grammy Award winner, 2024, as part of boygenius",
      "Regularly cited for unusually direct, confessional songwriting about faith and recovery"
    ],
    "tags": [
      "indie-folk"
    ]
  },
  {
    "slug": "lucy-dacus",
    "name": "Lucy Dacus",
    "era": "10s",
    "genre": "Indie Rock",
    "country": "United States",
    "active": "2015–present",
    "type": "solo",
    "bio": "Sharp, narrative-driven indie rock songwriting that made her one third of boygenius alongside a strong solo catalogue. Also performs as one third of the supergroup boygenius alongside Phoebe Bridgers and Julien Baker.",
    "albums": [
      "Historian (2018)",
      "Home Video (2021)"
    ],
    "achievements": [
      "Grammy Award winner, 2024, as part of boygenius",
      "Historian appeared on numerous best-of-2018 critics' lists",
      "Regularly ranked among the sharpest narrative songwriters of her generation"
    ],
    "tags": [
      "indie-rock",
      "indie-folk"
    ]
  },
  {
    "slug": "soccer-mommy",
    "name": "Soccer Mommy",
    "era": "10s",
    "genre": "Indie Rock",
    "country": "United States",
    "active": "2015–present",
    "type": "solo",
    "bio": "Sophie Allison's bedroom-pop-indebted indie rock brought 90s alternative rock textures into a distinctly online songwriting voice. Began releasing music independently on Bandcamp as a teenager before signing to Fat Possum Records.",
    "albums": [
      "Clean (2018)",
      "Color Theory (2020)"
    ],
    "achievements": [
      "Clean appeared on numerous best-of-2018 critics' lists",
      "Regularly cited as central to the late-2010s bedroom-indie revival",
      "Color Theory earned some of her widest mainstream critical acclaim"
    ],
    "tags": [
      "indie-rock"
    ]
  },
  {
    "slug": "snail-mail",
    "name": "Snail Mail",
    "era": "10s",
    "genre": "Indie Rock",
    "country": "United States",
    "active": "2015–present",
    "type": "solo",
    "bio": "Lush, in her late teens when it came out, became one of the most acclaimed indie rock debuts of 2018. Lindsey Jordan was still a teenager attending high school when Lush was recorded and released to widespread acclaim.",
    "albums": [
      "Lush (2018)",
      "Valentine (2021)"
    ],
    "achievements": [
      "Lush appeared on numerous best-of-2018 critics' lists as one of the year's most acclaimed debuts",
      "Valentine appeared on numerous best-of-2021 critics' lists",
      "Regularly cited among the most promising young guitarists of her generation"
    ],
    "tags": [
      "indie-rock"
    ]
  },
  {
    "slug": "japanese-breakfast",
    "name": "Japanese Breakfast",
    "era": "10s",
    "genre": "Indie Rock",
    "country": "United States",
    "active": "2013–present",
    "type": "solo",
    "bio": "Michelle Zauner's project moved from grief-soaked bedroom indie rock into increasingly lush, dream-pop-adjacent territory. Michelle Zauner's 2021 memoir Crying in H Mart became a New York Times bestseller, expanding her audience well beyond music.",
    "albums": [
      "Soft Sounds from Another Planet (2017)",
      "Jubilee (2021)"
    ],
    "achievements": [
      "Grammy nominee, Best New Artist and Best Alternative Music Album, 2022",
      "Jubilee appeared on numerous best-of-2021 critics' lists",
      "Crying in H Mart spent over a year on the New York Times bestseller list"
    ],
    "tags": [
      "indie-rock"
    ]
  },
  {
    "slug": "car-seat-headrest",
    "name": "Car Seat Headrest",
    "era": "10s",
    "genre": "Indie Rock",
    "country": "United States",
    "active": "2010–present",
    "type": "solo",
    "bio": "Will Toledo's prolific Bandcamp output turned into one of indie rock's most acclaimed young songwriting voices of the mid-2010s. Will Toledo self-released over a dozen albums on Bandcamp before signing to Matador Records and re-recording Teens of Denial for wider release.",
    "albums": [
      "Teens of Denial (2016)",
      "Teens of Style (2015)"
    ],
    "achievements": [
      "Teens of Denial appeared on numerous best-of-2016 critics' lists",
      "One of the most prolific and acclaimed Bandcamp-era indie rock songwriters",
      "Twin Fantasy (2018 re-recording) was widely reassessed as a genre landmark"
    ],
    "tags": [
      "indie-rock"
    ]
  },
  {
    "slug": "kurt-vile",
    "name": "Kurt Vile",
    "era": "00s",
    "genre": "Indie Rock",
    "country": "United States",
    "active": "2003–present",
    "type": "solo",
    "bio": "Hazy, guitar-heavy indie rock delivered with a deliberately unhurried, stream-of-consciousness songwriting style. A founding member of The War on Drugs before departing early on to focus on his prolific solo career.",
    "albums": [
      "Wakin on a Pretty Daze (2013)",
      "Smoke Ring for My Halo (2011)"
    ],
    "achievements": [
      "Wakin on a Pretty Daze appeared on numerous best-of-2013 critics' lists",
      "Grammy nominee catalogue honoree",
      "Regularly ranked among the most distinctive guitarists of the 2010s indie rock scene"
    ],
    "tags": [
      "indie-rock"
    ]
  },
  {
    "slug": "yeah-yeah-yeahs",
    "name": "Yeah Yeah Yeahs",
    "era": "00s",
    "genre": "Garage Rock Revival",
    "country": "United States",
    "active": "2000–present",
    "type": "band",
    "bio": "Karen O's ferocious stage presence made this trio one of the garage rock revival's most exciting live acts. Karen O's confrontational, often physically intense live shows made the band one of the most talked-about acts of New York's early-2000s scene.",
    "albums": [
      "Fever to Tell (2003)",
      "It's Blitz! (2009)"
    ],
    "achievements": [
      "Grammy nominee, Best Alternative Music Album",
      "Fever to Tell is consistently ranked among the essential garage rock revival records",
      "\"Maps\" is regularly ranked among the 2000s' most acclaimed rock songs"
    ],
    "tags": [
      "garage-rock-revival"
    ]
  },
  {
    "slug": "tv-on-the-radio",
    "name": "TV on the Radio",
    "era": "00s",
    "genre": "Indie Rock",
    "country": "United States",
    "active": "2001–present",
    "type": "band",
    "bio": "Blended art-rock, doo-wop and noise into one of the most genuinely original indie rock sounds of the mid-2000s. Founding member Gerard Smith died of lung cancer in 2011, just days after the release of Nine Types of Light.",
    "albums": [
      "Return to Cookie Mountain (2006)",
      "Dear Science (2008)"
    ],
    "achievements": [
      "Dear Science was named album of the year by numerous major outlets in 2008",
      "Grammy nominee, Best Alternative Music Album",
      "Widely credited as one of the most genuinely original bands of the mid-2000s indie rock scene"
    ],
    "tags": [
      "indie-rock"
    ]
  },
  {
    "slug": "spoon",
    "name": "Spoon",
    "era": "90s",
    "genre": "Indie Rock",
    "country": "United States",
    "active": "1993–present",
    "type": "band",
    "bio": "Minimalist, endlessly tight indie rock songwriting that's stayed critically beloved across more than a dozen albums. Maintained a remarkably consistent critical reputation across more than a dozen albums without ever having a major commercial hit single.",
    "albums": [
      "Kill the Moonlight (2002)",
      "Gimme Fiction (2005)"
    ],
    "achievements": [
      "Ga Ga Ga Ga Ga was ranked among the best albums of 2007 by numerous major outlets",
      "Regularly cited as one of the most consistently acclaimed American rock bands of the 2000s",
      "Metacritic's highest-average-scoring active rock band for several years running"
    ],
    "tags": [
      "indie-rock"
    ]
  },
  {
    "slug": "the-national",
    "name": "The National",
    "era": "90s",
    "genre": "Indie Rock",
    "country": "United States",
    "active": "1999–present",
    "type": "band",
    "bio": "Matt Berninger's baritone over tense, literary indie rock arrangements made Boxer one of the genre's defining mid-2000s records. Formed in Cincinnati before relocating to Brooklyn, where they became central to that city's mid-2000s indie rock scene.",
    "albums": [
      "Boxer (2007)",
      "High Violet (2010)"
    ],
    "achievements": [
      "Grammy Award for Best Alternative Music Album, 2018 (Sleep Well Beast)",
      "High Violet debuted in the Billboard 200 top 5",
      "Boxer is consistently ranked among the essential indie rock albums of the 2000s"
    ],
    "tags": [
      "indie-rock"
    ]
  },
  {
    "slug": "grizzly-bear",
    "name": "Grizzly Bear",
    "era": "00s",
    "genre": "Indie Rock",
    "country": "United States",
    "active": "2002–present",
    "type": "band",
    "bio": "Intricate vocal harmonies and meticulous studio arrangements made Veckatimest one of indie rock's most acclaimed art-pop records. \"Two Weeks\" was licensed for a widely seen Volkswagen commercial, becoming an unexpected mainstream introduction to the band.",
    "albums": [
      "Veckatimest (2009)",
      "Shields (2012)"
    ],
    "achievements": [
      "Veckatimest debuted in the Billboard 200 top 10",
      "Grammy nominee catalogue honoree",
      "Regularly ranked among the most meticulously produced indie rock records of the 2000s"
    ],
    "tags": [
      "indie-rock"
    ]
  },
  {
    "slug": "dirty-projectors",
    "name": "Dirty Projectors",
    "era": "00s",
    "genre": "Indie Rock",
    "country": "United States",
    "active": "2002–present",
    "type": "band",
    "bio": "Angular, unpredictable indie rock built on unusual vocal arrangements and a genuine disregard for conventional song structure. Founder Dave Longstreth has treated the project as an ever-shifting lineup and sound rather than a fixed band identity.",
    "albums": [
      "Bitte Orca (2009)",
      "Swing Lo Magellan (2012)"
    ],
    "achievements": [
      "Bitte Orca appeared on numerous best-of-2009 critics' lists",
      "Regularly cited as one of the most structurally inventive indie rock acts of its era",
      "Collaborated with Björk and Solange among other prominent artists"
    ],
    "tags": [
      "indie-rock"
    ]
  },
  {
    "slug": "beach-house",
    "name": "Beach House",
    "era": "00s",
    "genre": "Dream Pop",
    "country": "United States",
    "active": "2004–present",
    "type": "band",
    "bio": "Slow, hazy organ-and-guitar dream pop that became one of the genre's most consistently acclaimed catalogues of the 2000s and 2010s. Maintained a famously private, media-shy public profile even as their audience grew steadily across a decade of releases.",
    "albums": [
      "Teen Dream (2010)",
      "Bloom (2012)"
    ],
    "achievements": [
      "Bloom and Depression Cherry both appeared on numerous best-of critics' lists in their respective years",
      "Regularly ranked among the most influential dream pop acts of the 2000s and 2010s",
      "Maintained one of indie rock's most consistent critical track records across seven studio albums"
    ],
    "tags": [
      "dream-pop"
    ]
  }
];
