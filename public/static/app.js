// AviationWX Interactive Features

document.addEventListener('DOMContentLoaded', function() {
    // Initialize the application
    initializeNavigation();
    initializeInteractiveElements();
    initializeWeatherData();
    initializeFloodMonitoring();
});

// Navigation functionality
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Smooth scroll to section
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Interactive elements
function initializeInteractiveElements() {
    // Helicopter coordinate weather lookup
    const helicopterCard = document.querySelector('#helicopter');
    if (helicopterCard) {
        const coordButton = helicopterCard.querySelector('.aviation-btn');
        const latInput = helicopterCard.querySelector('input[placeholder="6.5244"]');
        const lonInput = helicopterCard.querySelector('input[placeholder="3.3792"]');
        
        coordButton.addEventListener('click', function() {
            const lat = latInput.value || '6.5244';
            const lon = lonInput.value || '3.3792';
            
            showLoadingState(coordButton);
            
            // Simulate API call
            setTimeout(() => {
                getCoordinateWeather(lat, lon);
                hideLoadingState(coordButton, '<i class="fas fa-crosshairs mr-2"></i>Get Coordinate Weather');
            }, 1500);
        });
    }
    
    // Refresh weather data button
    const refreshButton = document.querySelector('button:has(.fa-refresh)');
    if (refreshButton) {
        refreshButton.addEventListener('click', function() {
            showLoadingState(this);
            refreshWeatherData();
        });
    }
    
    // Service buttons
    const serviceButtons = document.querySelectorAll('.glass-card .aviation-btn');
    serviceButtons.forEach(button => {
        button.addEventListener('click', function() {
            const cardId = this.closest('.glass-card').getAttribute('id');
            handleServiceAccess(cardId);
        });
    });
}

// Weather data management
function initializeWeatherData() {
    // Auto-refresh weather data every 5 minutes
    setInterval(refreshWeatherData, 300000);
    
    // Add real-time timestamps
    updateTimestamps();
    setInterval(updateTimestamps, 60000);
}

function refreshWeatherData() {
    // Simulate fetching fresh weather data
    fetch('/api/weather/airports')
        .then(response => response.json())
        .then(data => {
            updateWeatherTable(data.airports);
            showAlert('Weather data updated successfully', 'success');
        })
        .catch(error => {
            console.error('Error fetching weather data:', error);
            showAlert('Failed to update weather data', 'danger');
        })
        .finally(() => {
            const refreshButton = document.querySelector('button:has(.fa-refresh)');
            if (refreshButton) {
                hideLoadingState(refreshButton, '<i class="fas fa-refresh mr-2"></i>Refresh Data');
            }
        });
}

function updateWeatherTable(airports) {
    const tbody = document.querySelector('.weather-table tbody');
    if (!tbody || !airports) return;
    
    tbody.innerHTML = airports.map(airport => `
        <tr>
            <td class="font-semibold">
                <i class="fas fa-plane mr-2 text-aviation-blue"></i>
                ${airport.name}
            </td>
            <td class="text-center font-mono">${airport.icao}</td>
            <td class="text-center">
                ${getWeatherIcon(airport.conditions)}
                ${airport.conditions}
            </td>
            <td class="text-center">${airport.temperature}</td>
            <td class="text-center">${airport.wind}</td>
            <td class="text-center">${airport.visibility}</td>
            <td class="text-center">
                ${getStatusBadge(airport.status)}
            </td>
        </tr>
    `).join('');
}

function getWeatherIcon(conditions) {
    const iconMap = {
        'Clear': '<i class="fas fa-sun text-aviation-amber mr-1"></i>',
        'Partly Cloudy': '<i class="fas fa-cloud text-aviation-gray-400 mr-1"></i>',
        'Light Rain': '<i class="fas fa-cloud-rain text-aviation-blue mr-1"></i>',
        'Heavy Rain': '<i class="fas fa-cloud-showers-heavy text-aviation-blue mr-1"></i>',
        'Thunderstorm': '<i class="fas fa-bolt text-aviation-amber mr-1"></i>',
        'Fog': '<i class="fas fa-smog text-aviation-gray-400 mr-1"></i>'
    };
    return iconMap[conditions] || '<i class="fas fa-cloud mr-1"></i>';
}

