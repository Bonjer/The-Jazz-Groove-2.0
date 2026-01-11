/**
 * Channel configuration for The Jazz Groove
 * Design Lead: Professional UX with unique artwork per track
 * Hero images: Horizontal/landscape format for proper display
 * All images verified via Wikipedia API - Wikimedia Commons
 */

export const CHANNELS = {
  mix1: {
    id: 'mix1',
    name: 'Mix 1',
    description: 'Laid-back instrumental jazz',
    heroTitle: 'Laid-Back Jazz',
    heroArtist: 'New Orleans Jazz',
    heroCredit: 'The Spotted Cat Music Club, New Orleans',
    heroSource: 'Wikimedia Commons',
    stream: 'https://knkx-live-a.edge.audiocdn.com/6285_128k',
    streamName: 'Jazz24',
    color: '#d4a84b',
    heroImage: 'https://upload.wikimedia.org/wikipedia/commons/f/f4/The_Spotted_Cat_New_Orleans_2015_-_Shotgun_Jazz_Band.jpg'
  },
  mix2: {
    id: 'mix2',
    name: 'Mix 2',
    description: 'Alternate instrumental jazz mix',
    heroTitle: 'Jazz Essentials',
    heroArtist: 'Live Jazz Ensemble',
    heroCredit: 'Jazz Ensemble Performance',
    heroSource: 'Wikimedia Commons',
    stream: 'https://jazz-wr01.ice.infomaniak.ch/jazz-wr01-128.mp3',
    streamName: 'TSF Jazz',
    color: '#d4a84b',
    heroImage: 'https://upload.wikimedia.org/wikipedia/commons/3/3f/Jazz_ensemble_Juicy_Connotation_performing_in_Madison_New_Jersey.jpg'
  },
  dreams: {
    id: 'dreams',
    name: 'Dreams',
    description: 'Soft jazz for sleep',
    heroTitle: 'Dreamy Jazz',
    heroArtist: 'Jazz Club Roma',
    heroCredit: 'Elegance Cafe Jazz Club, Rome',
    heroSource: 'Wikimedia Commons',
    stream: 'https://streaming.radio.co/s774887f7b/listen',
    streamName: 'JazzRadio Berlin',
    color: '#d4a84b',
    heroImage: 'https://upload.wikimedia.org/wikipedia/commons/d/df/Elegance-cafe-jazz-club-roma-2025.jpg'
  },
  gems: {
    id: 'gems',
    name: 'Gems',
    description: 'Vocal standards',
    heroTitle: 'Vocal Standards',
    heroArtist: 'Big Band Jazz',
    heroCredit: 'Bergen Big Band',
    heroSource: 'Wikimedia Commons',
    stream: 'https://jazz-wr05.ice.infomaniak.ch/jazz-wr05-128.mp3',
    streamName: 'Contemporary Jazz',
    color: '#d4a84b',
    heroImage: 'https://upload.wikimedia.org/wikipedia/commons/9/9d/Bergen_Big_Band_1.jpg'
  },
  smooth: {
    id: 'smooth',
    name: 'Smooth Jazz',
    description: 'Singers & instrumentalists',
    heroTitle: 'Smooth & Soulful',
    heroArtist: 'Jazz at Lincoln Center',
    heroCredit: 'Jazz at Lincoln Center, NYC',
    heroSource: 'Wikimedia Commons',
    stream: 'https://icecast.radiofrance.fr/francemusiquelajazz-hifi.aac',
    streamName: 'France Musique Jazz',
    color: '#d4a84b',
    heroImage: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Jazz_at_Lincoln_Center_%2851395662326%29.jpg/1920px-Jazz_at_Lincoln_Center_%2851395662326%29.jpg'
  }
};

export const CHANNEL_ORDER = ['mix1', 'mix2', 'dreams', 'gems', 'smooth'];

/**
 * Sample track data with UNIQUE artwork for each track
 * Professional UX: Each track displays a distinct artist photo
 * All URLs verified via Wikipedia API
 */
