export const SITE_DATA = {
  "siteName": "Bordeaux Appartement",
  "contactEmail": "puflorent@gmail.com",
  "contactPhone": "+33 6 42 98 45 35",
  "currency": "€",
  "language": "fr",
  "properties": [
    {
      "name": "Appartement 1 chambre - Bordeaux",
      "bedrooms": 1,
      "bathrooms": 1,
      "location": "Bordeaux, Nouvelle-Aquitaine, France",
      "maxGuests": 2,
      "pricePerNight": 80,
      "amenities": [
        "Wi-Fi",
        "Cuisine équipée",
        "Linge de maison",
        "Centre-ville",
        "Proche vignobles",
        "Transports en commun"
      ],
      "description": "Charmant appartement d'une chambre au cœur de Bordeaux, ville UNESCO au patrimoine exceptionnel. Idéalement situé pour découvrir les quais de la Garonne, la place de la Bourse et les célèbres vignobles bordelais. Parfait pour un séjour en couple ou en solo."
    }
  ]
};

export type SiteData = typeof SITE_DATA;
