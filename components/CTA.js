function CTA() {
  try {
    return (
      <section 
        id="contact"
        className="py-20 relative"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
        data-name="cta"
        data-file="components/CTA.js"
      >
        <div className="absolute inset-0 bg-[var(--primary-color)] bg-opacity-90"></div>
        
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Pronto Para Seu Próximo Carro?
          </h2>
          <p className="text-xl mb-8 text-gray-200">
            Entre em contato conosco e descubra as melhores ofertas
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary flex items-center justify-center">
              <div className="icon-phone mr-2"></div>
              Ligar Agora
            </button>
            <button className="bg-white text-[var(--primary-color)] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 flex items-center justify-center">
              <div className="icon-mail mr-2"></div>
              Enviar Email
            </button>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('CTA component error:', error);
    return null;
  }
}