function getStatusBadge(status) {
    const statusMap = {
        'GOOD': '<span class="inline-flex items-center px-2 py-1 rounded-full text-xs bg-aviation-green/20 text-aviation-green"><i class="fas fa-circle mr-1 text-xs"></i>GOOD</span>',
        'CAUTION': '<span class="inline-flex items-center px-2 py-1 rounded-full text-xs bg-aviation-amber/20 text-aviation-amber"><i class="fas fa-circle mr-1 text-xs"></i>CAUTION</span>',
        'DANGER': '<span class="inline-flex items-center px-2 py-1 rounded-full text-xs bg-aviation-red/20 text-aviation-red"><i class="fas fa-circle mr-1 text-xs"></i>DANGER</span>'
    };
    return statusMap[status] || status;
}

// Coordinate weather lookup
function getCoordinateWeather(lat, lon) {
    fetch(`/api/weather/coordinates?lat=${lat}&lon=${lon}`)
        .then(response => response.json())
        .then(data => {
            showCoordinateWeatherModal(data, lat, lon);
        })
        .catch(error => {
            console.error('Error fetching coordinate weather:', error);
            showAlert('Failed to get coordinate weather data', 'danger');
        });
}

function showCoordinateWeatherModal(data, lat, lon) {
    const modalHTML = `
        <div id="weather-modal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
            <div class="glass-card rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div class="p-6">
                    <div class="flex justify-between items-center mb-6">
                        <h3 class="text-2xl font-bold text-aviation-gray-100">
                            <i class="fas fa-crosshairs text-aviation-cyan mr-2"></i>
                            Coordinate Weather Report
                        </h3>
                        <button onclick="closeModal()" class="text-aviation-gray-400 hover:text-aviation-red transition-colors">
                            <i class="fas fa-times text-xl"></i>
                        </button>
                    </div>
                    
                    <div class="mb-6">
                        <div class="text-aviation-gray-300 mb-2">Location</div>
                        <div class="text-aviation-gray-100 font-semibold">
                            ${lat}°N, ${lon}°E
                        </div>
                    </div>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div class="space-y-4">
                            <h4 class="text-lg font-semibold text-aviation-gray-100 border-b border-aviation-gray-700 pb-2">
                                General Weather
                            </h4>
                            <div class="space-y-3">
                                <div class="flex justify-between">
                                    <span class="text-aviation-gray-300">Temperature</span>
                                    <span class="text-aviation-gray-100 font-semibold">${data.weather.temperature}</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-aviation-gray-300">Conditions</span>
                                    <span class="text-aviation-gray-100 font-semibold">${data.weather.conditions}</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-aviation-gray-300">Wind</span>
                                    <span class="text-aviation-gray-100 font-semibold">${data.weather.wind}</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-aviation-gray-300">Visibility</span>
                                    <span class="text-aviation-gray-100 font-semibold">${data.weather.visibility}</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-aviation-gray-300">Pressure</span>
                                    <span class="text-aviation-gray-100 font-semibold">${data.weather.pressure}</span>
                                </div>
                            </div>
                        </div>
                        
                        <div class="space-y-4">
                            <h4 class="text-lg font-semibold text-aviation-gray-100 border-b border-aviation-gray-700 pb-2">
                                Helicopter Conditions
                            </h4>
                            <div class="space-y-3">
                                <div class="flex justify-between">
                                    <span class="text-aviation-gray-300">Low Level</span>
                                    <span class="text-aviation-green font-semibold">${data.helicopter_conditions.lowLevel}</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-aviation-gray-300">Turbulence</span>
                                    <span class="text-aviation-amber font-semibold">${data.helicopter_conditions.turbulence}</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-aviation-gray-300">Ceilings</span>
                                    <span class="text-aviation-gray-100 font-semibold">${data.helicopter_conditions.ceilings}</span>
                                </div>
                                <div class="mt-4 p-3 bg-aviation-amber/10 border border-aviation-amber/30 rounded-lg">
                                    <div class="text-aviation-amber font-semibold text-center">
                                        ${data.helicopter_conditions.recommendation}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="mt-6 flex gap-3">
                        <button onclick="closeModal()" class="aviation-btn flex-1">
                            <i class="fas fa-check mr-2"></i>
                            Close
                        </button>
                        <button onclick="saveCoordinates('${lat}', '${lon}')" class="aviation-btn bg-gradient-to-r from-aviation-green to-aviation-cyan flex-1">
                            <i class="fas fa-bookmark mr-2"></i>
                            Save Location
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

// Flood monitoring
function initializeFloodMonitoring() {
    updateFloodStatus();
    setInterval(updateFloodStatus, 600000); // Update every 10 minutes
}

function updateFloodStatus() {
    fetch('/api/flood/status')
        .then(response => response.json())
        .then(data => {
            updateFloodRiskLevel(data.risk_level, data.overall_risk);
        })
        .catch(error => {
            console.error('Error fetching flood status:', error);
        });
}

function updateFloodRiskLevel(riskLevel, riskStatus) {
    const floodCard = document.querySelector('#flood');
    if (!floodCard) return;
    
    const progressBar = floodCard.querySelector('.bg-gradient-to-r');
    const statusText = floodCard.querySelector('.text-aviation-amber');
    
    if (progressBar) {
        progressBar.style.width = `${riskLevel}%`;
    }
    
    if (statusText) {
        statusText.textContent = riskStatus;
        statusText.className = `font-semibold ${getRiskStatusColor(riskStatus)}`;
    }
}

function getRiskStatusColor(status) {
    const colorMap = {
        'LOW': 'text-aviation-green',
        'MODERATE': 'text-aviation-amber',
        'HIGH': 'text-aviation-red',
        'CRITICAL': 'text-aviation-red'
    };
    return colorMap[status] || 'text-aviation-amber';
}

// Service access handling
function handleServiceAccess(serviceId) {
    const serviceMap = {
        'aviation': 'Aviation Weather Dashboard',
        'helicopter': 'Helicopter Operations Center',
        'agriculture': 'Agricultural Weather Portal', 
        'flood': 'Flood Warning System'
    };
    
    showAlert(`Accessing ${serviceMap[serviceId] || 'Service'}...`, 'info');
    
    // Simulate service loading
    setTimeout(() => {
        showAlert(`${serviceMap[serviceId] || 'Service'} loaded successfully`, 'success');
    }, 2000);
}

// Utility functions
function showLoadingState(button) {
    const originalContent = button.innerHTML;
    button.setAttribute('data-original-content', originalContent);
    button.innerHTML = '<div class="loading-spinner inline-block mr-2"></div>Loading...';
    button.disabled = true;
}

function hideLoadingState(button, content) {
    const originalContent = button.getAttribute('data-original-content') || content;
    button.innerHTML = originalContent;
    button.disabled = false;
}

function showAlert(message, type) {
    const alertHTML = `
        <div class="alert alert-${type} fixed top-4 right-4 z-50 max-w-sm animate-slide-up">
            <div class="flex items-center">
                <i class="fas ${getAlertIcon(type)} mr-2"></i>
                <span>${message}</span>
                <button onclick="this.parentElement.parentElement.remove()" class="ml-auto">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', alertHTML);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        const alert = document.querySelector('.alert:last-child');
        if (alert) alert.remove();
    }, 5000);
}

