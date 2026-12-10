export default function StatCard({ icon: Icon, label, value, tint = "brand" }) {
  const tintas = {
    brand: "bg-brand-50 text-brand-600",
    sunset: "bg-sunset-50 text-sunset-600",
  };

  return (
    <div className="bg-white rounded-xl shadow-soft p-5 flex items-center gap-4">
      <div className={`p-3 rounded-lg ${tintas[tint]}`}>
        <Icon size={20} />
      </div>
      <div>
        <p className="text-2xl font-extrabold text-gray-900 leading-none">{value}</p>
        <p className="text-sm text-gray-500 mt-1">{label}</p>
      </div>
    </div>
  );
}
