export default function CryptoCard({ name, price }) {
  return (
    <div className="bg-gray-800 p-4 rounded-xl">
      <h2 className="capitalize">{name}</h2>
      <p className="text-green-400 text-xl">${price}</p>
    </div>
  );
}