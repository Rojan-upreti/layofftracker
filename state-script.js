// State-specific data and functionality
const stateData = {
    'AL': { name: 'Alabama', flag: '🏛️', layoffs: 1250, unemployment: 3.1, population: 5024279, trend: 2.3 },
    'AK': { name: 'Alaska', flag: '🏔️', layoffs: 320, unemployment: 4.2, population: 733391, trend: -1.2 },
    'AZ': { name: 'Arizona', flag: '🌵', layoffs: 2100, unemployment: 3.8, population: 7151502, trend: 1.8 },
    'AR': { name: 'Arkansas', flag: '💎', layoffs: 890, unemployment: 3.4, population: 3011524, trend: 0.5 },
    'CA': { name: 'California', flag: '🌴', layoffs: 18500, unemployment: 4.1, population: 39538223, trend: 3.2 },
    'CO': { name: 'Colorado', flag: '🏔️', layoffs: 1650, unemployment: 3.2, population: 5773714, trend: 1.5 },
    'CT': { name: 'Connecticut', flag: '🏛️', layoffs: 980, unemployment: 3.6, population: 3605944, trend: 0.8 },
    'DE': { name: 'Delaware', flag: '🦆', layoffs: 420, unemployment: 3.3, population: 989948, trend: -0.3 },
    'FL': { name: 'Florida', flag: '🌴', layoffs: 3200, unemployment: 3.0, population: 21538187, trend: 2.1 },
    'GA': { name: 'Georgia', flag: '🍑', layoffs: 2100, unemployment: 3.2, population: 10711908, trend: 1.7 },
    'HI': { name: 'Hawaii', flag: '🌺', layoffs: 380, unemployment: 3.8, population: 1455271, trend: -0.8 },
    'ID': { name: 'Idaho', flag: '🥔', layoffs: 450, unemployment: 2.8, population: 1839106, trend: 0.2 },
    'IL': { name: 'Illinois', flag: '🌽', layoffs: 2800, unemployment: 4.2, population: 12812508, trend: 2.8 },
    'IN': { name: 'Indiana', flag: '🏭', layoffs: 1200, unemployment: 3.1, population: 6785528, trend: 1.2 },
    'IA': { name: 'Iowa', flag: '🌽', layoffs: 650, unemployment: 2.9, population: 3190369, trend: -0.5 },
    'KS': { name: 'Kansas', flag: '🌻', layoffs: 720, unemployment: 3.0, population: 2937880, trend: 0.7 },
    'KY': { name: 'Kentucky', flag: '🐎', layoffs: 980, unemployment: 3.5, population: 4505836, trend: 1.1 },
    'LA': { name: 'Louisiana', flag: '🦐', layoffs: 1100, unemployment: 3.7, population: 4657757, trend: 1.4 },
    'ME': { name: 'Maine', flag: '🦞', layoffs: 380, unemployment: 3.2, population: 1344212, trend: -0.2 },
    'MD': { name: 'Maryland', flag: '🦀', layoffs: 1200, unemployment: 3.4, population: 6177224, trend: 0.9 },
    'MA': { name: 'Massachusetts', flag: '🦞', layoffs: 1500, unemployment: 3.6, population: 6892503, trend: 1.3 },
    'MI': { name: 'Michigan', flag: '🚗', layoffs: 1800, unemployment: 4.0, population: 10037261, trend: 2.2 },
    'MN': { name: 'Minnesota', flag: '❄️', layoffs: 950, unemployment: 2.8, population: 5706494, trend: -0.1 },
    'MS': { name: 'Mississippi', flag: '🌊', layoffs: 680, unemployment: 3.9, population: 2961279, trend: 0.8 },
    'MO': { name: 'Missouri', flag: '🌽', layoffs: 1100, unemployment: 3.2, population: 6154913, trend: 1.0 },
    'MT': { name: 'Montana', flag: '🏔️', layoffs: 280, unemployment: 3.1, population: 1084225, trend: -0.4 },
    'NE': { name: 'Nebraska', flag: '🌽', layoffs: 420, unemployment: 2.7, population: 1961504, trend: -0.6 },
    'NV': { name: 'Nevada', flag: '🎰', layoffs: 850, unemployment: 4.3, population: 3104614, trend: 1.6 },
    'NH': { name: 'New Hampshire', flag: '🍁', layoffs: 320, unemployment: 2.6, population: 1377529, trend: -0.7 },
    'NJ': { name: 'New Jersey', flag: '🏖️', layoffs: 9540, unemployment: 3.8, population: 9288994, trend: 1.9 },
    'NM': { name: 'New Mexico', flag: '🌶️', layoffs: 520, unemployment: 4.1, population: 2117522, trend: 0.6 },
        'NY': { name: 'New York', flag: '🗽', layoffs: 11678, unemployment: 4.0, population: 20201249, trend: 2.5 },
        'CA': { name: 'California', flag: '🌴', layoffs: 108383, unemployment: 4.1, population: 39538223, trend: 3.2 },
        'WA': { name: 'Washington', flag: '🌲', layoffs: 14514, unemployment: 4.2, population: 7705281, trend: 2.8 },
    'NC': { name: 'North Carolina', flag: '🌲', layoffs: 1900, unemployment: 3.3, population: 10439388, trend: 1.6 },
    'ND': { name: 'North Dakota', flag: '🌾', layoffs: 180, unemployment: 2.4, population: 1961504, trend: -0.8 },
    'OH': { name: 'Ohio', flag: '🌰', layoffs: 2100, unemployment: 3.6, population: 11799448, trend: 1.8 },
    'OK': { name: 'Oklahoma', flag: '🌪️', layoffs: 750, unemployment: 3.4, population: 3959353, trend: 0.9 },
    'OR': { name: 'Oregon', flag: '🌲', layoffs: 980, unemployment: 3.7, population: 4237256, trend: 1.2 },
    'PA': { name: 'Pennsylvania', flag: '🔔', layoffs: 2200, unemployment: 3.8, population: 13002700, trend: 2.0 },
    'RI': { name: 'Rhode Island', flag: '🦞', layoffs: 320, unemployment: 3.5, population: 1097379, trend: 0.4 },
    'SC': { name: 'South Carolina', flag: '🌴', layoffs: 980, unemployment: 3.2, population: 5118425, trend: 1.1 },
    'SD': { name: 'South Dakota', flag: '🐂', layoffs: 220, unemployment: 2.8, population: 886667, trend: -0.3 },
    'TN': { name: 'Tennessee', flag: '🎸', layoffs: 1200, unemployment: 3.1, population: 6910840, trend: 1.0 },
    'TX': { name: 'Texas', flag: '🤠', layoffs: 4200, unemployment: 3.5, population: 29145505, trend: 2.3 },
    'UT': { name: 'Utah', flag: '🏔️', layoffs: 650, unemployment: 2.9, population: 3271616, trend: 0.3 },
    'VT': { name: 'Vermont', flag: '🍁', layoffs: 180, unemployment: 2.8, population: 643077, trend: -0.5 },
    'VA': { name: 'Virginia', flag: '🏛️', layoffs: 1400, unemployment: 3.0, population: 8631393, trend: 1.2 },
    'WA': { name: 'Washington', flag: '🌲', layoffs: 1800, unemployment: 3.9, population: 7705281, trend: 1.7 },
    'WV': { name: 'West Virginia', flag: '⛰️', layoffs: 420, unemployment: 4.2, population: 1793716, trend: 0.8 },
    'WI': { name: 'Wisconsin', flag: '🧀', layoffs: 850, unemployment: 3.0, population: 5893718, trend: 0.6 },
    'WY': { name: 'Wyoming', flag: '🐎', layoffs: 150, unemployment: 3.3, population: 576851, trend: -0.2 }
};

