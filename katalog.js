'use strict';
const properties = {
  "bis": {
    "name": "BIS Apartments",
    "city": "Kotor",
    "area": "Prčanj",
    "address": "Nogalja, Prčanj",
    "desc": "Apartmani u Prčnju imaju pogled na zaliv, opremljenu kuhinju ili čajnu kuhinju i pristup privatnom parkingu.",
    "url": "bis-apartments"
  },
  "city": {
    "name": "City-Side Apartments",
    "city": "Tivat",
    "area": "Tivat",
    "address": "Stari put 55a, Tivat",
    "desc": "U Tivtu možeš birati između jednosobnog apartmana sa terasom i većeg apartmana sa dvije odvojene spavaće sobe.",
    "url": "city-side-apartments"
  },
  "siesta": {
    "name": "Siesta Apartments",
    "city": "Budva",
    "area": "Budva",
    "address": "Kanjoša Macedonovića 54, Budva",
    "desc": "Studiji u Budvi imaju čajnu kuhinju i sopstveno kupatilo. Opcije se razlikuju po rasporedu kreveta i po tome imaju li balkon ili terasu.",
    "url": "apartments-siesta-budva"
  },
  "vista": {
    "name": "Vista Apartment",
    "city": "Kotor",
    "area": "Dobrota",
    "address": "Dobrota, Kotor",
    "desc": "Apartmani u Dobroti sa balkonom i sopstvenom kuhinjom. U ponudi su različite veličine za parove, porodice i veće grupe.",
    "url": "bonita-city-apartment"
  }
};
const listings = [
  {
    "id": "bis-s",
    "prop": "bis",
    "label": "Studio sa pogledom na more",
    "name": "BIS Apartments · Studio sa pogledom na more",
    "city": "Kotor",
    "area": "Prčanj",
    "capacity": 2,
    "size": 25,
    "rate": 65,
    "beds": "Veliki bračni krevet",
    "photos": [
      "foto/bis-s-1.jpg",
      "foto/bis-s-2.jpg",
      "foto/bis-s-3.jpg"
    ]
  },
  {
    "id": "bis-1",
    "prop": "bis",
    "label": "Jednosobni apartman sa pogledom na more",
    "name": "BIS Apartments · Jednosobni apartman sa pogledom na more",
    "city": "Kotor",
    "area": "Prčanj",
    "capacity": 4,
    "size": 35,
    "rate": 95,
    "beds": "Veliki bračni krevet i krevet na sprat",
    "photos": [
      "foto/bis-1-1.jpg"
    ]
  },
  {
    "id": "bis-3",
    "prop": "bis",
    "label": "Trosobni apartman sa pogledom na more",
    "name": "BIS Apartments · Trosobni apartman sa pogledom na more",
    "city": "Kotor",
    "area": "Prčanj",
    "capacity": 6,
    "size": 75,
    "rate": 150,
    "beds": "Dva velika bračna i dva odvojena kreveta",
    "photos": [
      "foto/bis-3-1.jpg",
      "foto/bis-3-2.jpg",
      "foto/bis-3-3.jpg"
    ]
  },
  {
    "id": "city-1",
    "prop": "city",
    "label": "Jednosobni apartman sa terasom",
    "name": "City-Side Apartments · Jednosobni apartman sa terasom",
    "city": "Tivat",
    "area": "Tivat",
    "capacity": 2,
    "size": 35,
    "rate": 95,
    "beds": "Veliki bračni krevet i kauč na razvlačenje",
    "photos": [
      "foto/city-1-1.jpg",
      "foto/city-1-2.jpg",
      "foto/city-1-3.jpg"
    ]
  },
  {
    "id": "city-2",
    "prop": "city",
    "label": "Dvosobni apartman",
    "name": "City-Side Apartments · Dvosobni apartman",
    "city": "Tivat",
    "area": "Tivat",
    "capacity": 4,
    "size": 75,
    "rate": 135,
    "beds": "Dva velika bračna kreveta",
    "photos": [
      "foto/city-2-1.jpg",
      "foto/city-2-2.jpg",
      "foto/city-2-3.jpg"
    ]
  },
  {
    "id": "siesta-1",
    "prop": "siesta",
    "label": "Studio sa balkonom i kaučem",
    "name": "Siesta Apartments · Studio sa balkonom i kaučem",
    "city": "Budva",
    "area": "Budva",
    "capacity": 3,
    "size": 30,
    "rate": 65,
    "beds": "Veliki bračni krevet i kauč na razvlačenje",
    "photos": [
      "foto/siesta-1-1.jpg",
      "foto/siesta-1-2.jpg",
      "foto/siesta-1-3.jpg"
    ]
  },
  {
    "id": "siesta-2",
    "prop": "siesta",
    "label": "Studio sa terasom",
    "name": "Siesta Apartments · Studio sa terasom",
    "city": "Budva",
    "area": "Budva",
    "capacity": 3,
    "size": 35,
    "rate": 95,
    "beds": "Veliki bračni krevet i jedan odvojeni krevet",
    "photos": [
      "foto/siesta-2-1.jpg",
      "foto/siesta-2-2.jpg",
      "foto/siesta-2-3.jpg"
    ]
  },
  {
    "id": "siesta-3",
    "prop": "siesta",
    "label": "Studio sa balkonom za četvoro",
    "name": "Siesta Apartments · Studio sa balkonom za četvoro",
    "city": "Budva",
    "area": "Budva",
    "capacity": 4,
    "size": 35,
    "rate": 105,
    "beds": "Veliki bračni krevet i dva odvojena kreveta",
    "photos": [
      "foto/siesta-3-1.jpg",
      "foto/siesta-3-2.jpg",
      "foto/siesta-3-3.jpg"
    ]
  },
  {
    "id": "siesta-5",
    "prop": "siesta",
    "label": "Studio sa balkonom za troje",
    "name": "Siesta Apartments · Studio sa balkonom za troje",
    "city": "Budva",
    "area": "Budva",
    "capacity": 3,
    "size": 35,
    "rate": 95,
    "beds": "Veliki bračni krevet i jedan odvojeni krevet",
    "photos": [
      "foto/siesta-5-1.jpg",
      "foto/siesta-5-2.jpg",
      "foto/siesta-5-3.jpg"
    ]
  },
  {
    "id": "vista-1",
    "prop": "vista",
    "label": "Jednosobni apartman sa balkonom",
    "name": "Vista Apartment · Jednosobni apartman sa balkonom",
    "city": "Kotor",
    "area": "Dobrota",
    "capacity": 2,
    "size": 50,
    "rate": 95,
    "beds": "Veliki bračni krevet i kauč na razvlačenje",
    "photos": [
      "foto/vista-1-1.jpg",
      "foto/vista-1-2.jpg",
      "foto/vista-1-3.jpg"
    ]
  },
  {
    "id": "vista-2",
    "prop": "vista",
    "label": "Dvosobni apartman sa balkonom",
    "name": "Vista Apartment · Dvosobni apartman sa balkonom",
    "city": "Kotor",
    "area": "Dobrota",
    "capacity": 4,
    "size": 65,
    "rate": 120,
    "beds": "Veliki bračni krevet i dva kauča na razvlačenje",
    "photos": [
      "foto/vista-2-1.jpg",
      "foto/vista-2-2.jpg",
      "foto/vista-2-3.jpg"
    ]
  },
  {
    "id": "vista-4",
    "prop": "vista",
    "label": "Četvorosobni apartman sa balkonom",
    "name": "Vista Apartment · Četvorosobni apartman sa balkonom",
    "city": "Kotor",
    "area": "Dobrota",
    "capacity": 7,
    "size": 110,
    "rate": 150,
    "beds": "Veliki bračni krevet i tri kauča na razvlačenje",
    "photos": [
      "foto/vista-4-1.jpg",
      "foto/vista-4-2.jpg",
      "foto/vista-4-3.jpg"
    ]
  }
];

