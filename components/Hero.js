function Hero() {
  try {
    return (
      <section 
        id="home"
        className="relative h-screen flex items-center justify-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
        data-name="hero"
        data-file="components/Hero.js"
      >
        <div className="absolute inset-0 gradient-overlay"></div>
        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
            Seu Carro dos Sonhos Está Aqui
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200">
            Descubra uma seleção premium de carros modernos com tecnologia de ponta e design sofisticado
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary">
              Ver Catálogo
            </button>
            <button className="bg-white text-[var(--primary-color)] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300">
              Agendar Test Drive
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
          <div className="icon-chevron-down text-white text-3xl animate-bounce"></div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Hero component error:', error);
    return null;
  }
}