function getAlertIcon(type) {
    const iconMap = {
        'info': 'fa-info-circle',
        'success': 'fa-check-circle',
        'warning': 'fa-exclamation-triangle',
        'danger': 'fa-exclamation-circle'
    };
    return iconMap[type] || 'fa-info-circle';
}

function updateTimestamps() {
    const now = dayjs();
    const timestamps = document.querySelectorAll('[data-timestamp]');
    
    timestamps.forEach(element => {
        const timestamp = element.getAttribute('data-timestamp');
        const time = dayjs(timestamp);
        element.textContent = time.fromNow();
    });
}

function closeModal() {
    const modal = document.getElementById('weather-modal');
    if (modal) {
        modal.remove();
    }
}

function saveCoordinates(lat, lon) {
    // Save coordinates to localStorage for future use
    const savedCoordinates = JSON.parse(localStorage.getItem('savedCoordinates') || '[]');
    const newCoordinate = {
        id: Date.now(),
        lat: parseFloat(lat),
        lon: parseFloat(lon),
        name: `Location ${lat}, ${lon}`,
        savedAt: new Date().toISOString()
    };
    
    savedCoordinates.push(newCoordinate);
    localStorage.setItem('savedCoordinates', JSON.stringify(savedCoordinates));
    
    showAlert('Coordinates saved successfully', 'success');
    closeModal();
}

// Mobile navigation toggle
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu) {
        mobileMenu.classList.toggle('hidden');
    }
}