import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Gamepad2, Sparkles, Gift, Heart, Users, Zap, Star, Play, ArrowRight } from 'lucide-react'
import logo from './assets/logo-new.jpg'
import gamingPlatform1 from './assets/gaming_platform_1.webp'
import gamingPlatform2 from './assets/gaming_platform_2.jpg'
import asset3d from './assets/3d_asset_1.png'
import './App.css'

function App() {
  const [isLogoAnimating, setIsLogoAnimating] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setIsLogoAnimating(prev => !prev)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const handlePlayClick = () => {
    window.open('https://flo.host/G8MqRtM/', '_blank')
  }

  const handleTryClick = () => {
    window.open('https://www.aiuxstudio.io', '_blank')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white overflow-hidden">
      {/* Hero Section */}
      <div className="relative min-h-screen flex flex-col items-center justify-center px-4">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-20 h-20 bg-yellow-400 rounded-full opacity-20 animate-bounce"></div>
          <div className="absolute top-40 right-20 w-16 h-16 bg-pink-400 rounded-full opacity-20 animate-pulse"></div>
          <div className="absolute bottom-40 left-20 w-24 h-24 bg-green-400 rounded-full opacity-20 animate-bounce delay-1000"></div>
          <div className="absolute bottom-20 right-10 w-18 h-18 bg-blue-400 rounded-full opacity-20 animate-pulse delay-500"></div>
        </div>

        {/* Main Logo */}
        <div className="relative z-10 mb-8">
          <img 
            src={logo} 
            alt="¡KIRA SE PIRA! by AIUX STUDIO" 
            className={`w-[768px] h-auto max-w-full transition-all duration-1000 ${
              isLogoAnimating 
                ? 'transform scale-110 rotate-2 drop-shadow-2xl' 
                : 'transform scale-100 rotate-0 drop-shadow-xl'
            }`}
          />
          <div className="absolute -inset-4 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 rounded-lg opacity-30 blur-xl animate-pulse"></div>
        </div>

        {/* Main CTA Button */}
        <Button 
          onClick={handlePlayClick}
          className="mb-12 px-12 py-6 text-2xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300 animate-pulse"
        >
          <Play className="mr-3 h-8 w-8" />
          JUGAR
        </Button>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 animate-bounce">
          <ArrowRight className="h-8 w-8 rotate-90 text-white/60" />
        </div>
      </div>

      {/* Content Section */}
      <div className="relative z-10 px-4 py-16 max-w-7xl mx-auto">
        {/* Main Heading */}
        <div className="text-center mb-16">
          <Badge className="mb-4 px-6 py-2 text-lg bg-gradient-to-r from-purple-500 to-pink-500">
            <Sparkles className="mr-2 h-5 w-5" />
            Tecnología UxIA de Vanguardia
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
            MY TURN TO PLAY
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold mb-8 text-blue-200">
            by AIUX STUDIO
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            La revolución en creación de videojuegos ha llegado. Con nuestra IA de última generación <strong>UxIA</strong>, 
            ahora puedes crear videojuegos completos y personalizados sin necesidad de saber programar.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <Card className="bg-gradient-to-br from-purple-800/50 to-blue-800/50 border-purple-500/30 backdrop-blur-sm">
            <CardContent className="p-6">
              <Gift className="h-12 w-12 text-yellow-400 mb-4" />
              <h3 className="text-xl font-bold mb-3 text-white">Regalos Únicos</h3>
              <p className="text-gray-300">
                Crea videojuegos personalizados para cumpleaños, bodas, bautizos, cenas de empresa y cualquier ocasión especial.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-pink-800/50 to-purple-800/50 border-pink-500/30 backdrop-blur-sm">
            <CardContent className="p-6">
              <Zap className="h-12 w-12 text-pink-400 mb-4" />
              <h3 className="text-xl font-bold mb-3 text-white">Tecnología Puntera</h3>
              <p className="text-gray-300">
                Nuestra IA UxIA utiliza algoritmos de vanguardia para generar experiencias de juego inmersivas y únicas.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-800/50 to-indigo-800/50 border-blue-500/30 backdrop-blur-sm">
            <CardContent className="p-6">
              <Users className="h-12 w-12 text-blue-400 mb-4" />
              <h3 className="text-xl font-bold mb-3 text-white">Para Todos</h3>
              <p className="text-gray-300">
                Sin conocimientos técnicos requeridos. Nuestra plataforma es intuitiva y accesible para cualquier persona.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Gaming Platforms Showcase */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center mb-8 text-white">
            Crea Juegos para Cualquier Plataforma
          </h3>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <img 
                src={gamingPlatform1} 
                alt="Plataformas de Gaming" 
                className="rounded-lg shadow-2xl w-full h-auto"
              />
            </div>
            <div>
              <img 
                src={gamingPlatform2} 
                alt="Mejores Plataformas Gaming" 
                className="rounded-lg shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>

        {/* Use Cases */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center mb-12 text-white">
            Ocasiones Perfectas para Regalar un Videojuego
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Heart, title: "San Valentín", desc: "Demuestra tu amor de forma única" },
              { icon: Gift, title: "Cumpleaños", desc: "El regalo más original y memorable" },
              { icon: Users, title: "Bodas", desc: "Celebra el amor con diversión interactiva" },
              { icon: Star, title: "Empresas", desc: "Incentivos y team building creativos" }
            ].map((item, index) => (
              <Card key={index} className="bg-gradient-to-br from-indigo-800/50 to-purple-800/50 border-indigo-500/30 backdrop-blur-sm text-center">
                <CardContent className="p-6">
                  <item.icon className="h-10 w-10 text-yellow-400 mx-auto mb-3" />
                  <h4 className="font-bold text-white mb-2">{item.title}</h4>
                  <p className="text-gray-300 text-sm">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* 3D Assets Preview */}
        <div className="mb-16 text-center">
          <h3 className="text-3xl font-bold mb-8 text-white">
            Assets 3D de Alta Calidad
          </h3>
          <div className="max-w-2xl mx-auto">
            <img 
              src={asset3d} 
              alt="Assets 3D para Videojuegos" 
              className="rounded-lg shadow-2xl w-full h-auto"
            />
          </div>
          <p className="text-xl text-gray-300 mt-6 max-w-3xl mx-auto">
            Nuestra tecnología UxIA genera automáticamente assets 3D profesionales, 
            personajes únicos y entornos inmersivos para tu videojuego.
          </p>
        </div>

        {/* Pricing Options */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center mb-12 text-white">
            Opciones Flexibles de Pago
          </h3>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="bg-gradient-to-br from-green-800/50 to-emerald-800/50 border-green-500/30 backdrop-blur-sm">
              <CardContent className="p-8 text-center">
                <Zap className="h-12 w-12 text-green-400 mx-auto mb-4" />
                <h4 className="text-2xl font-bold text-white mb-4">Pago por Uso</h4>
                <p className="text-gray-300 mb-6">
                  Paga solo por los videojuegos que crees. Perfecto para ocasiones especiales puntuales.
                </p>
                <Badge className="bg-green-500 text-black px-4 py-2">Desde €29</Badge>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-800/50 to-pink-800/50 border-purple-500/30 backdrop-blur-sm">
              <CardContent className="p-8 text-center">
                <Star className="h-12 w-12 text-purple-400 mx-auto mb-4" />
                <h4 className="text-2xl font-bold text-white mb-4">Suscripción</h4>
                <p className="text-gray-300 mb-6">
                  Acceso ilimitado para crear todos los videojuegos que quieras. Ideal para uso frecuente.
                </p>
                <Badge className="bg-purple-500 text-white px-4 py-2">€19.99/mes</Badge>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center mb-16">
          <h3 className="text-4xl font-bold mb-6 text-white">
            ¿Listo para Crear tu Primer Videojuego?
          </h3>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            No esperes más. La tecnología del futuro está aquí y es accesible para todos. 
            Crea experiencias únicas que sorprenderán a tus seres queridos.
          </p>
          <Button 
            onClick={handleTryClick}
            className="px-16 py-8 text-3xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300"
          >
            <Gamepad2 className="mr-4 h-10 w-10" />
            PRUEBA MY TURN TO PLAY
          </Button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-black/50 backdrop-blur-sm py-8 text-center">
        <p className="text-lg font-semibold text-gray-300">
          JUEGO DESARROLLADO POR AIUX STUDIO
        </p>
        <div className="mt-4 flex justify-center items-center space-x-2">
          <Sparkles className="h-5 w-5 text-yellow-400" />
          <span className="text-sm text-gray-400">Powered by UxIA Technology</span>
          <Sparkles className="h-5 w-5 text-yellow-400" />
        </div>
      </footer>
    </div>
  )
}

export default App

