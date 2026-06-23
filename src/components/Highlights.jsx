function Highlights() {
  return (
    <section className="bg-black py-20 px-6" id="design">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">
            Design revolucionário
          </h2>

          <p className="text-xl text-gray-400">
            Cada detalhe foi pensado para criar a melhor experiência
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">

          {/* Titânio */}
          <div className="bg-gray-900 rounded-3xl p-8">
            <img
              className="w-full rounded-2xl mb-4"
              src="/img/titanium.jpeg"
              alt="iphone-titanio"
            />

            <h3 className="font-bold mb-2 text-3xl text-white">
              Titânio Premium
            </h3>

            <p className="text-gray-300">
              Estrutura em titânio de grau aeroespacial.
              O smartphone mais forte e mais leve.
            </p>
          </div>

          {/* iOS */}
          <div className="bg-gray-900 rounded-3xl p-8">
            <img
              className="w-full rounded-2xl mb-4"
              src="/img/ios19.png.jpeg"
              alt="ios 2026"
            />

            <h3 className="font-bold mb-2 text-3xl text-white">
              iOS 26
            </h3>

            <p className="text-gray-300">
              Sistema mais avançado do mundo com IA integrada.
            </p>
          </div>

        </div>

        {/* A18 PRO */}
        <div
          className="bg-gray-900 rounded-3xl p-12 mb-16"
          id="performance"
        >
          <h3 className="text-4xl font-bold mb-6 text-gradient">
            A18 Pro
          </h3>

          <p className="text-gray-300 mb-6">
            O chip mais poderoso em um smartphone
          </p>

          <img
            className="w-full rounded-2xl mb-6"
            src="/img/iphone.p.png"
            alt="chip a18"
          />

          <ul className="space-y-3 text-gray-300">
            <li>CPU 20% mais rápida</li>
            <li>GPU 25% mais eficiente</li>
            <li>Neural Engine com 16 núcleos</li>
            <li>Ray Tracing acelerado por hardware</li>
          </ul>
        </div>

        {/* Câmeras */}
        <div id="camera" className="text-center">
          <h3 className="text-4xl font-bold mb-10">
            Sistema de câmera Pro avançado
          </h3>

          <div className="grid md:grid-cols-3 gap-6">

            <div className="bg-gray-900 rounded-2xl p-8 hover:scale-105 transition-all duration-300">
              <div className="text-4xl font-bold text-blue-600 mb-4">
                48MP
              </div>

              <h4 className="text-xl font-semibold mb-2">
                Principal
              </h4>

              <p className="text-gray-400">
                Sensor Quad Pixel com foco automático.
              </p>
            </div>

            <div className="bg-gray-900 rounded-2xl p-8 hover:scale-105 transition-all duration-300">
              <div className="text-4xl font-bold text-pink-500 mb-4">
                12MP
              </div>

              <h4 className="text-xl font-semibold mb-2">
                Ultra Wide
              </h4>

              <p className="text-gray-400">
                Campo de visão de 120° com modo noturno.
              </p>
            </div>

            <div className="bg-gray-900 rounded-2xl p-8 hover:scale-105 transition-all duration-300">
              <div className="text-4xl font-bold text-blue-600 mb-4">
                12MP
              </div>

              <h4 className="text-xl font-semibold mb-2">
                Telefoto 5x
              </h4>

              <p className="text-gray-400">
                Zoom óptico de 5x com estabilização.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Highlights;