// Industry data for each state
const industryData = {
    'CA': [
        { name: 'Technology', layoffs: 8500, percentage: 46, trend: 'up' },
        { name: 'Entertainment', layoffs: 3200, percentage: 17, trend: 'up' },
        { name: 'Healthcare', layoffs: 2100, percentage: 11, trend: 'down' },
        { name: 'Finance', layoffs: 1800, percentage: 10, trend: 'neutral' },
        { name: 'Manufacturing', layoffs: 1200, percentage: 6, trend: 'up' },
        { name: 'Retail', layoffs: 1000, percentage: 5, trend: 'up' },
        { name: 'Other', layoffs: 700, percentage: 4, trend: 'neutral' }
    ],
    'TX': [
        { name: 'Energy', layoffs: 1200, percentage: 29, trend: 'up' },
        { name: 'Technology', layoffs: 1000, percentage: 24, trend: 'up' },
        { name: 'Healthcare', layoffs: 800, percentage: 19, trend: 'down' },
        { name: 'Manufacturing', layoffs: 600, percentage: 14, trend: 'up' },
        { name: 'Finance', layoffs: 400, percentage: 10, trend: 'neutral' },
        { name: 'Other', layoffs: 200, percentage: 5, trend: 'neutral' }
    ],
    'NY': [
        { name: 'Finance', layoffs: 1500, percentage: 36, trend: 'up' },
        { name: 'Technology', layoffs: 1200, percentage: 29, trend: 'up' },
        { name: 'Media', layoffs: 800, percentage: 19, trend: 'up' },
        { name: 'Healthcare', layoffs: 500, percentage: 12, trend: 'down' },
        { name: 'Other', layoffs: 200, percentage: 5, trend: 'neutral' }
    ]
};

