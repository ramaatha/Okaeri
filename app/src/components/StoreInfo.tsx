import { Gift, Sparkles, Truck, ShieldCheck } from "lucide-react";

export default function StoreInfo() {
  const features = [
    {
      icon: <Gift size={32} className="text-red-600" />,
      title: "Unique Products",
      desc: "Carefully curated everyday items",
    },
    {
      icon: <Sparkles size={32} className="text-red-600" />,
      title: "Minimalist Design",
      desc: "Simple, clean, and functional",
    },
    {
      icon: <Truck size={32} className="text-red-600" />,
      title: "Fast Delivery",
      desc: "Get your order within 2-3 days",
    },
    {
      icon: <ShieldCheck size={32} className="text-red-600" />,
      title: "Quality Assured",
      desc: "Every product checked for quality",
    },
  ];

  return (
    <div className="py-16 px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome to OKAERI
        </h2>
        <p className="text-gray-500 mb-12">
          Your everyday Japanese-style variety store
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {features.map((f) => (
            <div key={f.title} className="flex flex-col items-center gap-3">
              {f.icon}
              <h3 className="font-semibold text-gray-800">{f.title}</h3>
              <p className="text-sm text-gray-500">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
