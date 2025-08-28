/* eslint-disable react/prop-types */
export function ProductCard({ cardData }) {
  return (
    <div className="bg-white rounded-xl shadow-lg w-64 p-4 flex flex-col gap-3 hover:scale-105 transition-transform">
      <img
        src={cardData.image}
        alt={cardData.name}
        className="rounded-lg h-40 w-full object-cover"
      />

      <h2 className="text-lg font-semibold">{cardData.name}</h2>
      <p className="text-sm text-gray-600">{cardData.description}</p>

      <p className="font-bold text-blue-700">₹{cardData.price}</p>

      <div className="flex justify-between items-center text-sm text-gray-500">
        <span>{cardData.category}</span>
        <span>
          {cardData.quantity > 0 ? (
            <span className="text-green-600">In Stock</span>
          ) : (
            <span className="text-red-600">Out of Stock</span>
          )}
        </span>
      </div>

      <button className="bg-blue-600 hover:bg-blue-800 text-white py-2 px-4 rounded-lg font-medium mt-2">
        Buy Now
      </button>
    </div>
  );
}