// Recent layoffs data
const recentLayoffsData = {
    'CA': [
        { company: 'TechCorp Inc.', layoffs: 2500, date: '2024-12-15', description: 'Major restructuring affecting engineering and product teams' },
        { company: 'MediaStream LLC', layoffs: 800, date: '2024-12-12', description: 'Content division consolidation' },
        { company: 'HealthTech Solutions', layoffs: 400, date: '2024-12-10', description: 'Operational efficiency improvements' },
        { company: 'RetailMax Corp', layoffs: 600, date: '2024-12-08', description: 'Store closure and digital transformation' }
    ],
    'TX': [
        { company: 'EnergyPlus Corp', layoffs: 800, date: '2024-12-14', description: 'Market volatility and cost reduction' },
        { company: 'TechStart Texas', layoffs: 300, date: '2024-12-11', description: 'Funding challenges and pivot strategy' },
        { company: 'HealthCare Texas', layoffs: 200, date: '2024-12-09', description: 'Administrative streamlining' }
    ],
    'NY': [
        { company: 'FinanceFirst Bank', layoffs: 1200, date: '2024-12-13', description: 'Digital transformation and branch consolidation' },
        { company: 'MediaGroup Inc', layoffs: 600, date: '2024-12-10', description: 'Content strategy realignment' },
        { company: 'TechHub NYC', layoffs: 400, date: '2024-12-07', description: 'Product line discontinuation' }
    ]
};

