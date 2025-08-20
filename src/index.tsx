import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { serveStatic } from 'hono/cloudflare-workers'
import { renderer } from './renderer'

const app = new Hono()

// Enable CORS for API routes
app.use('/api/*', cors())

// Serve static files
app.use('/static/*', serveStatic({ root: './public' }))

app.use(renderer)

// Main page
app.get('/', (c) => {
  return c.render(
    <div class="min-h-screen aviation-grid">
      {/* Navigation Header */}
      <header class="bg-aviation-dark/80 backdrop-blur-md border-b border-aviation-gray-800 sticky top-0 z-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between items-center h-16">
            <div class="flex items-center space-x-4">
              <div class="flex items-center">
                <i class="fas fa-plane text-aviation-blue text-2xl mr-3"></i>
                <h1 class="text-2xl font-bold bg-gradient-to-r from-aviation-blue to-aviation-cyan bg-clip-text text-transparent">
                  AviationWX
                </h1>
              </div>
            </div>
            
            <nav class="hidden md:flex items-center space-x-8">
              <a href="#aviation" class="nav-link active">
                <i class="fas fa-cloud mr-2"></i>Aviation Weather
              </a>
              <a href="#helicopter" class="nav-link">
                <i class="fas fa-helicopter mr-2"></i>Helicopter Ops
              </a>
              <a href="#agriculture" class="nav-link">
                <i class="fas fa-seedling mr-2"></i>Agriculture
              </a>
              <a href="#flood" class="nav-link">
                <i class="fas fa-water mr-2"></i>Flood Warning
              </a>
            </nav>

            <button class="md:hidden text-aviation-gray-300 hover:text-aviation-blue transition-colors">
              <i class="fas fa-bars text-xl"></i>
            </button>
          </div>
        </div>
      </header>

      <main class="flex-1">
        {/* Hero Section */}
        <section class="relative py-20 px-4 sm:px-6 lg:px-8">
          <div class="max-w-7xl mx-auto">
            <div class="text-center">
              <h2 class="text-4xl md:text-6xl font-bold mb-6">
                <span class="bg-gradient-to-r from-aviation-blue via-aviation-cyan to-aviation-green bg-clip-text text-transparent">
                  Professional Weather Services
                </span>
              </h2>
              <p class="text-xl text-aviation-gray-300 max-w-3xl mx-auto mb-8">
                Comprehensive weather analytics for Nigerian and West African aviation, helicopter operations, 
                agriculture, and flood monitoring with real-time data and AI-powered insights.
              </p>
              <div class="flex flex-col sm:flex-row gap-4 justify-center">
                <button class="aviation-btn">
                  <i class="fas fa-chart-line mr-2"></i>
                  Get Weather Data
                </button>
                <button class="aviation-btn bg-gradient-to-r from-aviation-green to-aviation-cyan">
                  <i class="fas fa-map-marked-alt mr-2"></i>
                  View Live Map
                </button>
              </div>
            </div>
          </div>
          
          {/* Floating animation elements */}
          <div class="absolute top-20 left-10 text-aviation-blue/20 text-6xl animate-float">
            <i class="fas fa-cloud"></i>
          </div>
          <div class="absolute bottom-20 right-10 text-aviation-cyan/20 text-4xl animate-float" style="animation-delay: 1s;">
            <i class="fas fa-plane"></i>
          </div>
        </section>

        {/* Services Grid */}
        <section class="py-16 px-4 sm:px-6 lg:px-8">
          <div class="max-w-7xl mx-auto">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Aviation Weather Card */}
              <div id="aviation" class="glass-card rounded-xl p-8 hover-lift card-shadow animate-fade-in">
                <div class="flex items-center mb-6">
                  <div class="status-indicator status-good">
                    <i class="fas fa-cloud text-4xl text-aviation-blue mr-4"></i>
                  </div>
                  <h3 class="text-2xl font-bold text-aviation-gray-100">Aviation Weather</h3>
                </div>
                
                <p class="text-aviation-gray-300 mb-6">
                  Professional aviation weather for Nigerian and West African airports. 
                  Features flight planning, en-route weather, and safety assessments.
                </p>
                
                <div class="space-y-4">
                  <div class="flex items-center text-aviation-gray-200">
                    <i class="fas fa-route text-aviation-cyan mr-3 w-5"></i>
                    <span>Flight Planning & Route Analysis</span>
                  </div>
                  <div class="flex items-center text-aviation-gray-200">
                    <i class="fas fa-wind text-aviation-green mr-3 w-5"></i>
                    <span>En-route Weather Conditions</span>
                  </div>
                  <div class="flex items-center text-aviation-gray-200">
                    <i class="fas fa-exclamation-triangle text-aviation-amber mr-3 w-5"></i>
                    <span>Safety Alerts & Recommendations</span>
                  </div>
                </div>

                <div class="mt-8">
                  <button class="aviation-btn w-full">
                    <i class="fas fa-arrow-right mr-2"></i>
                    Access Aviation Weather
                  </button>
                </div>
              </div>

              {/* Helicopter Operations Card */}
              <div id="helicopter" class="glass-card rounded-xl p-8 hover-lift card-shadow animate-fade-in" style="animation-delay: 0.1s;">
                <div class="flex items-center mb-6">
                  <div class="status-indicator status-good">
                    <i class="fas fa-helicopter text-4xl text-aviation-green mr-4"></i>
                  </div>
                  <h3 class="text-2xl font-bold text-aviation-gray-100">Helicopter Operations</h3>
                </div>
                
                <p class="text-aviation-gray-300 mb-6">
                  Specialized helicopter weather services with coordinate-based reporting 
                  and low-level flight conditions for precise operations.
                </p>

                <div class="bg-aviation-gray-850 rounded-lg p-4 mb-6">
                  <div class="grid grid-cols-2 gap-4">
                    <div class="text-center">
                      <div class="text-sm text-aviation-gray-400">Latitude</div>
                      <input type="text" placeholder="6.5244" class="aviation-input w-full mt-1 text-sm" />
                    </div>
                    <div class="text-center">
                      <div class="text-sm text-aviation-gray-400">Longitude</div>
                      <input type="text" placeholder="3.3792" class="aviation-input w-full mt-1 text-sm" />
                    </div>
                  </div>
                </div>

                <div class="mt-8">
                  <button class="aviation-btn w-full bg-gradient-to-r from-aviation-green to-aviation-cyan">
                    <i class="fas fa-crosshairs mr-2"></i>
                    Get Coordinate Weather
                  </button>
                </div>
              </div>

              {/* Agricultural Weather Card */}
              <div id="agriculture" class="glass-card rounded-xl p-8 hover-lift card-shadow animate-fade-in" style="animation-delay: 0.2s;">
                <div class="flex items-center mb-6">
                  <div class="status-indicator status-warning">
                    <i class="fas fa-seedling text-4xl text-aviation-green mr-4"></i>
                  </div>
                  <h3 class="text-2xl font-bold text-aviation-gray-100">Agricultural Weather</h3>
                </div>
                
                <p class="text-aviation-gray-300 mb-6">
                  Comprehensive agricultural weather for Nigerian and West African farming 
                  operations with crop-specific recommendations.
                </p>
                
                <div class="space-y-4">
                  <div class="flex items-center text-aviation-gray-200">
                    <i class="fas fa-thermometer-half text-aviation-amber mr-3 w-5"></i>
                    <span>Soil Temperature Monitoring</span>
                  </div>
                  <div class="flex items-center text-aviation-gray-200">
                    <i class="fas fa-cloud-rain text-aviation-blue mr-3 w-5"></i>
                    <span>Crop-Specific Weather Alerts</span>
                  </div>
                  <div class="flex items-center text-aviation-gray-200">
                    <i class="fas fa-chart-bar text-aviation-cyan mr-3 w-5"></i>
                    <span>Growing Season Analytics</span>
                  </div>
                </div>

                <div class="mt-8">
                  <button class="aviation-btn w-full bg-gradient-to-r from-aviation-green to-aviation-amber">
                    <i class="fas fa-leaf mr-2"></i>
                    Access Agricultural Data
                  </button>
                </div>
              </div>

              {/* Flood Warning System Card */}
              <div id="flood" class="glass-card rounded-xl p-8 hover-lift card-shadow animate-fade-in" style="animation-delay: 0.3s;">
                <div class="flex items-center mb-6">
                  <div class="status-indicator status-danger">
                    <i class="fas fa-water text-4xl text-aviation-red mr-4"></i>
                  </div>
                  <h3 class="text-2xl font-bold text-aviation-gray-100">Flood Warning System</h3>
                </div>
                
                <p class="text-aviation-gray-300 mb-6">
                  Predictive flood monitoring and early warning system for Nigeria 
                  with AI-powered risk analysis and real-time alerts.
                </p>
                
                <div class="space-y-4">
                  <div class="flex items-center text-aviation-gray-200">
                    <i class="fas fa-exclamation-circle text-aviation-red mr-3 w-5"></i>
                    <span>Real-time Flood Indicators</span>
                  </div>
                  <div class="flex items-center text-aviation-gray-200">
                    <i class="fas fa-river text-aviation-cyan mr-3 w-5"></i>
                    <span>Nigerian River Monitoring</span>
                  </div>
                  <div class="flex items-center text-aviation-gray-200">
                    <i class="fas fa-brain text-aviation-amber mr-3 w-5"></i>
                    <span>AI-Powered Risk Analysis</span>
                  </div>
                </div>

                <div class="bg-aviation-gray-850 rounded-lg p-4 mb-6">
                  <div class="text-sm text-aviation-gray-400 mb-2">Current Flood Risk Level</div>
                  <div class="flex items-center justify-between">
                    <div class="flex-1 bg-aviation-gray-700 rounded-full h-2 mr-4">
                      <div class="bg-gradient-to-r from-aviation-green via-aviation-amber to-aviation-red h-2 rounded-full" style="width: 35%"></div>
                    </div>
                    <span class="text-aviation-amber font-semibold">MODERATE</span>
                  </div>
                </div>

                <div class="mt-8">
                  <button class="aviation-btn w-full bg-gradient-to-r from-aviation-red to-aviation-amber">
                    <i class="fas fa-shield-alt mr-2"></i>
                    View Flood Alerts
                  </button>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Live Data Section */}
        <section class="py-16 px-4 sm:px-6 lg:px-8 bg-aviation-gray-900/30">
          <div class="max-w-7xl mx-auto">
            <div class="text-center mb-12">
              <h3 class="text-3xl font-bold mb-4 text-aviation-gray-100">Live Weather Data</h3>
              <p class="text-aviation-gray-300">Real-time conditions across major Nigerian airports</p>
            </div>

            <div class="weather-table">
              <table class="w-full">
                <thead>
                  <tr>
                    <th class="text-left">Airport</th>
                    <th class="text-center">ICAO</th>
                    <th class="text-center">Conditions</th>
                    <th class="text-center">Temperature</th>
                    <th class="text-center">Wind</th>
                    <th class="text-center">Visibility</th>
                    <th class="text-center">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td class="font-semibold">
                      <i class="fas fa-plane mr-2 text-aviation-blue"></i>
                      Lagos (Murtala Mohammed)
                    </td>
                    <td class="text-center font-mono">DNMM</td>
                    <td class="text-center">
                      <i class="fas fa-cloud text-aviation-gray-400 mr-1"></i>
                      Partly Cloudy
                    </td>
                    <td class="text-center">28°C</td>
                    <td class="text-center">SW 12kt</td>
                    <td class="text-center">10km</td>
                    <td class="text-center">
                      <span class="inline-flex items-center px-2 py-1 rounded-full text-xs bg-aviation-green/20 text-aviation-green">
                        <i class="fas fa-circle mr-1 text-xs"></i>
                        GOOD
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td class="font-semibold">
                      <i class="fas fa-plane mr-2 text-aviation-blue"></i>
                      Abuja (Nnamdi Azikiwe)
                    </td>
                    <td class="text-center font-mono">DNAA</td>
                    <td class="text-center">
                      <i class="fas fa-cloud-rain text-aviation-blue mr-1"></i>
                      Light Rain
                    </td>
                    <td class="text-center">24°C</td>
                    <td class="text-center">N 8kt</td>
                    <td class="text-center">5km</td>
                    <td class="text-center">
                      <span class="inline-flex items-center px-2 py-1 rounded-full text-xs bg-aviation-amber/20 text-aviation-amber">
                        <i class="fas fa-circle mr-1 text-xs"></i>
                        CAUTION
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td class="font-semibold">
                      <i class="fas fa-plane mr-2 text-aviation-blue"></i>
                      Port Harcourt
                    </td>
                    <td class="text-center font-mono">DNPO</td>
                    <td class="text-center">
                      <i class="fas fa-sun text-aviation-amber mr-1"></i>
                      Clear
                    </td>
                    <td class="text-center">31°C</td>
                    <td class="text-center">SE 6kt</td>
                    <td class="text-center">15km</td>
                    <td class="text-center">
                      <span class="inline-flex items-center px-2 py-1 rounded-full text-xs bg-aviation-green/20 text-aviation-green">
                        <i class="fas fa-circle mr-1 text-xs"></i>
                        GOOD
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="text-center mt-8">
              <button class="aviation-btn">
                <i class="fas fa-refresh mr-2"></i>
                Refresh Data
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer class="bg-aviation-dark border-t border-aviation-gray-800 py-12">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div class="col-span-1 md:col-span-2">
              <div class="flex items-center mb-4">
                <i class="fas fa-plane text-aviation-blue text-2xl mr-3"></i>
                <h4 class="text-xl font-bold text-aviation-gray-100">AviationWX</h4>
              </div>
              <p class="text-aviation-gray-300 mb-4">
                Professional weather services for Nigerian and West African operations. 
                Trusted by pilots, farmers, and emergency responders.
              </p>
              <div class="flex space-x-4">
                <a href="#" class="text-aviation-gray-400 hover:text-aviation-blue transition-colors">
                  <i class="fab fa-twitter text-xl"></i>
                </a>
                <a href="#" class="text-aviation-gray-400 hover:text-aviation-blue transition-colors">
                  <i class="fab fa-linkedin text-xl"></i>
                </a>
                <a href="#" class="text-aviation-gray-400 hover:text-aviation-blue transition-colors">
                  <i class="fab fa-github text-xl"></i>
                </a>
              </div>
            </div>
            
            <div>
              <h5 class="text-sm font-semibold text-aviation-gray-100 uppercase tracking-wider mb-4">Services</h5>
              <ul class="space-y-2">
                <li><a href="#aviation" class="text-aviation-gray-300 hover:text-aviation-blue transition-colors">Aviation Weather</a></li>
                <li><a href="#helicopter" class="text-aviation-gray-300 hover:text-aviation-blue transition-colors">Helicopter Ops</a></li>
                <li><a href="#agriculture" class="text-aviation-gray-300 hover:text-aviation-blue transition-colors">Agricultural Weather</a></li>
                <li><a href="#flood" class="text-aviation-gray-300 hover:text-aviation-blue transition-colors">Flood Warning</a></li>
              </ul>
            </div>
            
            <div>
              <h5 class="text-sm font-semibold text-aviation-gray-100 uppercase tracking-wider mb-4">Contact</h5>
              <ul class="space-y-2">
                <li class="text-aviation-gray-300">
                  <i class="fas fa-envelope mr-2"></i>
                  info@aviationwx.com
                </li>
                <li class="text-aviation-gray-300">
                  <i class="fas fa-phone mr-2"></i>
                  +234 (0) 1 234 5678
                </li>
                <li class="text-aviation-gray-300">
                  <i class="fas fa-map-marker-alt mr-2"></i>
                  Lagos, Nigeria
                </li>
              </ul>
            </div>
          </div>
          
          <div class="mt-8 pt-8 border-t border-aviation-gray-800 text-center">
            <p class="text-aviation-gray-400">
              © 2024 AviationWX. All rights reserved. Built with modern edge technology.
            </p>
          </div>
        </div>
      </footer>

      {/* JavaScript for interactivity */}
      <script src="/static/app.js"></script>
    </div>, 
    { title: 'Home' }
  )
})

