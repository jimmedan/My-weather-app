import { jsxRenderer } from 'hono/jsx-renderer'

export const renderer = jsxRenderer(({ children, title }) => {
  return (
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="description" content="Professional aviation weather services for Nigerian and West African operations. Flight planning, helicopter ops, agricultural weather, and flood warning systems." />
        <title>{title ? `${title} - AviationWX` : 'AviationWX - Professional Weather Services'}</title>
        
        {/* Tailwind CSS */}
        <script src="https://cdn.tailwindcss.com"></script>
        
        {/* Font Awesome Icons */}
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet" />
        
        {/* Custom Dark Theme CSS */}
        <link href="/static/style.css" rel="stylesheet" />
        
        {/* Chart.js for weather data visualization */}
        <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
        
        {/* Axios for API calls */}
        <script src="https://cdn.jsdelivr.net/npm/axios@1.6.0/dist/axios.min.js"></script>
        
        {/* Day.js for date handling */}
        <script src="https://cdn.jsdelivr.net/npm/dayjs@1.11.10/dayjs.min.js"></script>
        
        {/* Tailwind Dark Theme Configuration */}
        <script>
          {`
          tailwind.config = {
            darkMode: 'class',
            theme: {
              extend: {
                colors: {
                  'aviation-dark': '#0a0b14',
                  'aviation-darker': '#060712',
                  'aviation-blue': '#1e40af',
                  'aviation-cyan': '#0891b2',
                  'aviation-green': '#059669',
                  'aviation-amber': '#d97706',
                  'aviation-red': '#dc2626',
                  'aviation-gray': {
                    50: '#f8fafc',
                    100: '#f1f5f9',
                    200: '#e2e8f0',
                    300: '#cbd5e1',
                    400: '#94a3b8',
                    500: '#64748b',
                    600: '#475569',
                    700: '#334155',
                    800: '#1e293b',
                    850: '#172033',
                    900: '#0f172a',
                    950: '#020617'
                  }
                },
                fontFamily: {
                  'aviation': ['Inter', 'system-ui', 'sans-serif']
                },
                animation: {
                  'fade-in': 'fadeIn 0.5s ease-in-out',
                  'slide-up': 'slideUp 0.6s ease-out',
                  'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
                  'float': 'float 3s ease-in-out infinite'
                }
              }
            }
          }
          `}
        </script>
        
        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body class="bg-aviation-darker text-aviation-gray-100 font-aviation antialiased dark">{children}</body>
    </html>
  )
})