// Companies data
const companiesData = {
    'CA': [
        { name: 'TechCorp Inc.', layoffs: 2500, industry: 'Technology', date: 'Dec 15, 2024' },
        { name: 'MediaStream LLC', layoffs: 800, industry: 'Entertainment', date: 'Dec 12, 2024' },
        { name: 'HealthTech Solutions', layoffs: 400, industry: 'Healthcare', date: 'Dec 10, 2024' },
        { name: 'RetailMax Corp', layoffs: 600, industry: 'Retail', date: 'Dec 8, 2024' },
        { name: 'FinancePro Inc', layoffs: 300, industry: 'Finance', date: 'Dec 5, 2024' },
        { name: 'ManufacturingCo', layoffs: 200, industry: 'Manufacturing', date: 'Dec 3, 2024' }
    ],
    'TX': [
        { name: 'EnergyPlus Corp', layoffs: 800, industry: 'Energy', date: 'Dec 14, 2024' },
        { name: 'TechStart Texas', layoffs: 300, industry: 'Technology', date: 'Dec 11, 2024' },
        { name: 'HealthCare Texas', layoffs: 200, industry: 'Healthcare', date: 'Dec 9, 2024' },
        { name: 'ManufacturingTX', layoffs: 150, industry: 'Manufacturing', date: 'Dec 6, 2024' }
    ],
    'NY': [
        { name: 'FinanceFirst Bank', layoffs: 1200, industry: 'Finance', date: 'Dec 13, 2024' },
        { name: 'MediaGroup Inc', layoffs: 600, industry: 'Media', date: 'Dec 10, 2024' },
        { name: 'TechHub NYC', layoffs: 400, industry: 'Technology', date: 'Dec 7, 2024' },
        { name: 'HealthNY Corp', layoffs: 250, industry: 'Healthcare', date: 'Dec 4, 2024' }
    ]
};

// Get state code from URL
function getStateFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('state') || 'CA';
}

// Initialize state page
async function initializeStatePage() {
    const stateCode = getStateFromURL();
    const state = stateData[stateCode];
    
    if (!state) {
        // Redirect to home if state not found
        window.location.href = 'index.html';
        return;
    }
    
    // Load real data if available
    const realData = await window.stateDataLoader.loadStateData(stateCode);
    
    // Update page title
    document.getElementById('pageTitle').textContent = `${state.name} Layoff Data - LayoffTracker`;
    
    // Update state information
    document.getElementById('stateFlag').textContent = state.flag;
    document.getElementById('stateName').textContent = state.name;
    document.getElementById('stateCode').textContent = stateCode;
    document.getElementById('statePopulation').textContent = `Population: ${state.population.toLocaleString()}`;
    
    // Update statistics with real data if available
    const totalLayoffs = window.stateDataLoader.getTotalLayoffs(stateCode, realData);
    document.getElementById('totalLayoffs').textContent = totalLayoffs.toLocaleString();
    document.getElementById('unemploymentRate').textContent = `${state.unemployment}%`;
    document.getElementById('layoffTrend').textContent = `${state.trend > 0 ? '+' : ''}${state.trend}%`;
    
    // Generate data with real data if available
    generateIndustryData(stateCode, realData);
    generateUpcomingLayoffs(stateCode, realData);
    generateRecentLayoffs(stateCode, realData);
    generateCompaniesData(stateCode, realData);
    generateCharts(stateCode, realData);
    updateEconomicIndicators(stateCode);
    generateComparisonChart(stateCode);
}

// Generate industry data
function generateIndustryData(stateCode, realData = null) {
    const industries = window.stateDataLoader.getIndustryData(stateCode, realData);
    const industryGrid = document.getElementById('industryGrid');
    
    industryGrid.innerHTML = '';
    
    industries.forEach(industry => {
        const industryCard = document.createElement('div');
        industryCard.className = 'industry-card state-page-element';
        
        const trendIcon = industry.trend === 'up' ? 'fas fa-arrow-up' : 
                         industry.trend === 'down' ? 'fas fa-arrow-down' : 'fas fa-minus';
        const trendClass = industry.trend === 'up' ? 'trend-up' : 
                          industry.trend === 'down' ? 'trend-down' : 'trend-neutral';
        
        industryCard.innerHTML = `
            <div class="industry-header">
                <div class="industry-name">${industry.name}</div>
                <div class="industry-layoffs">${industry.layoffs.toLocaleString()}</div>
            </div>
            <div class="industry-percentage">${industry.percentage}% of total layoffs</div>
            <div class="industry-trend ${trendClass}">
                <i class="${trendIcon}"></i>
                <span>${industry.trend === 'up' ? 'Increasing' : industry.trend === 'down' ? 'Decreasing' : 'Stable'}</span>
            </div>
        `;
        
        industryGrid.appendChild(industryCard);
    });
}

