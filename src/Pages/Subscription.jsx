import React from 'react';
import bgImage from '../Images/00.png'; // Use your sidebar's background image

const subscriptions = [
  {
    name: "Mirror",
    price: "Free",
    features: [
      "Basic journaling",
      "No login required",
      "Limited history",
    ],
    highlight: false,
  },
  {
    name: "Architect",
    price: "$9/mo",
    features: [
      "Unlimited journaling",
      "Priority support",
      "Advanced analytics",
    ],
    highlight: true, // Highlight this as the recommended tier
  },
  {
    name: "Visionary",
    price: "$19/mo",
    features: [
      "All Architect features",
      "Personalized insights",
      "Early access to new features",
    ],
    highlight: false,
  },
];

const Subscription = () => {
  return (
    <div
      className="min-h-screen flex flex-col items-center py-12 px-4"
      style={{
        background: 'linear-gradient(180deg, #e9ecef 0%, #f8f9fa 100%)',
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center pt-10 drop-shadow-sm">Subscription Plans</h1>
      <div className="flex gap-8 w-full max-w-5xl justify-center items-center pt-20">
        {subscriptions.map((sub) => (
          <div
            key={sub.name}
            className={`flex-1 bg-white/90 rounded-2xl shadow-lg border border-gray-200 p-8 flex flex-col items-center transition-transform duration-200 hover:-translate-y-2 ${
              sub.highlight ? "ring-2 ring-blue-300 scale-105" : ""
            }`}
            style={{ minWidth: 260, maxWidth: 340 }}
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-2">{sub.name}</h2>
            <div className="text-2xl font-bold text-gray-600 mb-4">{sub.price}</div>
            <ul className="text-gray-700 mb-6 list-disc list-inside space-y-2 text-left w-full max-w-xs">
              {sub.features.map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>
            {sub.highlight && (
              <span className="bg-gray-100 text-gray-700 text-xs font-medium px-3 py-1 rounded-full mb-2">
                Most Popular
              </span>
            )}
            <button
              className={`mt-auto w-full py-2 rounded-lg font-semibold transition-colors duration-200 ${
                sub.highlight
                  ? "bg-gray-600 text-white hover:bg-gray-700"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-50"
              }`}
            >
              {sub.highlight ? "Choose Architect" : `Choose ${sub.name}`}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Subscription;