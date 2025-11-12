function Stats() {
  try {
    const stats = [
      { number: '500+', label: 'Carros Vendidos' },
      { number: '98%', label: 'Clientes Satisfeitos' },
      { number: '15+', label: 'Anos de Experiência' },
      { number: '50+', label: 'Marcas Disponíveis' }
    ];

    return (
      <section className="py-20 bg-[var(--primary-color)]" data-name="stats" data-file="components/Stats.js">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl font-bold text-[var(--secondary-color)] mb-2">
                  {stat.number}
                </div>
                <div className="text-white text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Stats component error:', error);
    return null;
  }
}