// Generate default industry data for states without specific data
function generateDefaultIndustryData(stateCode) {
    const state = stateData[stateCode];
    const totalLayoffs = state.layoffs;
    
    return [
        { name: 'Manufacturing', layoffs: Math.floor(totalLayoffs * 0.25), percentage: 25, trend: 'up' },
        { name: 'Healthcare', layoffs: Math.floor(totalLayoffs * 0.20), percentage: 20, trend: 'down' },
        { name: 'Retail', layoffs: Math.floor(totalLayoffs * 0.15), percentage: 15, trend: 'up' },
        { name: 'Technology', layoffs: Math.floor(totalLayoffs * 0.12), percentage: 12, trend: 'up' },
        { name: 'Finance', layoffs: Math.floor(totalLayoffs * 0.10), percentage: 10, trend: 'neutral' },
        { name: 'Education', layoffs: Math.floor(totalLayoffs * 0.08), percentage: 8, trend: 'neutral' },
        { name: 'Other', layoffs: Math.floor(totalLayoffs * 0.10), percentage: 10, trend: 'neutral' }
    ];
}

// Generate upcoming layoffs
function generateUpcomingLayoffs(stateCode, realData = null) {
    const layoffs = window.stateDataLoader.getUpcomingLayoffs(stateCode, realData);
    
    // Sort upcoming layoffs by date (nearest to farthest)
    layoffs.sort((a, b) => {
        const dateA = new Date(a.date);
        const dateB = new Date(b.date);
        return dateA - dateB;
    });
    
    const grid = document.getElementById('upcomingLayoffs');
    
    grid.innerHTML = '';
    
    if (layoffs.length === 0) {
        grid.innerHTML = `
            <div class="empty-layoffs">
                <i class="fas fa-calendar-check"></i>
                <h4>No Upcoming Layoffs</h4>
                <p>No scheduled layoffs have been announced for this state.</p>
            </div>
        `;
        return;
    }
    
    layoffs.forEach(layoff => {
        const layoffCard = document.createElement('div');
        layoffCard.className = 'layoff-card upcoming state-page-element';
        
        const daysText = layoff.daysUntil > 0 ? `in ${layoff.daysUntil} days` : 'soon';
        
        // Add layoff round indicator if multiple rounds
        const roundIndicator = layoff.totalRounds > 1 
            ? `<div class="layoff-round">Round ${layoff.layoffRound} of ${layoff.totalRounds}</div>`
            : '';
        
        layoffCard.innerHTML = `
            <div class="layoff-header">
                <div>
                    <div class="layoff-company">${layoff.company}</div>
                    <div class="layoff-industry">${layoff.industry}</div>
                    ${roundIndicator}
                </div>
                <div class="layoff-date">${layoff.date}</div>
            </div>
            
            <div class="layoff-stats">
                <div class="layoff-count">${layoff.layoffs.toLocaleString()}</div>
                <div class="layoff-location">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${layoff.description.split(' in ')[1] || 'Various locations'}</span>
                </div>
            </div>
            
            <div class="layoff-status scheduled">
                <i class="fas fa-clock"></i>
                <span>Scheduled ${daysText}</span>
            </div>
            
            <div class="layoff-timeline">
                <i class="fas fa-info-circle"></i>
                <span>${layoff.description}</span>
            </div>
        `;
        
        grid.appendChild(layoffCard);
    });
}

