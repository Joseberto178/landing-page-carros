function CarGrid() {
  try {
    const cars = [
      {
        id: 1,
        name: 'Tesla Model S',
        category: 'Elétrico',
        price: 'R$ 450.000',
        image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        specs: ['0-100 em 2.1s', 'Autonomia 652km', 'Autopilot']
      },
      {
        id: 2,
        name: 'Porsche 911',
        category: 'Esportivo',
        price: 'R$ 680.000',
        image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        specs: ['450 HP', '0-100 em 3.5s', 'Tração AWD']
      },
      {
        id: 3,
        name: 'BMW X7',
        category: 'SUV',
        price: 'R$ 520.000',
        image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        specs: ['7 lugares', 'Teto panorâmico', 'Sistema de som premium']
      },
      {
        id: 4,
        name: 'Mercedes-Benz AMG',
        category: 'Sedan',
        price: 'R$ 590.000',
        image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        specs: ['577 HP', 'Interior luxuoso', 'Tecnologia MBUX']
      },
      {
        id: 5,
        name: 'Audi e-tron GT',
        category: 'Elétrico',
        price: 'R$ 720.000',
        image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        specs: ['637 HP', 'Autonomia 488km', 'Carregamento rápido']
      },
      {
        id: 6,
        name: 'Range Rover Sport',
        category: 'SUV',
        price: 'R$ 650.000',
        image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        specs: ['Off-road superior', 'Luxo extremo', 'Suspensão adaptativa']
      }
    ];

    return (
      <section id="vehicles" className="py-20" data-name="car-grid" data-file="components/CarGrid.js">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Nossa Coleção Premium</h2>
            <p className="text-xl text-[var(--text-secondary)]">
              Veículos cuidadosamente selecionados para você
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cars.map((car) => (
              <div key={car.id} className="card">
                <div className="relative h-64 overflow-hidden">
                  <img src={car.image} alt={car.name} className="w-full h-full object-cover" />
                  <div className="absolute top-4 right-4 bg-[var(--secondary-color)] text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {car.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">{car.name}</h3>
                  <p className="text-2xl font-bold text-[var(--secondary-color)] mb-4">{car.price}</p>
                  <ul className="space-y-2 mb-4">
                    {car.specs.map((spec, index) => (
                      <li key={index} className="flex items-center text-[var(--text-secondary)]">
                        <div className="icon-check text-green-500 mr-2"></div>
                        {spec}
                      </li>
                    ))}
                  </ul>
                  <button className="w-full btn-secondary">
                    Ver Detalhes
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('CarGrid component error:', error);
    return null;
  }
}