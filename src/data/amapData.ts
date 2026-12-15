// Extracted from Test-8/realisations.html Africa puzzle map
export interface AmapTile {
  left: string;
  top: string;
  bp: string;
  sx: string;
  sy: string;
  r: string;
  d: string;
}

export interface AmapRegion {
  slug: string;
  title: string;
  g: string;
  c: string;
  bs: string;
  tiles: AmapTile[];
}

export const amapRegions: AmapRegion[] = [
  {
    "slug": "campagne-presidentielle-roch-kabore",
    "title": "Campagne Présidentielle – Roch Kaboré",
    "g": "/test-8/img/map/roch-g.jpg",
    "c": "/test-8/img/map/roch-c.jpg",
    "bs": "37.30cqw 20.97cqw",
    "tiles": [
      {
        "left": "25.47cqw",
        "top": "8.00cqw",
        "bp": "-22.14cqw 0.00cqw",
        "sx": "18.3cqw",
        "sy": "46.7cqw",
        "r": "58deg",
        "d": "476ms"
      },
      {
        "left": "21.97cqw",
        "top": "11.49cqw",
        "bp": "-18.64cqw -3.49cqw",
        "sx": "21.7cqw",
        "sy": "71.5cqw",
        "r": "-36deg",
        "d": "189ms"
      },
      {
        "left": "25.47cqw",
        "top": "11.49cqw",
        "bp": "-22.14cqw -3.49cqw",
        "sx": "51.5cqw",
        "sy": "35.1cqw",
        "r": "18deg",
        "d": "190ms"
      },
      {
        "left": "18.48cqw",
        "top": "14.99cqw",
        "bp": "-15.15cqw -6.99cqw",
        "sx": "-8.6cqw",
        "sy": "15.1cqw",
        "r": "-49deg",
        "d": "551ms"
      },
      {
        "left": "21.97cqw",
        "top": "14.99cqw",
        "bp": "-18.64cqw -6.99cqw",
        "sx": "55.5cqw",
        "sy": "52.5cqw",
        "r": "-55deg",
        "d": "609ms"
      },
      {
        "left": "25.47cqw",
        "top": "14.99cqw",
        "bp": "-22.14cqw -6.99cqw",
        "sx": "68.3cqw",
        "sy": "78.5cqw",
        "r": "23deg",
        "d": "630ms"
      },
      {
        "left": "11.49cqw",
        "top": "18.48cqw",
        "bp": "-8.16cqw -10.48cqw",
        "sx": "50.9cqw",
        "sy": "42.3cqw",
        "r": "46deg",
        "d": "541ms"
      },
      {
        "left": "14.99cqw",
        "top": "18.48cqw",
        "bp": "-11.66cqw -10.48cqw",
        "sx": "-8.0cqw",
        "sy": "-14.1cqw",
        "r": "52deg",
        "d": "247ms"
      },
      {
        "left": "18.48cqw",
        "top": "18.48cqw",
        "bp": "-15.15cqw -10.48cqw",
        "sx": "39.2cqw",
        "sy": "57.1cqw",
        "r": "-19deg",
        "d": "451ms"
      },
      {
        "left": "21.97cqw",
        "top": "18.48cqw",
        "bp": "-18.64cqw -10.48cqw",
        "sx": "34.9cqw",
        "sy": "1.2cqw",
        "r": "-31deg",
        "d": "655ms"
      },
      {
        "left": "25.47cqw",
        "top": "18.48cqw",
        "bp": "-22.14cqw -10.48cqw",
        "sx": "3.3cqw",
        "sy": "-17.0cqw",
        "r": "-50deg",
        "d": "468ms"
      },
      {
        "left": "28.96cqw",
        "top": "18.48cqw",
        "bp": "-25.63cqw -10.48cqw",
        "sx": "33.9cqw",
        "sy": "21.5cqw",
        "r": "10deg",
        "d": "85ms"
      },
      {
        "left": "11.49cqw",
        "top": "21.97cqw",
        "bp": "-8.16cqw -13.97cqw",
        "sx": "56.4cqw",
        "sy": "9.3cqw",
        "r": "-31deg",
        "d": "525ms"
      },
      {
        "left": "14.99cqw",
        "top": "21.97cqw",
        "bp": "-11.66cqw -13.97cqw",
        "sx": "13.3cqw",
        "sy": "-14.2cqw",
        "r": "38deg",
        "d": "110ms"
      },
      {
        "left": "18.48cqw",
        "top": "21.97cqw",
        "bp": "-15.15cqw -13.97cqw",
        "sx": "20.4cqw",
        "sy": "60.2cqw",
        "r": "-11deg",
        "d": "68ms"
      },
      {
        "left": "21.97cqw",
        "top": "21.97cqw",
        "bp": "-18.64cqw -13.97cqw",
        "sx": "69.6cqw",
        "sy": "60.3cqw",
        "r": "-60deg",
        "d": "218ms"
      },
      {
        "left": "25.47cqw",
        "top": "21.97cqw",
        "bp": "-22.14cqw -13.97cqw",
        "sx": "-4.7cqw",
        "sy": "66.3cqw",
        "r": "0deg",
        "d": "384ms"
      },
      {
        "left": "28.96cqw",
        "top": "21.97cqw",
        "bp": "-25.63cqw -13.97cqw",
        "sx": "64.7cqw",
        "sy": "17.1cqw",
        "r": "-51deg",
        "d": "579ms"
      },
      {
        "left": "11.49cqw",
        "top": "25.47cqw",
        "bp": "-8.16cqw -17.47cqw",
        "sx": "49.0cqw",
        "sy": "50.2cqw",
        "r": "-26deg",
        "d": "344ms"
      },
      {
        "left": "14.99cqw",
        "top": "25.47cqw",
        "bp": "-11.66cqw -17.47cqw",
        "sx": "-5.8cqw",
        "sy": "7.4cqw",
        "r": "-8deg",
        "d": "120ms"
      },
      {
        "left": "18.48cqw",
        "top": "25.47cqw",
        "bp": "-15.15cqw -17.47cqw",
        "sx": "-4.8cqw",
        "sy": "43.3cqw",
        "r": "-59deg",
        "d": "61ms"
      },
      {
        "left": "21.97cqw",
        "top": "25.47cqw",
        "bp": "-18.64cqw -17.47cqw",
        "sx": "23.0cqw",
        "sy": "22.2cqw",
        "r": "27deg",
        "d": "572ms"
      },
      {
        "left": "25.47cqw",
        "top": "25.47cqw",
        "bp": "-22.14cqw -17.47cqw",
        "sx": "-6.7cqw",
        "sy": "24.3cqw",
        "r": "33deg",
        "d": "134ms"
      },
      {
        "left": "28.96cqw",
        "top": "25.47cqw",
        "bp": "-25.63cqw -17.47cqw",
        "sx": "11.7cqw",
        "sy": "12.3cqw",
        "r": "-10deg",
        "d": "430ms"
      }
    ]
  },
  {
    "slug": "identite-visuelle-cote-divoire-terresiliente",
    "title": "Identité Visuelle – Côte d’Ivoire Terrésiliente",
    "g": "/test-8/img/map/terresiliente-g.jpg",
    "c": "/test-8/img/map/terresiliente-c.jpg",
    "bs": "20.97cqw 20.97cqw",
    "tiles": [
      {
        "left": "28.96cqw",
        "top": "8.00cqw",
        "bp": "-0.00cqw 0.00cqw",
        "sx": "65.6cqw",
        "sy": "-7.0cqw",
        "r": "50deg",
        "d": "606ms"
      },
      {
        "left": "32.46cqw",
        "top": "8.00cqw",
        "bp": "-3.49cqw 0.00cqw",
        "sx": "-2.7cqw",
        "sy": "77.8cqw",
        "r": "-34deg",
        "d": "191ms"
      },
      {
        "left": "35.95cqw",
        "top": "8.00cqw",
        "bp": "-6.99cqw 0.00cqw",
        "sx": "2.3cqw",
        "sy": "74.9cqw",
        "r": "22deg",
        "d": "590ms"
      },
      {
        "left": "39.44cqw",
        "top": "8.00cqw",
        "bp": "-10.48cqw 0.00cqw",
        "sx": "-29.0cqw",
        "sy": "87.8cqw",
        "r": "-33deg",
        "d": "452ms"
      },
      {
        "left": "28.96cqw",
        "top": "11.49cqw",
        "bp": "-0.00cqw -3.49cqw",
        "sx": "-3.6cqw",
        "sy": "63.6cqw",
        "r": "-18deg",
        "d": "303ms"
      },
      {
        "left": "32.46cqw",
        "top": "11.49cqw",
        "bp": "-3.49cqw -3.49cqw",
        "sx": "5.0cqw",
        "sy": "-3.4cqw",
        "r": "-34deg",
        "d": "596ms"
      },
      {
        "left": "35.95cqw",
        "top": "11.49cqw",
        "bp": "-6.99cqw -3.49cqw",
        "sx": "25.2cqw",
        "sy": "-9.0cqw",
        "r": "-13deg",
        "d": "380ms"
      },
      {
        "left": "39.44cqw",
        "top": "11.49cqw",
        "bp": "-10.48cqw -3.49cqw",
        "sx": "20.4cqw",
        "sy": "1.7cqw",
        "r": "15deg",
        "d": "495ms"
      },
      {
        "left": "42.94cqw",
        "top": "11.49cqw",
        "bp": "-13.97cqw -3.49cqw",
        "sx": "36.7cqw",
        "sy": "2.5cqw",
        "r": "-11deg",
        "d": "187ms"
      },
      {
        "left": "28.96cqw",
        "top": "14.99cqw",
        "bp": "-0.00cqw -6.99cqw",
        "sx": "31.3cqw",
        "sy": "15.8cqw",
        "r": "-31deg",
        "d": "625ms"
      },
      {
        "left": "32.46cqw",
        "top": "14.99cqw",
        "bp": "-3.49cqw -6.99cqw",
        "sx": "-7.9cqw",
        "sy": "4.2cqw",
        "r": "34deg",
        "d": "644ms"
      },
      {
        "left": "35.95cqw",
        "top": "14.99cqw",
        "bp": "-6.99cqw -6.99cqw",
        "sx": "53.9cqw",
        "sy": "4.9cqw",
        "r": "-11deg",
        "d": "494ms"
      },
      {
        "left": "39.44cqw",
        "top": "14.99cqw",
        "bp": "-10.48cqw -6.99cqw",
        "sx": "18.6cqw",
        "sy": "26.4cqw",
        "r": "-47deg",
        "d": "111ms"
      },
      {
        "left": "42.94cqw",
        "top": "14.99cqw",
        "bp": "-13.97cqw -6.99cqw",
        "sx": "-38.3cqw",
        "sy": "78.3cqw",
        "r": "-30deg",
        "d": "401ms"
      },
      {
        "left": "46.43cqw",
        "top": "14.99cqw",
        "bp": "-17.47cqw -6.99cqw",
        "sx": "-21.1cqw",
        "sy": "65.0cqw",
        "r": "16deg",
        "d": "502ms"
      },
      {
        "left": "32.46cqw",
        "top": "18.48cqw",
        "bp": "-3.49cqw -10.48cqw",
        "sx": "-3.7cqw",
        "sy": "-0.7cqw",
        "r": "32deg",
        "d": "70ms"
      },
      {
        "left": "35.95cqw",
        "top": "18.48cqw",
        "bp": "-6.99cqw -10.48cqw",
        "sx": "-23.0cqw",
        "sy": "28.5cqw",
        "r": "23deg",
        "d": "630ms"
      },
      {
        "left": "39.44cqw",
        "top": "18.48cqw",
        "bp": "-10.48cqw -10.48cqw",
        "sx": "19.6cqw",
        "sy": "9.4cqw",
        "r": "57deg",
        "d": "208ms"
      },
      {
        "left": "42.94cqw",
        "top": "18.48cqw",
        "bp": "-13.97cqw -10.48cqw",
        "sx": "28.8cqw",
        "sy": "-10.9cqw",
        "r": "-8deg",
        "d": "456ms"
      },
      {
        "left": "46.43cqw",
        "top": "18.48cqw",
        "bp": "-17.47cqw -10.48cqw",
        "sx": "-21.9cqw",
        "sy": "-13.0cqw",
        "r": "-24deg",
        "d": "377ms"
      },
      {
        "left": "32.46cqw",
        "top": "21.97cqw",
        "bp": "-3.49cqw -13.97cqw",
        "sx": "18.7cqw",
        "sy": "72.3cqw",
        "r": "-49deg",
        "d": "370ms"
      },
      {
        "left": "35.95cqw",
        "top": "21.97cqw",
        "bp": "-6.99cqw -13.97cqw",
        "sx": "-21.9cqw",
        "sy": "22.2cqw",
        "r": "-18deg",
        "d": "672ms"
      },
      {
        "left": "39.44cqw",
        "top": "21.97cqw",
        "bp": "-10.48cqw -13.97cqw",
        "sx": "30.8cqw",
        "sy": "29.1cqw",
        "r": "-43deg",
        "d": "604ms"
      },
      {
        "left": "42.94cqw",
        "top": "21.97cqw",
        "bp": "-13.97cqw -13.97cqw",
        "sx": "-38.6cqw",
        "sy": "-19.3cqw",
        "r": "56deg",
        "d": "366ms"
      },
      {
        "left": "46.43cqw",
        "top": "21.97cqw",
        "bp": "-17.47cqw -13.97cqw",
        "sx": "20.8cqw",
        "sy": "71.3cqw",
        "r": "-58deg",
        "d": "612ms"
      },
      {
        "left": "32.46cqw",
        "top": "25.47cqw",
        "bp": "-3.49cqw -17.47cqw",
        "sx": "28.7cqw",
        "sy": "21.8cqw",
        "r": "33deg",
        "d": "318ms"
      },
      {
        "left": "35.95cqw",
        "top": "25.47cqw",
        "bp": "-6.99cqw -17.47cqw",
        "sx": "-4.8cqw",
        "sy": "71.3cqw",
        "r": "-51deg",
        "d": "463ms"
      },
      {
        "left": "39.44cqw",
        "top": "25.47cqw",
        "bp": "-10.48cqw -17.47cqw",
        "sx": "13.2cqw",
        "sy": "46.2cqw",
        "r": "55deg",
        "d": "132ms"
      },
      {
        "left": "42.94cqw",
        "top": "25.47cqw",
        "bp": "-13.97cqw -17.47cqw",
        "sx": "33.0cqw",
        "sy": "63.3cqw",
        "r": "-15deg",
        "d": "86ms"
      }
    ]
  },
  {
    "slug": "campagne-affichage-fer-ci",
    "title": "Campagne Affichage – FER CI",
    "g": "/test-8/img/map/fer-g.jpg",
    "c": "/test-8/img/map/fer-c.jpg",
    "bs": "28.04cqw 20.97cqw",
    "tiles": [
      {
        "left": "49.92cqw",
        "top": "14.99cqw",
        "bp": "-1.79cqw 0.00cqw",
        "sx": "15.8cqw",
        "sy": "72.4cqw",
        "r": "51deg",
        "d": "427ms"
      },
      {
        "left": "53.42cqw",
        "top": "14.99cqw",
        "bp": "-5.28cqw 0.00cqw",
        "sx": "36.8cqw",
        "sy": "-11.1cqw",
        "r": "3deg",
        "d": "586ms"
      },
      {
        "left": "56.91cqw",
        "top": "14.99cqw",
        "bp": "-8.78cqw 0.00cqw",
        "sx": "-54.5cqw",
        "sy": "49.5cqw",
        "r": "-12deg",
        "d": "596ms"
      },
      {
        "left": "60.41cqw",
        "top": "14.99cqw",
        "bp": "-12.27cqw 0.00cqw",
        "sx": "-58.2cqw",
        "sy": "-7.1cqw",
        "r": "-49deg",
        "d": "654ms"
      },
      {
        "left": "63.90cqw",
        "top": "14.99cqw",
        "bp": "-15.76cqw 0.00cqw",
        "sx": "-52.0cqw",
        "sy": "10.7cqw",
        "r": "-7deg",
        "d": "338ms"
      },
      {
        "left": "67.39cqw",
        "top": "14.99cqw",
        "bp": "-19.26cqw 0.00cqw",
        "sx": "-29.7cqw",
        "sy": "56.5cqw",
        "r": "14deg",
        "d": "468ms"
      },
      {
        "left": "49.92cqw",
        "top": "18.48cqw",
        "bp": "-1.79cqw -3.49cqw",
        "sx": "-7.3cqw",
        "sy": "62.9cqw",
        "r": "-50deg",
        "d": "531ms"
      },
      {
        "left": "53.42cqw",
        "top": "18.48cqw",
        "bp": "-5.28cqw -3.49cqw",
        "sx": "18.5cqw",
        "sy": "-14.6cqw",
        "r": "16deg",
        "d": "89ms"
      },
      {
        "left": "56.91cqw",
        "top": "18.48cqw",
        "bp": "-8.78cqw -3.49cqw",
        "sx": "-10.5cqw",
        "sy": "4.6cqw",
        "r": "29deg",
        "d": "115ms"
      },
      {
        "left": "60.41cqw",
        "top": "18.48cqw",
        "bp": "-12.27cqw -3.49cqw",
        "sx": "-12.4cqw",
        "sy": "41.4cqw",
        "r": "57deg",
        "d": "497ms"
      },
      {
        "left": "63.90cqw",
        "top": "18.48cqw",
        "bp": "-15.76cqw -3.49cqw",
        "sx": "-38.7cqw",
        "sy": "-16.4cqw",
        "r": "-22deg",
        "d": "146ms"
      },
      {
        "left": "67.39cqw",
        "top": "18.48cqw",
        "bp": "-19.26cqw -3.49cqw",
        "sx": "-2.3cqw",
        "sy": "1.9cqw",
        "r": "-39deg",
        "d": "350ms"
      },
      {
        "left": "49.92cqw",
        "top": "21.97cqw",
        "bp": "-1.79cqw -6.99cqw",
        "sx": "13.4cqw",
        "sy": "21.4cqw",
        "r": "54deg",
        "d": "247ms"
      },
      {
        "left": "53.42cqw",
        "top": "21.97cqw",
        "bp": "-5.28cqw -6.99cqw",
        "sx": "-21.5cqw",
        "sy": "42.9cqw",
        "r": "-35deg",
        "d": "649ms"
      },
      {
        "left": "56.91cqw",
        "top": "21.97cqw",
        "bp": "-8.78cqw -6.99cqw",
        "sx": "-15.2cqw",
        "sy": "56.3cqw",
        "r": "57deg",
        "d": "205ms"
      },
      {
        "left": "60.41cqw",
        "top": "21.97cqw",
        "bp": "-12.27cqw -6.99cqw",
        "sx": "23.8cqw",
        "sy": "15.9cqw",
        "r": "14deg",
        "d": "324ms"
      },
      {
        "left": "63.90cqw",
        "top": "21.97cqw",
        "bp": "-15.76cqw -6.99cqw",
        "sx": "-43.1cqw",
        "sy": "-8.1cqw",
        "r": "-16deg",
        "d": "41ms"
      },
      {
        "left": "67.39cqw",
        "top": "21.97cqw",
        "bp": "-19.26cqw -6.99cqw",
        "sx": "0.8cqw",
        "sy": "70.1cqw",
        "r": "-25deg",
        "d": "173ms"
      },
      {
        "left": "49.92cqw",
        "top": "25.47cqw",
        "bp": "-1.79cqw -10.48cqw",
        "sx": "-38.3cqw",
        "sy": "20.7cqw",
        "r": "58deg",
        "d": "219ms"
      },
      {
        "left": "53.42cqw",
        "top": "25.47cqw",
        "bp": "-5.28cqw -10.48cqw",
        "sx": "26.1cqw",
        "sy": "12.2cqw",
        "r": "6deg",
        "d": "505ms"
      },
      {
        "left": "56.91cqw",
        "top": "25.47cqw",
        "bp": "-8.78cqw -10.48cqw",
        "sx": "7.6cqw",
        "sy": "44.2cqw",
        "r": "47deg",
        "d": "639ms"
      },
      {
        "left": "60.41cqw",
        "top": "25.47cqw",
        "bp": "-12.27cqw -10.48cqw",
        "sx": "-16.6cqw",
        "sy": "-17.3cqw",
        "r": "-56deg",
        "d": "284ms"
      },
      {
        "left": "63.90cqw",
        "top": "25.47cqw",
        "bp": "-15.76cqw -10.48cqw",
        "sx": "19.6cqw",
        "sy": "-20.5cqw",
        "r": "30deg",
        "d": "287ms"
      },
      {
        "left": "67.39cqw",
        "top": "25.47cqw",
        "bp": "-19.26cqw -10.48cqw",
        "sx": "-12.5cqw",
        "sy": "5.2cqw",
        "r": "41deg",
        "d": "577ms"
      },
      {
        "left": "70.89cqw",
        "top": "25.47cqw",
        "bp": "-22.75cqw -10.48cqw",
        "sx": "-68.1cqw",
        "sy": "-11.4cqw",
        "r": "-2deg",
        "d": "194ms"
      },
      {
        "left": "53.42cqw",
        "top": "28.96cqw",
        "bp": "-5.28cqw -13.97cqw",
        "sx": "-50.1cqw",
        "sy": "51.6cqw",
        "r": "-30deg",
        "d": "144ms"
      },
      {
        "left": "56.91cqw",
        "top": "28.96cqw",
        "bp": "-8.78cqw -13.97cqw",
        "sx": "19.4cqw",
        "sy": "66.4cqw",
        "r": "-46deg",
        "d": "457ms"
      },
      {
        "left": "60.41cqw",
        "top": "28.96cqw",
        "bp": "-12.27cqw -13.97cqw",
        "sx": "-49.1cqw",
        "sy": "23.4cqw",
        "r": "21deg",
        "d": "377ms"
      },
      {
        "left": "63.90cqw",
        "top": "28.96cqw",
        "bp": "-15.76cqw -13.97cqw",
        "sx": "27.7cqw",
        "sy": "37.7cqw",
        "r": "-35deg",
        "d": "486ms"
      },
      {
        "left": "67.39cqw",
        "top": "28.96cqw",
        "bp": "-19.26cqw -13.97cqw",
        "sx": "-42.2cqw",
        "sy": "40.5cqw",
        "r": "36deg",
        "d": "483ms"
      },
      {
        "left": "56.91cqw",
        "top": "32.46cqw",
        "bp": "-8.78cqw -17.47cqw",
        "sx": "-5.4cqw",
        "sy": "-28.0cqw",
        "r": "-32deg",
        "d": "278ms"
      }
    ]
  },
  {
    "slug": "campagne-lancement-nivea",
    "title": "Campagne Lancement – Nivea",
    "g": "/test-8/img/map/nivea-g.jpg",
    "c": "/test-8/img/map/nivea-c.jpg",
    "bs": "24.46cqw 18.35cqw",
    "tiles": [
      {
        "left": "8.00cqw",
        "top": "28.96cqw",
        "bp": "0.00cqw -0.44cqw",
        "sx": "66.6cqw",
        "sy": "23.8cqw",
        "r": "6deg",
        "d": "512ms"
      },
      {
        "left": "11.49cqw",
        "top": "28.96cqw",
        "bp": "-3.49cqw -0.44cqw",
        "sx": "47.6cqw",
        "sy": "44.5cqw",
        "r": "-10deg",
        "d": "229ms"
      },
      {
        "left": "14.99cqw",
        "top": "28.96cqw",
        "bp": "-6.99cqw -0.44cqw",
        "sx": "-5.7cqw",
        "sy": "61.4cqw",
        "r": "32deg",
        "d": "397ms"
      },
      {
        "left": "18.48cqw",
        "top": "28.96cqw",
        "bp": "-10.48cqw -0.44cqw",
        "sx": "-5.2cqw",
        "sy": "15.5cqw",
        "r": "20deg",
        "d": "6ms"
      },
      {
        "left": "21.97cqw",
        "top": "28.96cqw",
        "bp": "-13.97cqw -0.44cqw",
        "sx": "14.6cqw",
        "sy": "26.6cqw",
        "r": "52deg",
        "d": "514ms"
      },
      {
        "left": "25.47cqw",
        "top": "28.96cqw",
        "bp": "-17.47cqw -0.44cqw",
        "sx": "50.8cqw",
        "sy": "62.6cqw",
        "r": "-1deg",
        "d": "334ms"
      },
      {
        "left": "28.96cqw",
        "top": "28.96cqw",
        "bp": "-20.96cqw -0.44cqw",
        "sx": "33.6cqw",
        "sy": "-8.3cqw",
        "r": "32deg",
        "d": "657ms"
      },
      {
        "left": "8.00cqw",
        "top": "32.46cqw",
        "bp": "0.00cqw -3.93cqw",
        "sx": "80.3cqw",
        "sy": "-19.6cqw",
        "r": "-29deg",
        "d": "399ms"
      },
      {
        "left": "11.49cqw",
        "top": "32.46cqw",
        "bp": "-3.49cqw -3.93cqw",
        "sx": "82.2cqw",
        "sy": "62.2cqw",
        "r": "8deg",
        "d": "328ms"
      },
      {
        "left": "14.99cqw",
        "top": "32.46cqw",
        "bp": "-6.99cqw -3.93cqw",
        "sx": "10.8cqw",
        "sy": "37.4cqw",
        "r": "-58deg",
        "d": "356ms"
      },
      {
        "left": "18.48cqw",
        "top": "32.46cqw",
        "bp": "-10.48cqw -3.93cqw",
        "sx": "30.2cqw",
        "sy": "-27.9cqw",
        "r": "-17deg",
        "d": "563ms"
      },
      {
        "left": "21.97cqw",
        "top": "32.46cqw",
        "bp": "-13.97cqw -3.93cqw",
        "sx": "18.8cqw",
        "sy": "-5.1cqw",
        "r": "57deg",
        "d": "29ms"
      },
      {
        "left": "25.47cqw",
        "top": "32.46cqw",
        "bp": "-17.47cqw -3.93cqw",
        "sx": "-3.8cqw",
        "sy": "51.7cqw",
        "r": "-6deg",
        "d": "35ms"
      },
      {
        "left": "28.96cqw",
        "top": "32.46cqw",
        "bp": "-20.96cqw -3.93cqw",
        "sx": "-11.6cqw",
        "sy": "0.7cqw",
        "r": "40deg",
        "d": "143ms"
      },
      {
        "left": "11.49cqw",
        "top": "35.95cqw",
        "bp": "-3.49cqw -7.42cqw",
        "sx": "34.0cqw",
        "sy": "60.9cqw",
        "r": "55deg",
        "d": "530ms"
      },
      {
        "left": "14.99cqw",
        "top": "35.95cqw",
        "bp": "-6.99cqw -7.42cqw",
        "sx": "65.4cqw",
        "sy": "31.1cqw",
        "r": "52deg",
        "d": "504ms"
      },
      {
        "left": "18.48cqw",
        "top": "35.95cqw",
        "bp": "-10.48cqw -7.42cqw",
        "sx": "37.2cqw",
        "sy": "31.1cqw",
        "r": "37deg",
        "d": "226ms"
      },
      {
        "left": "21.97cqw",
        "top": "35.95cqw",
        "bp": "-13.97cqw -7.42cqw",
        "sx": "20.6cqw",
        "sy": "18.6cqw",
        "r": "46deg",
        "d": "575ms"
      },
      {
        "left": "25.47cqw",
        "top": "35.95cqw",
        "bp": "-17.47cqw -7.42cqw",
        "sx": "35.9cqw",
        "sy": "15.2cqw",
        "r": "47deg",
        "d": "573ms"
      },
      {
        "left": "28.96cqw",
        "top": "35.95cqw",
        "bp": "-20.96cqw -7.42cqw",
        "sx": "-3.7cqw",
        "sy": "29.4cqw",
        "r": "48deg",
        "d": "624ms"
      },
      {
        "left": "11.49cqw",
        "top": "39.44cqw",
        "bp": "-3.49cqw -10.92cqw",
        "sx": "9.2cqw",
        "sy": "43.1cqw",
        "r": "9deg",
        "d": "536ms"
      },
      {
        "left": "14.99cqw",
        "top": "39.44cqw",
        "bp": "-6.99cqw -10.92cqw",
        "sx": "11.8cqw",
        "sy": "9.3cqw",
        "r": "-8deg",
        "d": "548ms"
      },
      {
        "left": "18.48cqw",
        "top": "39.44cqw",
        "bp": "-10.48cqw -10.92cqw",
        "sx": "-6.7cqw",
        "sy": "-38.0cqw",
        "r": "-12deg",
        "d": "28ms"
      },
      {
        "left": "21.97cqw",
        "top": "39.44cqw",
        "bp": "-13.97cqw -10.92cqw",
        "sx": "29.9cqw",
        "sy": "-34.2cqw",
        "r": "57deg",
        "d": "410ms"
      },
      {
        "left": "25.47cqw",
        "top": "39.44cqw",
        "bp": "-17.47cqw -10.92cqw",
        "sx": "26.9cqw",
        "sy": "56.4cqw",
        "r": "-45deg",
        "d": "502ms"
      },
      {
        "left": "28.96cqw",
        "top": "39.44cqw",
        "bp": "-20.96cqw -10.92cqw",
        "sx": "-19.2cqw",
        "sy": "-22.5cqw",
        "r": "59deg",
        "d": "551ms"
      },
      {
        "left": "14.99cqw",
        "top": "42.94cqw",
        "bp": "-6.99cqw -14.41cqw",
        "sx": "29.4cqw",
        "sy": "46.3cqw",
        "r": "42deg",
        "d": "413ms"
      },
      {
        "left": "18.48cqw",
        "top": "42.94cqw",
        "bp": "-10.48cqw -14.41cqw",
        "sx": "8.0cqw",
        "sy": "3.4cqw",
        "r": "-44deg",
        "d": "347ms"
      },
      {
        "left": "21.97cqw",
        "top": "42.94cqw",
        "bp": "-13.97cqw -14.41cqw",
        "sx": "20.0cqw",
        "sy": "36.3cqw",
        "r": "55deg",
        "d": "487ms"
      },
      {
        "left": "25.47cqw",
        "top": "42.94cqw",
        "bp": "-17.47cqw -14.41cqw",
        "sx": "25.1cqw",
        "sy": "-31.5cqw",
        "r": "-7deg",
        "d": "632ms"
      }
    ]
  },
  {
    "slug": "campagne-yoomee-mobile",
    "title": "Campagne – Yoomee Mobile",
    "g": "/test-8/img/map/yoomee-g.jpg",
    "c": "/test-8/img/map/yoomee-c.jpg",
    "bs": "57.48cqw 24.46cqw",
    "tiles": [
      {
        "left": "46.43cqw",
        "top": "25.47cqw",
        "bp": "-30.48cqw 0.00cqw",
        "sx": "-42.7cqw",
        "sy": "0.5cqw",
        "r": "29deg",
        "d": "23ms"
      },
      {
        "left": "32.46cqw",
        "top": "28.96cqw",
        "bp": "-16.51cqw -3.49cqw",
        "sx": "-28.1cqw",
        "sy": "-13.1cqw",
        "r": "-59deg",
        "d": "290ms"
      },
      {
        "left": "35.95cqw",
        "top": "28.96cqw",
        "bp": "-20.00cqw -3.49cqw",
        "sx": "-4.5cqw",
        "sy": "6.1cqw",
        "r": "19deg",
        "d": "510ms"
      },
      {
        "left": "39.44cqw",
        "top": "28.96cqw",
        "bp": "-23.50cqw -3.49cqw",
        "sx": "-28.5cqw",
        "sy": "42.1cqw",
        "r": "-45deg",
        "d": "522ms"
      },
      {
        "left": "42.94cqw",
        "top": "28.96cqw",
        "bp": "-26.99cqw -3.49cqw",
        "sx": "17.0cqw",
        "sy": "40.8cqw",
        "r": "29deg",
        "d": "543ms"
      },
      {
        "left": "46.43cqw",
        "top": "28.96cqw",
        "bp": "-30.48cqw -3.49cqw",
        "sx": "37.6cqw",
        "sy": "-25.7cqw",
        "r": "21deg",
        "d": "423ms"
      },
      {
        "left": "49.92cqw",
        "top": "28.96cqw",
        "bp": "-33.98cqw -3.49cqw",
        "sx": "29.1cqw",
        "sy": "31.1cqw",
        "r": "8deg",
        "d": "209ms"
      },
      {
        "left": "32.46cqw",
        "top": "32.46cqw",
        "bp": "-16.51cqw -6.99cqw",
        "sx": "50.2cqw",
        "sy": "19.7cqw",
        "r": "-33deg",
        "d": "542ms"
      },
      {
        "left": "35.95cqw",
        "top": "32.46cqw",
        "bp": "-20.00cqw -6.99cqw",
        "sx": "-14.5cqw",
        "sy": "20.6cqw",
        "r": "15deg",
        "d": "139ms"
      },
      {
        "left": "39.44cqw",
        "top": "32.46cqw",
        "bp": "-23.50cqw -6.99cqw",
        "sx": "-16.5cqw",
        "sy": "39.6cqw",
        "r": "43deg",
        "d": "355ms"
      },
      {
        "left": "42.94cqw",
        "top": "32.46cqw",
        "bp": "-26.99cqw -6.99cqw",
        "sx": "43.4cqw",
        "sy": "-1.2cqw",
        "r": "-20deg",
        "d": "199ms"
      },
      {
        "left": "46.43cqw",
        "top": "32.46cqw",
        "bp": "-30.48cqw -6.99cqw",
        "sx": "-24.8cqw",
        "sy": "64.3cqw",
        "r": "53deg",
        "d": "99ms"
      },
      {
        "left": "49.92cqw",
        "top": "32.46cqw",
        "bp": "-33.98cqw -6.99cqw",
        "sx": "-36.3cqw",
        "sy": "-8.5cqw",
        "r": "33deg",
        "d": "90ms"
      },
      {
        "left": "53.42cqw",
        "top": "32.46cqw",
        "bp": "-37.47cqw -6.99cqw",
        "sx": "-27.9cqw",
        "sy": "-22.2cqw",
        "r": "46deg",
        "d": "431ms"
      },
      {
        "left": "32.46cqw",
        "top": "35.95cqw",
        "bp": "-16.51cqw -10.48cqw",
        "sx": "19.9cqw",
        "sy": "32.6cqw",
        "r": "-35deg",
        "d": "412ms"
      },
      {
        "left": "35.95cqw",
        "top": "35.95cqw",
        "bp": "-20.00cqw -10.48cqw",
        "sx": "24.4cqw",
        "sy": "41.6cqw",
        "r": "-48deg",
        "d": "205ms"
      },
      {
        "left": "39.44cqw",
        "top": "35.95cqw",
        "bp": "-23.50cqw -10.48cqw",
        "sx": "15.4cqw",
        "sy": "-0.7cqw",
        "r": "45deg",
        "d": "369ms"
      },
      {
        "left": "42.94cqw",
        "top": "35.95cqw",
        "bp": "-26.99cqw -10.48cqw",
        "sx": "-31.0cqw",
        "sy": "13.5cqw",
        "r": "37deg",
        "d": "351ms"
      },
      {
        "left": "46.43cqw",
        "top": "35.95cqw",
        "bp": "-30.48cqw -10.48cqw",
        "sx": "2.1cqw",
        "sy": "30.8cqw",
        "r": "-36deg",
        "d": "72ms"
      },
      {
        "left": "49.92cqw",
        "top": "35.95cqw",
        "bp": "-33.98cqw -10.48cqw",
        "sx": "-3.4cqw",
        "sy": "-32.6cqw",
        "r": "37deg",
        "d": "564ms"
      },
      {
        "left": "53.42cqw",
        "top": "35.95cqw",
        "bp": "-37.47cqw -10.48cqw",
        "sx": "5.5cqw",
        "sy": "51.8cqw",
        "r": "1deg",
        "d": "150ms"
      },
      {
        "left": "32.46cqw",
        "top": "39.44cqw",
        "bp": "-16.51cqw -13.97cqw",
        "sx": "-13.5cqw",
        "sy": "-27.4cqw",
        "r": "-38deg",
        "d": "161ms"
      },
      {
        "left": "35.95cqw",
        "top": "39.44cqw",
        "bp": "-20.00cqw -13.97cqw",
        "sx": "58.6cqw",
        "sy": "50.4cqw",
        "r": "-48deg",
        "d": "593ms"
      },
      {
        "left": "39.44cqw",
        "top": "39.44cqw",
        "bp": "-23.50cqw -13.97cqw",
        "sx": "-32.6cqw",
        "sy": "52.8cqw",
        "r": "-1deg",
        "d": "79ms"
      },
      {
        "left": "42.94cqw",
        "top": "39.44cqw",
        "bp": "-26.99cqw -13.97cqw",
        "sx": "30.3cqw",
        "sy": "-7.1cqw",
        "r": "-1deg",
        "d": "436ms"
      },
      {
        "left": "46.43cqw",
        "top": "39.44cqw",
        "bp": "-30.48cqw -13.97cqw",
        "sx": "3.3cqw",
        "sy": "2.8cqw",
        "r": "16deg",
        "d": "382ms"
      },
      {
        "left": "49.92cqw",
        "top": "39.44cqw",
        "bp": "-33.98cqw -13.97cqw",
        "sx": "-47.7cqw",
        "sy": "28.8cqw",
        "r": "48deg",
        "d": "205ms"
      },
      {
        "left": "53.42cqw",
        "top": "39.44cqw",
        "bp": "-37.47cqw -13.97cqw",
        "sx": "-35.3cqw",
        "sy": "5.1cqw",
        "r": "34deg",
        "d": "379ms"
      },
      {
        "left": "32.46cqw",
        "top": "42.94cqw",
        "bp": "-16.51cqw -17.47cqw",
        "sx": "6.8cqw",
        "sy": "-23.2cqw",
        "r": "-39deg",
        "d": "97ms"
      },
      {
        "left": "35.95cqw",
        "top": "42.94cqw",
        "bp": "-20.00cqw -17.47cqw",
        "sx": "13.5cqw",
        "sy": "-40.5cqw",
        "r": "54deg",
        "d": "86ms"
      },
      {
        "left": "39.44cqw",
        "top": "42.94cqw",
        "bp": "-23.50cqw -17.47cqw",
        "sx": "37.3cqw",
        "sy": "25.6cqw",
        "r": "50deg",
        "d": "644ms"
      },
      {
        "left": "42.94cqw",
        "top": "42.94cqw",
        "bp": "-26.99cqw -17.47cqw",
        "sx": "46.9cqw",
        "sy": "12.7cqw",
        "r": "-36deg",
        "d": "516ms"
      },
      {
        "left": "46.43cqw",
        "top": "42.94cqw",
        "bp": "-30.48cqw -17.47cqw",
        "sx": "9.8cqw",
        "sy": "-9.2cqw",
        "r": "37deg",
        "d": "264ms"
      },
      {
        "left": "49.92cqw",
        "top": "42.94cqw",
        "bp": "-33.98cqw -17.47cqw",
        "sx": "-22.5cqw",
        "sy": "-30.8cqw",
        "r": "35deg",
        "d": "163ms"
      },
      {
        "left": "53.42cqw",
        "top": "42.94cqw",
        "bp": "-37.47cqw -17.47cqw",
        "sx": "24.6cqw",
        "sy": "-3.0cqw",
        "r": "54deg",
        "d": "337ms"
      },
      {
        "left": "39.44cqw",
        "top": "46.43cqw",
        "bp": "-23.50cqw -20.96cqw",
        "sx": "44.7cqw",
        "sy": "21.2cqw",
        "r": "38deg",
        "d": "442ms"
      },
      {
        "left": "42.94cqw",
        "top": "46.43cqw",
        "bp": "-26.99cqw -20.96cqw",
        "sx": "30.4cqw",
        "sy": "-6.5cqw",
        "r": "32deg",
        "d": "189ms"
      },
      {
        "left": "46.43cqw",
        "top": "46.43cqw",
        "bp": "-30.48cqw -20.96cqw",
        "sx": "-38.8cqw",
        "sy": "-12.7cqw",
        "r": "0deg",
        "d": "103ms"
      }
    ]
  },
  {
    "slug": "campagne-institutionnelle-afera",
    "title": "Campagne Institutionnelle AFERA",
    "g": "/test-8/img/map/afera-g.jpg",
    "c": "/test-8/img/map/afera-c.jpg",
    "bs": "36.69cqw 24.46cqw",
    "tiles": [
      {
        "left": "70.89cqw",
        "top": "28.96cqw",
        "bp": "-14.85cqw 0.00cqw",
        "sx": "-68.9cqw",
        "sy": "6.1cqw",
        "r": "21deg",
        "d": "638ms"
      },
      {
        "left": "60.41cqw",
        "top": "32.46cqw",
        "bp": "-4.37cqw -3.49cqw",
        "sx": "-54.7cqw",
        "sy": "-5.3cqw",
        "r": "25deg",
        "d": "306ms"
      },
      {
        "left": "63.90cqw",
        "top": "32.46cqw",
        "bp": "-7.86cqw -3.49cqw",
        "sx": "-31.0cqw",
        "sy": "31.8cqw",
        "r": "12deg",
        "d": "186ms"
      },
      {
        "left": "67.39cqw",
        "top": "32.46cqw",
        "bp": "-11.36cqw -3.49cqw",
        "sx": "-16.0cqw",
        "sy": "5.9cqw",
        "r": "3deg",
        "d": "657ms"
      },
      {
        "left": "70.89cqw",
        "top": "32.46cqw",
        "bp": "-14.85cqw -3.49cqw",
        "sx": "-49.7cqw",
        "sy": "-20.0cqw",
        "r": "-10deg",
        "d": "588ms"
      },
      {
        "left": "74.38cqw",
        "top": "32.46cqw",
        "bp": "-18.34cqw -3.49cqw",
        "sx": "-71.2cqw",
        "sy": "27.5cqw",
        "r": "34deg",
        "d": "242ms"
      },
      {
        "left": "56.91cqw",
        "top": "35.95cqw",
        "bp": "-0.88cqw -6.99cqw",
        "sx": "-31.7cqw",
        "sy": "3.5cqw",
        "r": "-54deg",
        "d": "200ms"
      },
      {
        "left": "60.41cqw",
        "top": "35.95cqw",
        "bp": "-4.37cqw -6.99cqw",
        "sx": "1.8cqw",
        "sy": "-33.9cqw",
        "r": "-27deg",
        "d": "256ms"
      },
      {
        "left": "63.90cqw",
        "top": "35.95cqw",
        "bp": "-7.86cqw -6.99cqw",
        "sx": "-36.8cqw",
        "sy": "-2.3cqw",
        "r": "9deg",
        "d": "520ms"
      },
      {
        "left": "67.39cqw",
        "top": "35.95cqw",
        "bp": "-11.36cqw -6.99cqw",
        "sx": "-27.1cqw",
        "sy": "15.0cqw",
        "r": "48deg",
        "d": "102ms"
      },
      {
        "left": "70.89cqw",
        "top": "35.95cqw",
        "bp": "-14.85cqw -6.99cqw",
        "sx": "-9.6cqw",
        "sy": "42.7cqw",
        "r": "-51deg",
        "d": "562ms"
      },
      {
        "left": "74.38cqw",
        "top": "35.95cqw",
        "bp": "-18.34cqw -6.99cqw",
        "sx": "-16.9cqw",
        "sy": "37.8cqw",
        "r": "-55deg",
        "d": "395ms"
      },
      {
        "left": "77.87cqw",
        "top": "35.95cqw",
        "bp": "-21.84cqw -6.99cqw",
        "sx": "11.0cqw",
        "sy": "-19.6cqw",
        "r": "0deg",
        "d": "173ms"
      },
      {
        "left": "88.35cqw",
        "top": "35.95cqw",
        "bp": "-32.32cqw -6.99cqw",
        "sx": "-6.5cqw",
        "sy": "17.0cqw",
        "r": "16deg",
        "d": "59ms"
      },
      {
        "left": "56.91cqw",
        "top": "39.44cqw",
        "bp": "-0.88cqw -10.48cqw",
        "sx": "-15.3cqw",
        "sy": "9.0cqw",
        "r": "-24deg",
        "d": "539ms"
      },
      {
        "left": "60.41cqw",
        "top": "39.44cqw",
        "bp": "-4.37cqw -10.48cqw",
        "sx": "-21.7cqw",
        "sy": "-8.5cqw",
        "r": "7deg",
        "d": "292ms"
      },
      {
        "left": "63.90cqw",
        "top": "39.44cqw",
        "bp": "-7.86cqw -10.48cqw",
        "sx": "-17.2cqw",
        "sy": "-12.6cqw",
        "r": "58deg",
        "d": "290ms"
      },
      {
        "left": "67.39cqw",
        "top": "39.44cqw",
        "bp": "-11.36cqw -10.48cqw",
        "sx": "-3.7cqw",
        "sy": "33.2cqw",
        "r": "-57deg",
        "d": "14ms"
      },
      {
        "left": "70.89cqw",
        "top": "39.44cqw",
        "bp": "-14.85cqw -10.48cqw",
        "sx": "3.1cqw",
        "sy": "17.7cqw",
        "r": "21deg",
        "d": "160ms"
      },
      {
        "left": "74.38cqw",
        "top": "39.44cqw",
        "bp": "-18.34cqw -10.48cqw",
        "sx": "-34.7cqw",
        "sy": "27.2cqw",
        "r": "-54deg",
        "d": "322ms"
      },
      {
        "left": "77.87cqw",
        "top": "39.44cqw",
        "bp": "-21.84cqw -10.48cqw",
        "sx": "-6.2cqw",
        "sy": "-33.6cqw",
        "r": "32deg",
        "d": "326ms"
      },
      {
        "left": "81.37cqw",
        "top": "39.44cqw",
        "bp": "-25.33cqw -10.48cqw",
        "sx": "-73.4cqw",
        "sy": "48.4cqw",
        "r": "-6deg",
        "d": "489ms"
      },
      {
        "left": "84.86cqw",
        "top": "39.44cqw",
        "bp": "-28.82cqw -10.48cqw",
        "sx": "-60.1cqw",
        "sy": "34.0cqw",
        "r": "-55deg",
        "d": "535ms"
      },
      {
        "left": "88.35cqw",
        "top": "39.44cqw",
        "bp": "-32.32cqw -10.48cqw",
        "sx": "-78.0cqw",
        "sy": "39.2cqw",
        "r": "56deg",
        "d": "479ms"
      },
      {
        "left": "56.91cqw",
        "top": "42.94cqw",
        "bp": "-0.88cqw -13.97cqw",
        "sx": "-42.3cqw",
        "sy": "50.1cqw",
        "r": "-29deg",
        "d": "618ms"
      },
      {
        "left": "60.41cqw",
        "top": "42.94cqw",
        "bp": "-4.37cqw -13.97cqw",
        "sx": "7.4cqw",
        "sy": "-37.1cqw",
        "r": "-7deg",
        "d": "466ms"
      },
      {
        "left": "63.90cqw",
        "top": "42.94cqw",
        "bp": "-7.86cqw -13.97cqw",
        "sx": "-51.8cqw",
        "sy": "40.6cqw",
        "r": "-15deg",
        "d": "540ms"
      },
      {
        "left": "67.39cqw",
        "top": "42.94cqw",
        "bp": "-11.36cqw -13.97cqw",
        "sx": "-51.8cqw",
        "sy": "-7.1cqw",
        "r": "-43deg",
        "d": "683ms"
      },
      {
        "left": "70.89cqw",
        "top": "42.94cqw",
        "bp": "-14.85cqw -13.97cqw",
        "sx": "-30.5cqw",
        "sy": "15.7cqw",
        "r": "21deg",
        "d": "596ms"
      },
      {
        "left": "74.38cqw",
        "top": "42.94cqw",
        "bp": "-18.34cqw -13.97cqw",
        "sx": "-8.9cqw",
        "sy": "-7.0cqw",
        "r": "35deg",
        "d": "543ms"
      },
      {
        "left": "77.87cqw",
        "top": "42.94cqw",
        "bp": "-21.84cqw -13.97cqw",
        "sx": "0.2cqw",
        "sy": "-28.8cqw",
        "r": "-23deg",
        "d": "131ms"
      },
      {
        "left": "81.37cqw",
        "top": "42.94cqw",
        "bp": "-25.33cqw -13.97cqw",
        "sx": "-57.8cqw",
        "sy": "-31.0cqw",
        "r": "54deg",
        "d": "316ms"
      },
      {
        "left": "84.86cqw",
        "top": "42.94cqw",
        "bp": "-28.82cqw -13.97cqw",
        "sx": "-9.7cqw",
        "sy": "18.0cqw",
        "r": "-15deg",
        "d": "281ms"
      },
      {
        "left": "56.91cqw",
        "top": "46.43cqw",
        "bp": "-0.88cqw -17.47cqw",
        "sx": "-30.3cqw",
        "sy": "20.2cqw",
        "r": "12deg",
        "d": "605ms"
      },
      {
        "left": "60.41cqw",
        "top": "46.43cqw",
        "bp": "-4.37cqw -17.47cqw",
        "sx": "-41.4cqw",
        "sy": "-18.7cqw",
        "r": "-30deg",
        "d": "194ms"
      },
      {
        "left": "63.90cqw",
        "top": "46.43cqw",
        "bp": "-7.86cqw -17.47cqw",
        "sx": "27.1cqw",
        "sy": "2.7cqw",
        "r": "23deg",
        "d": "200ms"
      },
      {
        "left": "67.39cqw",
        "top": "46.43cqw",
        "bp": "-11.36cqw -17.47cqw",
        "sx": "16.7cqw",
        "sy": "-41.6cqw",
        "r": "-53deg",
        "d": "9ms"
      },
      {
        "left": "70.89cqw",
        "top": "46.43cqw",
        "bp": "-14.85cqw -17.47cqw",
        "sx": "-44.3cqw",
        "sy": "-4.7cqw",
        "r": "19deg",
        "d": "38ms"
      },
      {
        "left": "74.38cqw",
        "top": "46.43cqw",
        "bp": "-18.34cqw -17.47cqw",
        "sx": "-63.7cqw",
        "sy": "6.5cqw",
        "r": "-51deg",
        "d": "88ms"
      },
      {
        "left": "77.87cqw",
        "top": "46.43cqw",
        "bp": "-21.84cqw -17.47cqw",
        "sx": "9.4cqw",
        "sy": "-30.0cqw",
        "r": "-30deg",
        "d": "646ms"
      },
      {
        "left": "81.37cqw",
        "top": "46.43cqw",
        "bp": "-25.33cqw -17.47cqw",
        "sx": "12.4cqw",
        "sy": "1.0cqw",
        "r": "-15deg",
        "d": "215ms"
      },
      {
        "left": "84.86cqw",
        "top": "46.43cqw",
        "bp": "-28.82cqw -17.47cqw",
        "sx": "-51.9cqw",
        "sy": "2.0cqw",
        "r": "-43deg",
        "d": "76ms"
      },
      {
        "left": "60.41cqw",
        "top": "49.92cqw",
        "bp": "-4.37cqw -20.96cqw",
        "sx": "16.4cqw",
        "sy": "-6.0cqw",
        "r": "45deg",
        "d": "638ms"
      },
      {
        "left": "63.90cqw",
        "top": "49.92cqw",
        "bp": "-7.86cqw -20.96cqw",
        "sx": "16.3cqw",
        "sy": "24.8cqw",
        "r": "-4deg",
        "d": "434ms"
      },
      {
        "left": "67.39cqw",
        "top": "49.92cqw",
        "bp": "-11.36cqw -20.96cqw",
        "sx": "4.2cqw",
        "sy": "-11.5cqw",
        "r": "-41deg",
        "d": "377ms"
      },
      {
        "left": "70.89cqw",
        "top": "49.92cqw",
        "bp": "-14.85cqw -20.96cqw",
        "sx": "-55.4cqw",
        "sy": "31.3cqw",
        "r": "16deg",
        "d": "333ms"
      },
      {
        "left": "74.38cqw",
        "top": "49.92cqw",
        "bp": "-18.34cqw -20.96cqw",
        "sx": "-45.9cqw",
        "sy": "23.8cqw",
        "r": "45deg",
        "d": "188ms"
      },
      {
        "left": "77.87cqw",
        "top": "49.92cqw",
        "bp": "-21.84cqw -20.96cqw",
        "sx": "-36.5cqw",
        "sy": "-13.5cqw",
        "r": "-48deg",
        "d": "473ms"
      }
    ]
  },
  {
    "slug": "rebranding-la-poste-de-cote-divoire",
    "title": "Rebranding – La Poste de Côte d’Ivoire",
    "g": "/test-8/img/map/laposte-g.jpg",
    "c": "/test-8/img/map/laposte-c.jpg",
    "bs": "32.57cqw 24.46cqw",
    "tiles": [
      {
        "left": "49.92cqw",
        "top": "46.43cqw",
        "bp": "-16.28cqw 0.00cqw",
        "sx": "33.8cqw",
        "sy": "-37.9cqw",
        "r": "-50deg",
        "d": "442ms"
      },
      {
        "left": "53.42cqw",
        "top": "46.43cqw",
        "bp": "-19.77cqw 0.00cqw",
        "sx": "0.9cqw",
        "sy": "1.1cqw",
        "r": "27deg",
        "d": "474ms"
      },
      {
        "left": "39.44cqw",
        "top": "49.92cqw",
        "bp": "-5.80cqw -3.49cqw",
        "sx": "-10.2cqw",
        "sy": "25.4cqw",
        "r": "-51deg",
        "d": "317ms"
      },
      {
        "left": "42.94cqw",
        "top": "49.92cqw",
        "bp": "-9.29cqw -3.49cqw",
        "sx": "-21.8cqw",
        "sy": "14.5cqw",
        "r": "-50deg",
        "d": "311ms"
      },
      {
        "left": "46.43cqw",
        "top": "49.92cqw",
        "bp": "-12.79cqw -3.49cqw",
        "sx": "1.3cqw",
        "sy": "24.3cqw",
        "r": "-19deg",
        "d": "289ms"
      },
      {
        "left": "49.92cqw",
        "top": "49.92cqw",
        "bp": "-16.28cqw -3.49cqw",
        "sx": "34.4cqw",
        "sy": "-28.0cqw",
        "r": "24deg",
        "d": "334ms"
      },
      {
        "left": "53.42cqw",
        "top": "49.92cqw",
        "bp": "-19.77cqw -3.49cqw",
        "sx": "-17.8cqw",
        "sy": "-37.7cqw",
        "r": "30deg",
        "d": "451ms"
      },
      {
        "left": "56.91cqw",
        "top": "49.92cqw",
        "bp": "-23.27cqw -3.49cqw",
        "sx": "-2.1cqw",
        "sy": "39.1cqw",
        "r": "60deg",
        "d": "285ms"
      },
      {
        "left": "39.44cqw",
        "top": "53.42cqw",
        "bp": "-5.80cqw -6.99cqw",
        "sx": "2.9cqw",
        "sy": "24.6cqw",
        "r": "-21deg",
        "d": "469ms"
      },
      {
        "left": "42.94cqw",
        "top": "53.42cqw",
        "bp": "-9.29cqw -6.99cqw",
        "sx": "-11.9cqw",
        "sy": "-14.1cqw",
        "r": "59deg",
        "d": "528ms"
      },
      {
        "left": "46.43cqw",
        "top": "53.42cqw",
        "bp": "-12.79cqw -6.99cqw",
        "sx": "-22.0cqw",
        "sy": "-17.7cqw",
        "r": "-14deg",
        "d": "24ms"
      },
      {
        "left": "49.92cqw",
        "top": "53.42cqw",
        "bp": "-16.28cqw -6.99cqw",
        "sx": "-14.6cqw",
        "sy": "-14.5cqw",
        "r": "-11deg",
        "d": "199ms"
      },
      {
        "left": "53.42cqw",
        "top": "53.42cqw",
        "bp": "-19.77cqw -6.99cqw",
        "sx": "17.4cqw",
        "sy": "-17.1cqw",
        "r": "-11deg",
        "d": "553ms"
      },
      {
        "left": "56.91cqw",
        "top": "53.42cqw",
        "bp": "-23.27cqw -6.99cqw",
        "sx": "-41.3cqw",
        "sy": "4.3cqw",
        "r": "-38deg",
        "d": "180ms"
      },
      {
        "left": "42.94cqw",
        "top": "56.91cqw",
        "bp": "-9.29cqw -10.48cqw",
        "sx": "-33.5cqw",
        "sy": "-12.4cqw",
        "r": "49deg",
        "d": "288ms"
      },
      {
        "left": "46.43cqw",
        "top": "56.91cqw",
        "bp": "-12.79cqw -10.48cqw",
        "sx": "31.3cqw",
        "sy": "-34.7cqw",
        "r": "-53deg",
        "d": "557ms"
      },
      {
        "left": "49.92cqw",
        "top": "56.91cqw",
        "bp": "-16.28cqw -10.48cqw",
        "sx": "-33.9cqw",
        "sy": "-27.5cqw",
        "r": "-58deg",
        "d": "666ms"
      },
      {
        "left": "53.42cqw",
        "top": "56.91cqw",
        "bp": "-19.77cqw -10.48cqw",
        "sx": "27.1cqw",
        "sy": "-15.4cqw",
        "r": "14deg",
        "d": "559ms"
      },
      {
        "left": "56.91cqw",
        "top": "56.91cqw",
        "bp": "-23.27cqw -10.48cqw",
        "sx": "-27.0cqw",
        "sy": "-3.6cqw",
        "r": "-18deg",
        "d": "83ms"
      },
      {
        "left": "42.94cqw",
        "top": "60.41cqw",
        "bp": "-9.29cqw -13.97cqw",
        "sx": "-16.1cqw",
        "sy": "-49.3cqw",
        "r": "-20deg",
        "d": "86ms"
      },
      {
        "left": "46.43cqw",
        "top": "60.41cqw",
        "bp": "-12.79cqw -13.97cqw",
        "sx": "-43.0cqw",
        "sy": "3.2cqw",
        "r": "-48deg",
        "d": "664ms"
      },
      {
        "left": "49.92cqw",
        "top": "60.41cqw",
        "bp": "-16.28cqw -13.97cqw",
        "sx": "-9.0cqw",
        "sy": "8.9cqw",
        "r": "2deg",
        "d": "534ms"
      },
      {
        "left": "53.42cqw",
        "top": "60.41cqw",
        "bp": "-19.77cqw -13.97cqw",
        "sx": "-20.5cqw",
        "sy": "-15.4cqw",
        "r": "-16deg",
        "d": "345ms"
      },
      {
        "left": "56.91cqw",
        "top": "60.41cqw",
        "bp": "-23.27cqw -13.97cqw",
        "sx": "20.4cqw",
        "sy": "-27.5cqw",
        "r": "-43deg",
        "d": "505ms"
      },
      {
        "left": "46.43cqw",
        "top": "63.90cqw",
        "bp": "-12.79cqw -17.47cqw",
        "sx": "0.7cqw",
        "sy": "14.3cqw",
        "r": "-51deg",
        "d": "632ms"
      },
      {
        "left": "49.92cqw",
        "top": "63.90cqw",
        "bp": "-16.28cqw -17.47cqw",
        "sx": "37.5cqw",
        "sy": "-23.5cqw",
        "r": "45deg",
        "d": "682ms"
      },
      {
        "left": "53.42cqw",
        "top": "63.90cqw",
        "bp": "-19.77cqw -17.47cqw",
        "sx": "-19.4cqw",
        "sy": "-62.5cqw",
        "r": "-12deg",
        "d": "91ms"
      },
      {
        "left": "56.91cqw",
        "top": "63.90cqw",
        "bp": "-23.27cqw -17.47cqw",
        "sx": "28.1cqw",
        "sy": "28.9cqw",
        "r": "21deg",
        "d": "24ms"
      },
      {
        "left": "42.94cqw",
        "top": "67.39cqw",
        "bp": "-9.29cqw -20.96cqw",
        "sx": "7.6cqw",
        "sy": "1.7cqw",
        "r": "42deg",
        "d": "112ms"
      },
      {
        "left": "46.43cqw",
        "top": "67.39cqw",
        "bp": "-12.79cqw -20.96cqw",
        "sx": "-5.6cqw",
        "sy": "-26.1cqw",
        "r": "-42deg",
        "d": "251ms"
      },
      {
        "left": "49.92cqw",
        "top": "67.39cqw",
        "bp": "-16.28cqw -20.96cqw",
        "sx": "21.1cqw",
        "sy": "28.6cqw",
        "r": "-12deg",
        "d": "700ms"
      }
    ]
  },
  {
    "slug": "identite-graphique-civ-un-reve-de-francophonie",
    "title": "Identité Graphique CIV – Un Rêve de Francophonie",
    "g": "/test-8/img/map/pavillon-g.jpg",
    "c": "/test-8/img/map/pavillon-c.jpg",
    "bs": "38.35cqw 27.96cqw",
    "tiles": [
      {
        "left": "60.41cqw",
        "top": "53.42cqw",
        "bp": "-3.45cqw 0.00cqw",
        "sx": "-43.6cqw",
        "sy": "-32.8cqw",
        "r": "-6deg",
        "d": "541ms"
      },
      {
        "left": "63.90cqw",
        "top": "53.42cqw",
        "bp": "-6.95cqw 0.00cqw",
        "sx": "-35.3cqw",
        "sy": "40.6cqw",
        "r": "-53deg",
        "d": "482ms"
      },
      {
        "left": "67.39cqw",
        "top": "53.42cqw",
        "bp": "-10.44cqw 0.00cqw",
        "sx": "-37.2cqw",
        "sy": "-41.4cqw",
        "r": "22deg",
        "d": "159ms"
      },
      {
        "left": "70.89cqw",
        "top": "53.42cqw",
        "bp": "-13.93cqw 0.00cqw",
        "sx": "3.4cqw",
        "sy": "-35.2cqw",
        "r": "-53deg",
        "d": "469ms"
      },
      {
        "left": "74.38cqw",
        "top": "53.42cqw",
        "bp": "-17.43cqw 0.00cqw",
        "sx": "-71.8cqw",
        "sy": "-6.3cqw",
        "r": "42deg",
        "d": "37ms"
      },
      {
        "left": "77.87cqw",
        "top": "53.42cqw",
        "bp": "-20.92cqw 0.00cqw",
        "sx": "-47.3cqw",
        "sy": "-33.5cqw",
        "r": "-15deg",
        "d": "222ms"
      },
      {
        "left": "60.41cqw",
        "top": "56.91cqw",
        "bp": "-3.45cqw -3.49cqw",
        "sx": "-3.8cqw",
        "sy": "1.6cqw",
        "r": "0deg",
        "d": "609ms"
      },
      {
        "left": "63.90cqw",
        "top": "56.91cqw",
        "bp": "-6.95cqw -3.49cqw",
        "sx": "-14.8cqw",
        "sy": "-13.5cqw",
        "r": "54deg",
        "d": "287ms"
      },
      {
        "left": "67.39cqw",
        "top": "56.91cqw",
        "bp": "-10.44cqw -3.49cqw",
        "sx": "-28.4cqw",
        "sy": "31.4cqw",
        "r": "59deg",
        "d": "319ms"
      },
      {
        "left": "70.89cqw",
        "top": "56.91cqw",
        "bp": "-13.93cqw -3.49cqw",
        "sx": "-10.7cqw",
        "sy": "34.4cqw",
        "r": "10deg",
        "d": "490ms"
      },
      {
        "left": "74.38cqw",
        "top": "56.91cqw",
        "bp": "-17.43cqw -3.49cqw",
        "sx": "7.3cqw",
        "sy": "-9.4cqw",
        "r": "-9deg",
        "d": "350ms"
      },
      {
        "left": "60.41cqw",
        "top": "60.41cqw",
        "bp": "-3.45cqw -6.99cqw",
        "sx": "3.0cqw",
        "sy": "14.6cqw",
        "r": "-49deg",
        "d": "494ms"
      },
      {
        "left": "63.90cqw",
        "top": "60.41cqw",
        "bp": "-6.95cqw -6.99cqw",
        "sx": "18.6cqw",
        "sy": "-21.1cqw",
        "r": "-33deg",
        "d": "137ms"
      },
      {
        "left": "67.39cqw",
        "top": "60.41cqw",
        "bp": "-10.44cqw -6.99cqw",
        "sx": "9.3cqw",
        "sy": "-22.5cqw",
        "r": "7deg",
        "d": "528ms"
      },
      {
        "left": "70.89cqw",
        "top": "60.41cqw",
        "bp": "-13.93cqw -6.99cqw",
        "sx": "3.3cqw",
        "sy": "16.1cqw",
        "r": "-53deg",
        "d": "673ms"
      },
      {
        "left": "74.38cqw",
        "top": "60.41cqw",
        "bp": "-17.43cqw -6.99cqw",
        "sx": "14.0cqw",
        "sy": "26.1cqw",
        "r": "51deg",
        "d": "483ms"
      },
      {
        "left": "60.41cqw",
        "top": "63.90cqw",
        "bp": "-3.45cqw -10.48cqw",
        "sx": "26.1cqw",
        "sy": "-19.8cqw",
        "r": "-29deg",
        "d": "431ms"
      },
      {
        "left": "63.90cqw",
        "top": "63.90cqw",
        "bp": "-6.95cqw -10.48cqw",
        "sx": "-5.6cqw",
        "sy": "-47.8cqw",
        "r": "-40deg",
        "d": "329ms"
      },
      {
        "left": "67.39cqw",
        "top": "63.90cqw",
        "bp": "-10.44cqw -10.48cqw",
        "sx": "-52.7cqw",
        "sy": "24.2cqw",
        "r": "43deg",
        "d": "528ms"
      },
      {
        "left": "70.89cqw",
        "top": "63.90cqw",
        "bp": "-13.93cqw -10.48cqw",
        "sx": "-57.5cqw",
        "sy": "8.2cqw",
        "r": "19deg",
        "d": "272ms"
      },
      {
        "left": "74.38cqw",
        "top": "63.90cqw",
        "bp": "-17.43cqw -10.48cqw",
        "sx": "-24.6cqw",
        "sy": "-57.8cqw",
        "r": "13deg",
        "d": "182ms"
      },
      {
        "left": "60.41cqw",
        "top": "67.39cqw",
        "bp": "-3.45cqw -13.97cqw",
        "sx": "-59.3cqw",
        "sy": "12.4cqw",
        "r": "48deg",
        "d": "152ms"
      },
      {
        "left": "63.90cqw",
        "top": "67.39cqw",
        "bp": "-6.95cqw -13.97cqw",
        "sx": "14.8cqw",
        "sy": "-58.5cqw",
        "r": "-26deg",
        "d": "629ms"
      },
      {
        "left": "67.39cqw",
        "top": "67.39cqw",
        "bp": "-10.44cqw -13.97cqw",
        "sx": "1.3cqw",
        "sy": "-57.1cqw",
        "r": "1deg",
        "d": "479ms"
      },
      {
        "left": "70.89cqw",
        "top": "67.39cqw",
        "bp": "-13.93cqw -13.97cqw",
        "sx": "-62.1cqw",
        "sy": "5.4cqw",
        "r": "9deg",
        "d": "518ms"
      },
      {
        "left": "74.38cqw",
        "top": "67.39cqw",
        "bp": "-17.43cqw -13.97cqw",
        "sx": "-44.7cqw",
        "sy": "9.3cqw",
        "r": "-7deg",
        "d": "197ms"
      },
      {
        "left": "88.35cqw",
        "top": "67.39cqw",
        "bp": "-31.40cqw -13.97cqw",
        "sx": "-0.7cqw",
        "sy": "-57.7cqw",
        "r": "45deg",
        "d": "450ms"
      },
      {
        "left": "63.90cqw",
        "top": "70.89cqw",
        "bp": "-6.95cqw -17.47cqw",
        "sx": "-43.2cqw",
        "sy": "-17.8cqw",
        "r": "7deg",
        "d": "506ms"
      },
      {
        "left": "67.39cqw",
        "top": "70.89cqw",
        "bp": "-10.44cqw -17.47cqw",
        "sx": "-51.5cqw",
        "sy": "9.9cqw",
        "r": "-21deg",
        "d": "323ms"
      },
      {
        "left": "70.89cqw",
        "top": "70.89cqw",
        "bp": "-13.93cqw -17.47cqw",
        "sx": "-40.5cqw",
        "sy": "-62.6cqw",
        "r": "-21deg",
        "d": "478ms"
      },
      {
        "left": "74.38cqw",
        "top": "70.89cqw",
        "bp": "-17.43cqw -17.47cqw",
        "sx": "-10.3cqw",
        "sy": "-63.5cqw",
        "r": "-51deg",
        "d": "143ms"
      },
      {
        "left": "84.86cqw",
        "top": "70.89cqw",
        "bp": "-27.91cqw -17.47cqw",
        "sx": "-73.9cqw",
        "sy": "-32.1cqw",
        "r": "-1deg",
        "d": "124ms"
      },
      {
        "left": "81.37cqw",
        "top": "74.38cqw",
        "bp": "-24.41cqw -20.96cqw",
        "sx": "-18.6cqw",
        "sy": "-72.2cqw",
        "r": "-12deg",
        "d": "486ms"
      },
      {
        "left": "84.86cqw",
        "top": "74.38cqw",
        "bp": "-27.91cqw -20.96cqw",
        "sx": "-61.4cqw",
        "sy": "-19.3cqw",
        "r": "-2deg",
        "d": "10ms"
      },
      {
        "left": "81.37cqw",
        "top": "77.87cqw",
        "bp": "-24.41cqw -24.46cqw",
        "sx": "0.5cqw",
        "sy": "4.1cqw",
        "r": "32deg",
        "d": "211ms"
      },
      {
        "left": "84.86cqw",
        "top": "77.87cqw",
        "bp": "-27.91cqw -24.46cqw",
        "sx": "1.3cqw",
        "sy": "-62.3cqw",
        "r": "20deg",
        "d": "385ms"
      }
    ]
  },
  {
    "slug": "branding-vases-dhonneur",
    "title": "Identité Visuelle – Vases d’Honneur",
    "g": "/test-8/img/map/badges-g.jpg",
    "c": "/test-8/img/map/badges-c.jpg",
    "bs": "27.96cqw 24.69cqw",
    "tiles": [
      {
        "left": "53.42cqw",
        "top": "67.39cqw",
        "bp": "-10.48cqw -0.12cqw",
        "sx": "36.2cqw",
        "sy": "5.5cqw",
        "r": "-17deg",
        "d": "401ms"
      },
      {
        "left": "56.91cqw",
        "top": "67.39cqw",
        "bp": "-13.97cqw -0.12cqw",
        "sx": "-3.4cqw",
        "sy": "-58.1cqw",
        "r": "-36deg",
        "d": "204ms"
      },
      {
        "left": "42.94cqw",
        "top": "70.89cqw",
        "bp": "0.00cqw -3.61cqw",
        "sx": "-6.4cqw",
        "sy": "-59.4cqw",
        "r": "-21deg",
        "d": "280ms"
      },
      {
        "left": "46.43cqw",
        "top": "70.89cqw",
        "bp": "-3.49cqw -3.61cqw",
        "sx": "7.8cqw",
        "sy": "-0.5cqw",
        "r": "-18deg",
        "d": "457ms"
      },
      {
        "left": "49.92cqw",
        "top": "70.89cqw",
        "bp": "-6.99cqw -3.61cqw",
        "sx": "29.2cqw",
        "sy": "-61.0cqw",
        "r": "-42deg",
        "d": "636ms"
      },
      {
        "left": "53.42cqw",
        "top": "70.89cqw",
        "bp": "-10.48cqw -3.61cqw",
        "sx": "-43.5cqw",
        "sy": "-4.9cqw",
        "r": "30deg",
        "d": "183ms"
      },
      {
        "left": "56.91cqw",
        "top": "70.89cqw",
        "bp": "-13.97cqw -3.61cqw",
        "sx": "-38.9cqw",
        "sy": "-31.3cqw",
        "r": "47deg",
        "d": "474ms"
      },
      {
        "left": "60.41cqw",
        "top": "70.89cqw",
        "bp": "-17.47cqw -3.61cqw",
        "sx": "-3.4cqw",
        "sy": "-61.2cqw",
        "r": "-31deg",
        "d": "33ms"
      },
      {
        "left": "42.94cqw",
        "top": "74.38cqw",
        "bp": "0.00cqw -7.10cqw",
        "sx": "-27.1cqw",
        "sy": "-61.5cqw",
        "r": "-8deg",
        "d": "74ms"
      },
      {
        "left": "46.43cqw",
        "top": "74.38cqw",
        "bp": "-3.49cqw -7.10cqw",
        "sx": "-13.1cqw",
        "sy": "5.5cqw",
        "r": "58deg",
        "d": "523ms"
      },
      {
        "left": "49.92cqw",
        "top": "74.38cqw",
        "bp": "-6.99cqw -7.10cqw",
        "sx": "-35.8cqw",
        "sy": "-53.7cqw",
        "r": "-42deg",
        "d": "395ms"
      },
      {
        "left": "53.42cqw",
        "top": "74.38cqw",
        "bp": "-10.48cqw -7.10cqw",
        "sx": "-6.8cqw",
        "sy": "14.9cqw",
        "r": "19deg",
        "d": "15ms"
      },
      {
        "left": "56.91cqw",
        "top": "74.38cqw",
        "bp": "-13.97cqw -7.10cqw",
        "sx": "12.8cqw",
        "sy": "-14.6cqw",
        "r": "-20deg",
        "d": "250ms"
      },
      {
        "left": "60.41cqw",
        "top": "74.38cqw",
        "bp": "-17.47cqw -7.10cqw",
        "sx": "3.0cqw",
        "sy": "-15.0cqw",
        "r": "-58deg",
        "d": "266ms"
      },
      {
        "left": "63.90cqw",
        "top": "74.38cqw",
        "bp": "-20.96cqw -7.10cqw",
        "sx": "-31.6cqw",
        "sy": "-40.6cqw",
        "r": "23deg",
        "d": "451ms"
      },
      {
        "left": "67.39cqw",
        "top": "74.38cqw",
        "bp": "-24.46cqw -7.10cqw",
        "sx": "-56.3cqw",
        "sy": "-37.2cqw",
        "r": "5deg",
        "d": "340ms"
      },
      {
        "left": "46.43cqw",
        "top": "77.87cqw",
        "bp": "-3.49cqw -10.60cqw",
        "sx": "29.1cqw",
        "sy": "2.2cqw",
        "r": "18deg",
        "d": "162ms"
      },
      {
        "left": "49.92cqw",
        "top": "77.87cqw",
        "bp": "-6.99cqw -10.60cqw",
        "sx": "-24.9cqw",
        "sy": "-25.2cqw",
        "r": "-22deg",
        "d": "561ms"
      },
      {
        "left": "53.42cqw",
        "top": "77.87cqw",
        "bp": "-10.48cqw -10.60cqw",
        "sx": "-30.3cqw",
        "sy": "-18.2cqw",
        "r": "5deg",
        "d": "145ms"
      },
      {
        "left": "56.91cqw",
        "top": "77.87cqw",
        "bp": "-13.97cqw -10.60cqw",
        "sx": "-1.7cqw",
        "sy": "-57.9cqw",
        "r": "59deg",
        "d": "528ms"
      },
      {
        "left": "60.41cqw",
        "top": "77.87cqw",
        "bp": "-17.47cqw -10.60cqw",
        "sx": "34.9cqw",
        "sy": "-9.1cqw",
        "r": "59deg",
        "d": "201ms"
      },
      {
        "left": "63.90cqw",
        "top": "77.87cqw",
        "bp": "-20.96cqw -10.60cqw",
        "sx": "-9.3cqw",
        "sy": "-74.3cqw",
        "r": "24deg",
        "d": "202ms"
      },
      {
        "left": "67.39cqw",
        "top": "77.87cqw",
        "bp": "-24.46cqw -10.60cqw",
        "sx": "7.0cqw",
        "sy": "-63.8cqw",
        "r": "1deg",
        "d": "590ms"
      },
      {
        "left": "46.43cqw",
        "top": "81.37cqw",
        "bp": "-3.49cqw -14.09cqw",
        "sx": "-6.0cqw",
        "sy": "-48.4cqw",
        "r": "-49deg",
        "d": "369ms"
      },
      {
        "left": "49.92cqw",
        "top": "81.37cqw",
        "bp": "-6.99cqw -14.09cqw",
        "sx": "-23.8cqw",
        "sy": "4.3cqw",
        "r": "-3deg",
        "d": "138ms"
      },
      {
        "left": "53.42cqw",
        "top": "81.37cqw",
        "bp": "-10.48cqw -14.09cqw",
        "sx": "-29.9cqw",
        "sy": "-25.8cqw",
        "r": "9deg",
        "d": "574ms"
      },
      {
        "left": "56.91cqw",
        "top": "81.37cqw",
        "bp": "-13.97cqw -14.09cqw",
        "sx": "-49.9cqw",
        "sy": "7.4cqw",
        "r": "-39deg",
        "d": "342ms"
      },
      {
        "left": "60.41cqw",
        "top": "81.37cqw",
        "bp": "-17.47cqw -14.09cqw",
        "sx": "-2.6cqw",
        "sy": "-68.6cqw",
        "r": "45deg",
        "d": "3ms"
      },
      {
        "left": "63.90cqw",
        "top": "81.37cqw",
        "bp": "-20.96cqw -14.09cqw",
        "sx": "-35.6cqw",
        "sy": "5.6cqw",
        "r": "-30deg",
        "d": "587ms"
      },
      {
        "left": "67.39cqw",
        "top": "81.37cqw",
        "bp": "-24.46cqw -14.09cqw",
        "sx": "-32.1cqw",
        "sy": "-64.5cqw",
        "r": "16deg",
        "d": "561ms"
      },
      {
        "left": "49.92cqw",
        "top": "84.86cqw",
        "bp": "-6.99cqw -17.58cqw",
        "sx": "27.7cqw",
        "sy": "-40.3cqw",
        "r": "-9deg",
        "d": "184ms"
      },
      {
        "left": "53.42cqw",
        "top": "84.86cqw",
        "bp": "-10.48cqw -17.58cqw",
        "sx": "21.5cqw",
        "sy": "5.3cqw",
        "r": "24deg",
        "d": "141ms"
      },
      {
        "left": "56.91cqw",
        "top": "84.86cqw",
        "bp": "-13.97cqw -17.58cqw",
        "sx": "-26.8cqw",
        "sy": "-19.5cqw",
        "r": "34deg",
        "d": "390ms"
      },
      {
        "left": "60.41cqw",
        "top": "84.86cqw",
        "bp": "-17.47cqw -17.58cqw",
        "sx": "-1.3cqw",
        "sy": "-22.5cqw",
        "r": "37deg",
        "d": "16ms"
      },
      {
        "left": "63.90cqw",
        "top": "84.86cqw",
        "bp": "-20.96cqw -17.58cqw",
        "sx": "-47.9cqw",
        "sy": "-44.4cqw",
        "r": "-56deg",
        "d": "146ms"
      },
      {
        "left": "49.92cqw",
        "top": "88.35cqw",
        "bp": "-6.99cqw -21.08cqw",
        "sx": "1.0cqw",
        "sy": "-76.0cqw",
        "r": "-9deg",
        "d": "177ms"
      },
      {
        "left": "53.42cqw",
        "top": "88.35cqw",
        "bp": "-10.48cqw -21.08cqw",
        "sx": "-20.6cqw",
        "sy": "-74.8cqw",
        "r": "-29deg",
        "d": "581ms"
      },
      {
        "left": "56.91cqw",
        "top": "88.35cqw",
        "bp": "-13.97cqw -21.08cqw",
        "sx": "32.1cqw",
        "sy": "-82.2cqw",
        "r": "40deg",
        "d": "38ms"
      },
      {
        "left": "60.41cqw",
        "top": "88.35cqw",
        "bp": "-17.47cqw -21.08cqw",
        "sx": "8.8cqw",
        "sy": "-11.9cqw",
        "r": "-9deg",
        "d": "509ms"
      }
    ]
  }
];