export const SAMPLE_TRACKS = {
  mix1: [
    {
      title: 'So What',
      artist: 'Miles Davis',
      album: 'Kind of Blue',
      timestamp: 'an hour ago',
      artwork: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Miles_Davis_by_Palumbo_cropped.jpg/300px-Miles_Davis_by_Palumbo_cropped.jpg'
    },
    {
      title: 'Take Five',
      artist: 'Dave Brubeck',
      album: 'Time Out',
      timestamp: '2 hours ago',
      artwork: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Dave_Brubeck_%281964%29.jpg/300px-Dave_Brubeck_%281964%29.jpg'
    },
    {
      title: 'Blue Train',
      artist: 'John Coltrane',
      album: 'Blue Train',
      timestamp: '3 hours ago',
      artwork: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/John_Coltrane_1963_cropped_ver2.jpg/300px-John_Coltrane_1963_cropped_ver2.jpg'
    },
    {
      title: 'Maiden Voyage',
      artist: 'Herbie Hancock',
      album: 'Maiden Voyage',
      timestamp: '4 hours ago',
      artwork: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Herbie_Hancock_2023.jpg/300px-Herbie_Hancock_2023.jpg'
    },
    {
      title: 'Footprints',
      artist: 'Wayne Shorter',
      album: "Adam's Apple",
      timestamp: '5 hours ago',
      artwork: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/Wayne-Shorter_in_Amsterdam%2C_1980.jpg/300px-Wayne-Shorter_in_Amsterdam%2C_1980.jpg'
    },
    {
      title: 'Waltz for Debby',
      artist: 'Bill Evans',
      album: 'Waltz for Debby',
      timestamp: '6 hours ago',
      artwork: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/Bill_Evans_%281961_publicity_photo_by_Steve_Schapiro%29.jpg/300px-Bill_Evans_%281961_publicity_photo_by_Steve_Schapiro%29.jpg'
    }
  ],
  mix2: [
    {
      title: 'Spain',
      artist: 'Chick Corea',
      album: 'Light as a Feather',
      timestamp: 'an hour ago',
      artwork: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Chick_Corea_%28ZMF_2019%29_IMGP8025_%28cropped%29.jpg/300px-Chick_Corea_%28ZMF_2019%29_IMGP8025_%28cropped%29.jpg'
    },
    {
      title: "Round Midnight",
      artist: 'Thelonious Monk',
      album: "Monk's Music",
      timestamp: '2 hours ago',
      artwork: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/Thelonious_Monk%2C_Minton%27s_Playhouse%2C_New_York%2C_N.Y.%2C_ca._Sept._1947_%28William_P._Gottlieb_06191%29.jpg/300px-Thelonious_Monk%2C_Minton%27s_Playhouse%2C_New_York%2C_N.Y.%2C_ca._Sept._1947_%28William_P._Gottlieb_06191%29.jpg'
    },
    {
      title: 'Bumpin on Sunset',
      artist: 'Wes Montgomery',
      album: 'Bumpin',
      timestamp: '3 hours ago',
      artwork: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Wes_Montgomery_%281967_Gibson_portrait%29.jpg/300px-Wes_Montgomery_%281967_Gibson_portrait%29.jpg'
    },
    {
      title: 'Moanin',
      artist: 'Art Blakey',
      album: 'Moanin',
      timestamp: '4 hours ago',
      artwork: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Art_blakey_studio_portrait.jpg/300px-Art_blakey_studio_portrait.jpg'
    },
    {
      title: 'St. Thomas',
      artist: 'Sonny Rollins',
      album: 'Saxophone Colossus',
      timestamp: '5 hours ago',
      artwork: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Sonny_Rollins_2011.jpg/300px-Sonny_Rollins_2011.jpg'
    }
  ],
  dreams: [
    {
      title: 'My Funny Valentine',
      artist: 'Chet Baker',
      album: 'Chet Baker Sings',
      timestamp: 'an hour ago',
      artwork: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Chet_Baker_%281955_portrait%29.jpg/300px-Chet_Baker_%281955_portrait%29.jpg'
    },
    {
      title: 'Misty',
      artist: 'Erroll Garner',
      album: 'Concert by the Sea',
      timestamp: '2 hours ago',
      artwork: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Erroll_Garner_1947.jpg/300px-Erroll_Garner_1947.jpg'
    },
    {
      title: 'In a Sentimental Mood',
      artist: 'Duke Ellington',
      album: 'Duke Ellington & John Coltrane',
      timestamp: '3 hours ago',
      artwork: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Duke_Ellington_-_publicity.JPG/300px-Duke_Ellington_-_publicity.JPG'
    },
    {
      title: 'Moon River',
      artist: 'Oscar Peterson',
      album: 'We Get Requests',
      timestamp: '4 hours ago',
      artwork: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Oscar_Peterson.jpg/300px-Oscar_Peterson.jpg'
    },
    {
      title: 'Poinciana',
      artist: 'Ahmad Jamal',
      album: 'But Not for Me',
      timestamp: '5 hours ago',
      artwork: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Ahmad_Jamal_KK.jpg/300px-Ahmad_Jamal_KK.jpg'
    }
  ],
  gems: [
    {
      title: 'The Way You Look Tonight',
      artist: 'Tony Bennett',
      album: 'I Left My Heart in San Francisco',
      timestamp: 'an hour ago',
      artwork: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/Tony_Bennett_7_%2849491947111%29.jpg/300px-Tony_Bennett_7_%2849491947111%29.jpg'
    },
    {
      title: 'Fly Me to the Moon',
      artist: 'Frank Sinatra',
      album: 'It Might as Well Be Swing',
      timestamp: '2 hours ago',
      artwork: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Frank_Sinatra_%281957_studio_portrait_close-up%29.jpg/300px-Frank_Sinatra_%281957_studio_portrait_close-up%29.jpg'
    },
    {
      title: 'The Girl from Ipanema',
      artist: 'Stan Getz & Astrud Gilberto',
      album: 'Getz/Gilberto',
      timestamp: '3 hours ago',
      artwork: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Stan_Getz%2C_tenor_saxophonist_at_Kastrup_Airport_CPH%2C_Copenhagen_%28cropped%29.jpg/300px-Stan_Getz%2C_tenor_saxophonist_at_Kastrup_Airport_CPH%2C_Copenhagen_%28cropped%29.jpg'
    },
    {
      title: 'Summertime',
      artist: 'Ella Fitzgerald',
      album: 'Porgy and Bess',
      timestamp: '4 hours ago',
      artwork: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Ella_Fitzgerald_6_%28cropped%29.jpg/300px-Ella_Fitzgerald_6_%28cropped%29.jpg'
    },
    {
      title: "What a Wonderful World",
      artist: "Louis Armstrong",
      album: "What a Wonderful World",
      timestamp: "5 hours ago",
      artwork: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Louis_Armstrong_in_Color_%28restored%29.jpg/300px-Louis_Armstrong_in_Color_%28restored%29.jpg"
    },
    {
      title: "Unforgettable",
      artist: "Nat King Cole",
      album: "Unforgettable",
      timestamp: "6 hours ago",
      artwork: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Nat_King_Cole_1947.jpg/300px-Nat_King_Cole_1947.jpg"
    }
  ],
  smooth: [
    {
      title: 'The Look of Love',
      artist: 'Diana Krall',
      album: 'The Look of Love',
      timestamp: 'an hour ago',
      artwork: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Diana_krall.jpg/300px-Diana_krall.jpg'
    },
    {
      title: "Breezin'",
      artist: 'George Benson',
      album: "Breezin'",
      timestamp: '2 hours ago',
      artwork: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/GeorgeBensonSept2011.jpg/300px-GeorgeBensonSept2011.jpg'
    },
    {
      title: 'A Night in Tunisia',
      artist: 'Dizzy Gillespie',
      album: 'A Night in Tunisia',
      timestamp: '3 hours ago',
      artwork: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Dizzy_Gillespie_by_Carl_Van_Vechten_%28cropped%29_%282%29.jpg/300px-Dizzy_Gillespie_by_Carl_Van_Vechten_%28cropped%29_%282%29.jpg'
    },
    {
      title: 'April in Paris',
      artist: 'Count Basie',
      album: 'April in Paris',
      timestamp: '4 hours ago',
      artwork: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Count_Basie_%281955_Kriegsmann_portrait_-_square_crop%29.jpg/300px-Count_Basie_%281955_Kriegsmann_portrait_-_square_crop%29.jpg'
    },
    {
      title: 'Giant Steps',
      artist: 'John Coltrane',
      album: 'Giant Steps',
      timestamp: '5 hours ago',
      artwork: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Coltrane_Giant_Steps.jpg/300px-Coltrane_Giant_Steps.jpg'
    }
  ]
};

export function getChannel(id) {
  return CHANNELS[id] || null;
}

export function getAllChannels() {
  return CHANNEL_ORDER.map(id => CHANNELS[id]);
}

export function getSampleTracks(channelId) {
  return SAMPLE_TRACKS[channelId] || SAMPLE_TRACKS.mix1;
}
