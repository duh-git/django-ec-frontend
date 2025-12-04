import React from "react";

const SpecialOffers = () => {
  const offers = [
    {
      id: 1,
      title: "Скидка 20% на все смартфоны",
      description: "Только до конца месяца",
      // image: "http://95.31.6.150:8000/media/products/special_offers/phones.webp",
      image: "http://localhost:8000/media/products/special_offers/phones.webp",
      badge: "Акция",
    },
    {
      id: 2,
      title: "Рассрочка 0% на 12 месяцев",
      description: "На всю технику Apple",
      // image: "http://95.31.6.150:8000/media/products/special_offers/apples.png",
      image: "http://localhost:8000/media/products/special_offers/apples.png",
      badge: "Выгода",
    },
    {
      id: 3,
      title: "Подарок к покупке",
      description: "Чехол в подарок к каждому смартфону",
      // image: "http://95.31.6.150:8000/media/products/special_offers/covers.webp",
      image: "http://localhost:8000/media/products/special_offers/covers.webp",
      badge: "Подарок",
    },
  ];

  return (
    <section>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
          Специальные предложения
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className="bg-white rounded-lg shadow-sm overflow-hidden group hover:shadow-md transition-shadow"
            >
              <div className="relative">
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 right-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                  {offer.badge}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2">
                  {offer.title}
                </h3>
                <p className="text-gray-600 text-sm">{offer.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecialOffers;
