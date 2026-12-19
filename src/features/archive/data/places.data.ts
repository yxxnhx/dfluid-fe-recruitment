import type { Place } from "../types/place.type";

/*
 * 장소 카드 데이터
 * - year: 착공(또는 설계) 연도. 연도 필터(1000~2000) 범위 안에서 대륙별로 고르게 분포하도록 구성
 * - 시안의 카드 4개(Pisa, Sagrada Família, Fallingwater, Saint Basil's)는 시안 이미지 사용, 나머지는 임시 이미지
 * - 설명은 직접 작성 (6줄 말줄임 확인을 위해 길이를 다양하게)
 */
export const places: readonly Place[] = [
  {
    id: "pisa",
    country: "Italy",
    name: "Pisa", // 시안의 "Pica"는 오타로 보고 수정
    year: 1173,
    continent: "europe",
    image: "/assets/card-pisa.png",
    description:
      "The Leaning Tower of Pisa, or simply the Tower of Pisa (torre di Pisa), is the campanile, or freestanding bell tower, of Pisa Cathedral. It is known for its nearly four-degree lean, the result of an unstable foundation. The tower is one of three structures in the Pisa's Cathedral Square (Piazza del Duomo), which includes the cathedral and Pisa Baptistry.",
  },
  {
    id: "sagrada-familia",
    country: "Spain",
    name: "Sagrada Família",
    year: 1882,
    continent: "europe",
    image: "/assets/card-sagrada-familia.png",
    description:
      "The Basílica i Temple Expiatori de la Sagrada Família, otherwise known as Sagrada Família, is a church under construction in the Eixample district of Barcelona, Catalonia, Spain. It is the largest unfinished Catholic church in the world. Designed by Catalan architect Antoni Gaudí (1852–1926), in 2005 his work on Sagrada Família was added to an existing (1984) UNESCO World Heritage Site, &quot;Works of Antoni Gaudí&quot;. On 7 November 2010, Pope Benedict XVI consecrated the church and proclaimed it a minor basilica.",
  },
  {
    id: "fallingwater",
    country: "US",
    name: "Fallingwater",
    year: 1935,
    continent: "america",
    image: "/assets/card-fallingwater.png",
    description:
      "Fallingwater is a house designed by the architect Frank Lloyd Wright in 1935. Situated in the Mill Run section of Stewart township, in the Laurel Highlands of southwest Pennsylvania, about 70 miles (110 km) southeast of Pittsburgh in the United States, it is built partly over a waterfall on the Bear Run river. The house was designed to serve as a weekend retreat for Liliane and Edgar J. Kaufmann, the owner of Pittsburgh's Kaufmann's Department Store.",
  },
  {
    id: "saint-basils",
    country: "Russia",
    name: "Saint Basil's Cathedral",
    year: 1555,
    continent: "europe",
    image: "/assets/card-saint-basils.png",
    description:
      "The Cathedral of Vasily the Blessed (Russian: Собор Василия Блаженного, romanized: Sobor Vasiliya Blazhennogo), known in English as Saint Basil's Cathedral, is an Orthodox church in Red Square of Moscow, and is one of the most popular cultural symbols of Russia.",
  },
  {
    id: "taj-mahal",
    country: "India",
    name: "Taj Mahal",
    year: 1632,
    continent: "asia",
    image: "/assets/card-taj-mahal.jpg",
    description:
      "Emperor Shah Jahan built this white marble mausoleum in Agra in memory of his wife Mumtaz Mahal. The tomb sits on a raised platform framed by four minarets and a long garden with reflecting pools. Inlaid semi-precious stones form floral patterns across the marble. The whole complex took around two decades and thousands of artisans to finish.",
  },
  {
    id: "angkor-wat",
    country: "Cambodia",
    name: "Angkor Wat",
    year: 1113,
    continent: "asia",
    image: "/assets/card-angkor-wat.jpg",
    description:
      "Built as a Hindu temple for King Suryavarman II, Angkor Wat later became a Buddhist site. Its five towers represent the peaks of Mount Meru, and a wide moat surrounds the whole complex. Long galleries are covered in bas-reliefs showing myths and historical battles. It appears on the national flag of Cambodia.",
  },
  {
    id: "forbidden-city",
    country: "China",
    name: "Forbidden City",
    year: 1406,
    continent: "asia",
    image: "/assets/card-forbidden-city.jpg",
    description:
      "This walled palace complex in Beijing was home to emperors of the Ming and Qing dynasties for almost five hundred years. Its halls are laid out along a strict north–south axis that reflects imperial order. Yellow roof tiles, a colour reserved for the emperor, cover most of the buildings. It now houses the Palace Museum.",
  },
  {
    id: "machu-picchu",
    country: "Peru",
    name: "Machu Picchu",
    year: 1450,
    continent: "america",
    image: "/assets/card-machu-picchu.jpg",
    description:
      "The Inca built this estate high on a ridge above the Urubamba River. Its stone walls fit together without mortar, a technique that helped them survive earthquakes. Terraces on the steep slopes were used for farming and to control erosion. The site was abandoned about a century after it was built and remained little known outside the region for centuries.",
  },
  {
    id: "golden-gate-bridge",
    country: "US",
    name: "Golden Gate Bridge",
    year: 1933,
    continent: "america",
    image: "/assets/card-golden-gate-bridge.jpg",
    description:
      "This suspension bridge spans the strait between San Francisco Bay and the Pacific Ocean. When it opened, it had the longest main span of any suspension bridge in the world. Its orange colour was chosen to stand out in the frequent fog. Painting and maintenance continue year-round to protect the steel from salty air.",
  },
  {
    id: "sydney-opera-house",
    country: "Australia",
    name: "Sydney Opera House",
    year: 1959,
    continent: "oceania",
    image: "/assets/card-sydney-opera-house.jpg",
    description:
      "Danish architect Jørn Utzon won the design competition with a series of sail-like shells on the edge of Sydney Harbour. Engineering the curved roofs took years, and the building opened well over budget and behind schedule. The shells are covered with more than a million tiles. It hosts thousands of performances every year.",
  },
  {
    id: "royal-exhibition-building",
    country: "Australia",
    name: "Royal Exhibition Building",
    year: 1879,
    continent: "oceania",
    image: "/assets/card-royal-exhibition-building.jpg",
    description:
      "Melbourne built this hall to host international exhibitions in the late nineteenth century. Its dome and long naves mix several European styles. Australia's first federal parliament opened here in 1901. It still holds exhibitions and sits within the Carlton Gardens.",
  },
  {
    id: "notre-dame",
    country: "France",
    name: "Notre-Dame de Paris",
    year: 1163,
    continent: "europe",
    image: "/assets/card-notre-dame.jpg",
    description:
      "This cathedral on the Île de la Cité is one of the best-known works of French Gothic architecture. Flying buttresses let its walls hold large stained-glass windows. A fire in 2019 destroyed the spire and much of the roof. After years of restoration, the cathedral reopened to visitors in 2024.",
  },
];