// Generate recent layoffs
function generateRecentLayoffs(stateCode, realData = null) {
    const layoffs = window.stateDataLoader.getRecentLayoffs(stateCode, realData);
    const grid = document.getElementById('recentLayoffs');
    
    grid.innerHTML = '';
    
    if (layoffs.length === 0) {
        grid.innerHTML = `
            <div class="empty-layoffs">
                <i class="fas fa-history"></i>
                <h4>No Year-to-Date Layoffs</h4>
                <p>No layoffs have been reported for this state in 2025.</p>
            </div>
        `;
        return;
    }
    
    layoffs.forEach(layoff => {
        const layoffCard = document.createElement('div');
        layoffCard.className = 'layoff-card recent state-page-element';
        
        const daysAgo = layoff.daysUntil < 0 ? `${Math.abs(layoff.daysUntil)} days ago` : 'recently';
        
        // Add layoff round indicator if multiple rounds
        const roundIndicator = layoff.totalRounds > 1 
            ? `<div class="layoff-round">Round ${layoff.layoffRound} of ${layoff.totalRounds}</div>`
            : '';
        
        layoffCard.innerHTML = `
            <div class="layoff-header">
                <div>
                    <div class="layoff-company">${layoff.company}</div>
                    <div class="layoff-industry">${layoff.industry}</div>
                    ${roundIndicator}
                </div>
                <div class="layoff-date">${layoff.date}</div>
            </div>
            
            <div class="layoff-stats">
                <div class="layoff-count">${layoff.layoffs.toLocaleString()}</div>
                <div class="layoff-location">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${layoff.description.split(' in ')[1] || 'Various locations'}</span>
                </div>
            </div>
            
            <div class="layoff-status completed">
                <i class="fas fa-check-circle"></i>
                <span>Completed ${daysAgo}</span>
            </div>
            
            <div class="layoff-timeline">
                <i class="fas fa-info-circle"></i>
                <span>${layoff.description}</span>
            </div>
        `;
        
        grid.appendChild(layoffCard);
    });
}

// Generate default recent layoffs
function generateDefaultRecentLayoffs(stateCode) {
    const state = stateData[stateCode];
    const companies = ['Local Manufacturing Co.', 'Regional Healthcare System', 'State Retail Chain', 'Technology Solutions Inc.'];
    
    return companies.map((company, index) => ({
        company: company,
        layoffs: Math.floor(state.layoffs * (0.1 + Math.random() * 0.2)),
        date: new Date(Date.now() - (index + 1) * 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        description: 'Operational restructuring and cost optimization initiatives'
    }));
}

// Generate companies data
function generateCompaniesData(stateCode, realData = null) {
    const companies = window.stateDataLoader.getCompaniesData(stateCode, realData);
    const companiesGrid = document.getElementById('companiesGrid');
    
    companiesGrid.innerHTML = '';
    
    companies.forEach(company => {
        const companyCard = document.createElement('div');
        companyCard.className = 'company-card state-page-element';
        
        const firstLetter = company.name.charAt(0);
        
        companyCard.innerHTML = `
            <div class="company-logo">${firstLetter}</div>
            <div class="company-name">${company.name}</div>
            <div class="company-layoffs">${company.layoffs.toLocaleString()} layoffs</div>
            <div class="company-industry">${company.industry}</div>
            <div class="company-date">${company.city || 'Various locations'}</div>
        `;
        
        companiesGrid.appendChild(companyCard);
    });
}

// Generate default companies data
function generateDefaultCompaniesData(stateCode) {
    const state = stateData[stateCode];
    const industries = ['Manufacturing', 'Healthcare', 'Retail', 'Technology', 'Finance'];
    const companies = [];
    
    for (let i = 0; i < 6; i++) {
        const industry = industries[i % industries.length];
        companies.push({
            name: `${industry} Corp.`,
            layoffs: Math.floor(state.layoffs * (0.05 + Math.random() * 0.15)),
            industry: industry,
            date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
        });
    }
    
    return companies;
}

// Generate charts
function generateCharts(stateCode, realData = null) {
    generateLayoffsChart(stateCode, realData);
}

// Generate layoffs chart
function generateLayoffsChart(stateCode, realData = null) {
    const ctx = document.getElementById('layoffsChart').getContext('2d');
    const state = stateData[stateCode];
    
    // Use real monthly data if available, otherwise generate mock data
    let layoffsData;
    let months;
    
    if (realData && realData.monthlyTrends) {
        const monthlyTrends = realData.monthlyTrends;
        months = Object.keys(monthlyTrends);
        layoffsData = Object.values(monthlyTrends);
    } else {
        months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        layoffsData = months.map(() => Math.floor(state.layoffs * (0.05 + Math.random() * 0.15)));
    }
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: months,
            datasets: [{
                label: 'Layoffs',
                data: layoffsData,
                borderColor: '#ef4444',
                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#ef4444',
                pointBorderColor: '#ffffff',
                pointBorderWidth: 2,
                pointRadius: 6,
                pointHoverRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: '#ffffff',
                    bodyColor: '#ffffff',
                    borderColor: '#ef4444',
                    borderWidth: 1,
                    cornerRadius: 8,
                    displayColors: false,
                    callbacks: {
                        label: function(context) {
                            return `${context.parsed.y.toLocaleString()} layoffs`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)',
                        drawBorder: false
                    },
                    ticks: {
                        color: '#6b7280',
                        font: {
                            size: 12
                        },
                        callback: function(value) {
                            return value.toLocaleString();
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#6b7280',
                        font: {
                            size: 12
                        }
                    }
                }
            },
            interaction: {
                intersect: false,
                mode: 'index'
            }
        }
    });
}