// API Routes
app.get('/api/weather/airports', (c) => {
  return c.json({
    airports: [
      {
        name: "Lagos (Murtala Mohammed)",
        icao: "DNMM",
        conditions: "Partly Cloudy",
        temperature: "28°C",
        wind: "SW 12kt",
        visibility: "10km",
        status: "GOOD"
      },
      {
        name: "Abuja (Nnamdi Azikiwe)",
        icao: "DNAA",
        conditions: "Light Rain",
        temperature: "24°C", 
        wind: "N 8kt",
        visibility: "5km",
        status: "CAUTION"
      },
      {
        name: "Port Harcourt",
        icao: "DNPO",
        conditions: "Clear",
        temperature: "31°C",
        wind: "SE 6kt", 
        visibility: "15km",
        status: "GOOD"
      }
    ]
  })
})

app.get('/api/weather/coordinates', (c) => {
  const lat = c.req.query('lat')
  const lon = c.req.query('lon')
  
  return c.json({
    coordinates: { lat, lon },
    weather: {
      temperature: "27°C",
      conditions: "Scattered Clouds",
      wind: "SW 10kt",
      visibility: "12km",
      pressure: "1013 hPa",
      humidity: "78%",
      dewPoint: "23°C"
    },
    helicopter_conditions: {
      lowLevel: "Suitable for operations",
      turbulence: "Light",
      ceilings: "3500ft AGL",
      recommendation: "PROCEED WITH CAUTION"
    }
  })
})

app.get('/api/flood/status', (c) => {
  return c.json({
    overall_risk: "MODERATE",
    risk_level: 35,
    rivers: [
      {
        name: "River Niger",
        location: "Lokoja",
        level: "7.2m",
        status: "NORMAL",
        trend: "rising"
      },
      {
        name: "River Benue",
        location: "Makurdi", 
        level: "5.8m",
        status: "WATCH",
        trend: "stable"
      }
    ],
    alerts: [
      {
        type: "watch",
        message: "River Benue levels approaching flood stage",
        area: "Middle Belt",
        issued: "2024-01-20T10:30:00Z"
      }
    ]
  })
})

export default app
