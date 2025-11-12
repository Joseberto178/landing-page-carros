function Testimonials() {
  try {
    const testimonials = [
      {
        name: 'Carlos Silva',
        role: 'Empresário',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
        text: 'Excelente atendimento e veículos de primeira qualidade. Comprei meu Tesla aqui e não poderia estar mais satisfeito!'
      },
      {
        name: 'Marina Santos',
        role: 'Advogada',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
        text: 'Profissionais muito atenciosos e transparentes. O processo de compra foi tranquilo e seguro.'
      },
      {
        name: 'Roberto Oliveira',
        role: 'Médico',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
        text: 'Melhor concessionária da região! Encontrei exatamente o que procurava com ótimas condições de pagamento.'
      }
    ];

    return (
      <section className="py-20 bg-[var(--bg-light)]" data-name="testimonials" data-file="components/Testimonials.js">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">O Que Dizem Nossos Clientes</h2>
            <p className="text-xl text-[var(--text-secondary)]">
              Experiências reais de quem já realizou o sonho
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-lg">
                <div className="flex items-center mb-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-bold text-lg">{testimonial.name}</h4>
                    <p className="text-[var(--text-secondary)]">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-[var(--text-secondary)] italic">"{testimonial.text}"</p>
                <div className="flex mt-4 text-[var(--secondary-color)]">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="icon-star text-lg"></div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Testimonials component error:', error);
    return null;
  }
}