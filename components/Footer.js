function Footer() {
  try {
    return (
      <footer id="about" className="bg-[var(--primary-color)] text-white py-12" data-name="footer" data-file="components/Footer.js">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="icon-car text-2xl text-[var(--secondary-color)]"></div>
                <span className="text-2xl font-bold">AutoElite</span>
              </div>
              <p className="text-gray-400">
                Sua loja de confiança para carros modernos e premium.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4">Links Rápidos</h3>
              <ul className="space-y-2">
                <li><a href="#home" className="text-gray-400 hover:text-[var(--secondary-color)]">Início</a></li>
                <li><a href="#vehicles" className="text-gray-400 hover:text-[var(--secondary-color)]">Veículos</a></li>
                <li><a href="#about" className="text-gray-400 hover:text-[var(--secondary-color)]">Sobre Nós</a></li>
                <li><a href="#contact" className="text-gray-400 hover:text-[var(--secondary-color)]">Contato</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4">Contato</h3>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center">
                  <div className="icon-map-pin mr-2"></div>
                  Av. Principal, 1000 - São Paulo
                </li>
                <li className="flex items-center">
                  <div className="icon-phone mr-2"></div>
                  (11) 98765-4321
                </li>
                <li className="flex items-center">
                  <div className="icon-mail mr-2"></div>
                  contato@autoelite.com
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4">Redes Sociais</h3>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-white bg-opacity-10 rounded-full flex items-center justify-center hover:bg-[var(--secondary-color)] transition-colors">
                  <div className="icon-facebook"></div>
                </a>
                <a href="#" className="w-10 h-10 bg-white bg-opacity-10 rounded-full flex items-center justify-center hover:bg-[var(--secondary-color)] transition-colors">
                  <div className="icon-instagram"></div>
                </a>
                <a href="#" className="w-10 h-10 bg-white bg-opacity-10 rounded-full flex items-center justify-center hover:bg-[var(--secondary-color)] transition-colors">
                  <div className="icon-twitter"></div>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
            <p>&copy; 2025 AutoElite. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    );
  } catch (error) {
    console.error('Footer component error:', error);
    return null;
  }
}