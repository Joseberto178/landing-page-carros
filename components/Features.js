function Features() {
  try {
    const features = [
      {
        icon: 'shield-check',
        title: 'Garantia Total',
        description: 'Todos os veículos com garantia completa e assistência 24h'
      },
      {
        icon: 'award',
        title: 'Certificados',
        description: 'Carros inspecionados e certificados por especialistas'
      },
      {
        icon: 'credit-card',
        title: 'Financiamento',
        description: 'Melhores taxas e condições especiais de pagamento'
      },
      {
        icon: 'truck',
        title: 'Entrega Rápida',
        description: 'Entregamos seu carro novo em todo o país'
      }
    ];

    return (
      <section className="py-20 bg-[var(--bg-light)]" data-name="features" data-file="components/Features.js">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-full bg-white shadow-lg flex items-center justify-center mx-auto mb-4">
                  <div className={`icon-${feature.icon} text-2xl text-[var(--secondary-color)]`}></div>
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-[var(--text-secondary)]">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Features component error:', error);
    return null;
  }
}