// Update economic indicators
function updateEconomicIndicators(stateCode) {
    const state = stateData[stateCode];
    
    // Generate mock data based on state characteristics
    const jobOpenings = Math.floor(state.population * 0.02);
    const hiringRate = (3.5 + Math.random() * 1.5).toFixed(1);
    const averageWage = Math.floor(45000 + Math.random() * 20000);
    const gdpGrowth = (1.5 + Math.random() * 2).toFixed(1);
    
    document.getElementById('jobOpenings').textContent = jobOpenings.toLocaleString();
    document.getElementById('hiringRate').textContent = `${hiringRate}%`;
    document.getElementById('averageWage').textContent = `$${averageWage.toLocaleString()}`;
    document.getElementById('gdpGrowth').textContent = `${gdpGrowth}%`;
}

// Generate comparison chart
function generateComparisonChart(stateCode) {
    const ctx = document.getElementById('comparisonChart').getContext('2d');
    const currentState = stateData[stateCode];
    
    // Get top 10 states by layoffs for comparison
    const topStates = Object.entries(stateData)
        .sort(([,a], [,b]) => b.layoffs - a.layoffs)
        .slice(0, 10)
        .map(([code, data]) => ({ code, ...data }));
    
    const isCurrentStateIncluded = topStates.some(state => state.code === stateCode);
    
    if (!isCurrentStateIncluded) {
        topStates[9] = { code: stateCode, ...currentState };
    }
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: topStates.map(state => state.code),
            datasets: [{
                label: 'Layoffs',
                data: topStates.map(state => state.layoffs),
                backgroundColor: topStates.map(state => 
                    state.code === stateCode ? 'rgba(239, 68, 68, 0.8)' : 'rgba(100, 116, 139, 0.6)'
                ),
                borderColor: topStates.map(state => 
                    state.code === stateCode ? '#ef4444' : '#64748b'
                ),
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// Show loading state
function showLoadingState() {
    const loadingHTML = `
        <div class="loading-container">
            <div class="loading-spinner"></div>
            <p>Loading layoff data...</p>
        </div>
    `;
    
    // Add loading to main sections
    const sections = ['upcomingLayoffs', 'recentLayoffs', 'companiesGrid', 'industryGrid'];
    sections.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.innerHTML = loadingHTML;
        }
    });
}

// Hide loading state
function hideLoadingState() {
    const loadingElements = document.querySelectorAll('.loading-container');
    loadingElements.forEach(element => {
        element.style.opacity = '0';
        setTimeout(() => element.remove(), 300);
    });
}

// Initialize page when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Show loading state
    showLoadingState();
    
    // Initialize with a slight delay for better UX
    setTimeout(() => {
        initializeStatePage();
        hideLoadingState();
    }, 500);
    
    // Add scroll effect to navbar
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
});
