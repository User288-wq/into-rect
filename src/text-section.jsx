import { soxna } from '../data/data';

export default function TextSection() {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold">
        Mandarine vous accompagne
      </h2>

      <p className="mt-2">
        Laissez-vous guider, nous sélectionnons ici votre offre
        en fonction de vos besoins
      </p>

      <div className="flex items-center justify-center my-10 gap-6">
        {soxna.map((item, index) => (
          <div
            key={item.id ?? index}
            className={`flex items-center justify-center flex-col border border-amber-500 ${item.color} p-4 rounded-lg`}
          >
            <h3 className="text-2xl font-bold">{item.title}</h3>
            <h4 className="mt-2">vos objets publicitaires</h4>
            <div className="bg-white w-8 h-8 rounded-full mt-3" />
          </div>
        ))}
      </div>
    </div>
  );
}
