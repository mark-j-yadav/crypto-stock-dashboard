export default function StockCard({ name, price }) {
  return (
    <div className="bg-gray-800 p-4 rounded-xl">
      <h2>{name}</h2>
      <p className="text-blue-400 text-xl">${price}</p>
    </div>
  );
}