// US States data with layoff information
const statesData = [
    { name: 'Alabama', code: 'AL', flag: '🏛️', layoffs: 1250, unemployment: 3.1, population: 5024279 },
    { name: 'Alaska', code: 'AK', flag: '🏔️', layoffs: 320, unemployment: 4.2, population: 733391 },
    { name: 'Arizona', code: 'AZ', flag: '🌵', layoffs: 2100, unemployment: 3.8, population: 7151502 },
    { name: 'Arkansas', code: 'AR', flag: '💎', layoffs: 890, unemployment: 3.4, population: 3011524 },
        { name: 'California', code: 'CA', flag: '🌴', layoffs: 108383, unemployment: 4.1, population: 39538223 },
        { name: 'Washington', code: 'WA', flag: '🌲', layoffs: 14514, unemployment: 4.2, population: 7705281 },
    { name: 'Colorado', code: 'CO', flag: '🏔️', layoffs: 1650, unemployment: 3.2, population: 5773714 },
    { name: 'Connecticut', code: 'CT', flag: '🏛️', layoffs: 980, unemployment: 3.6, population: 3605944 },
    { name: 'Delaware', code: 'DE', flag: '🦆', layoffs: 420, unemployment: 3.3, population: 989948 },
    { name: 'Florida', code: 'FL', flag: '🌴', layoffs: 3200, unemployment: 3.0, population: 21538187 },
    { name: 'Georgia', code: 'GA', flag: '🍑', layoffs: 2100, unemployment: 3.2, population: 10711908 },
    { name: 'Hawaii', code: 'HI', flag: '🌺', layoffs: 380, unemployment: 3.8, population: 1455271 },
    { name: 'Idaho', code: 'ID', flag: '🥔', layoffs: 450, unemployment: 2.8, population: 1839106 },
    { name: 'Illinois', code: 'IL', flag: '🌽', layoffs: 2800, unemployment: 4.2, population: 12812508 },
    { name: 'Indiana', code: 'IN', flag: '🏭', layoffs: 1200, unemployment: 3.1, population: 6785528 },
    { name: 'Iowa', code: 'IA', flag: '🌽', layoffs: 650, unemployment: 2.9, population: 3190369 },
    { name: 'Kansas', code: 'KS', flag: '🌻', layoffs: 720, unemployment: 3.0, population: 2937880 },
    { name: 'Kentucky', code: 'KY', flag: '🐎', layoffs: 980, unemployment: 3.5, population: 4505836 },
    { name: 'Louisiana', code: 'LA', flag: '🦐', layoffs: 1100, unemployment: 3.7, population: 4657757 },
    { name: 'Maine', code: 'ME', flag: '🦞', layoffs: 380, unemployment: 3.2, population: 1344212 },
    { name: 'Maryland', code: 'MD', flag: '🦀', layoffs: 1200, unemployment: 3.4, population: 6177224 },
    { name: 'Massachusetts', code: 'MA', flag: '🦞', layoffs: 1500, unemployment: 3.6, population: 6892503 },
    { name: 'Michigan', code: 'MI', flag: '🚗', layoffs: 1800, unemployment: 4.0, population: 10037261 },
    { name: 'Minnesota', code: 'MN', flag: '❄️', layoffs: 950, unemployment: 2.8, population: 5706494 },
    { name: 'Mississippi', code: 'MS', flag: '🌊', layoffs: 680, unemployment: 3.9, population: 2961279 },
    { name: 'Missouri', code: 'MO', flag: '🌽', layoffs: 1100, unemployment: 3.2, population: 6154913 },
    { name: 'Montana', code: 'MT', flag: '🏔️', layoffs: 280, unemployment: 3.1, population: 1084225 },
    { name: 'Nebraska', code: 'NE', flag: '🌽', layoffs: 420, unemployment: 2.7, population: 1961504 },
    { name: 'Nevada', code: 'NV', flag: '🎰', layoffs: 850, unemployment: 4.3, population: 3104614 },
    { name: 'New Hampshire', code: 'NH', flag: '🍁', layoffs: 320, unemployment: 2.6, population: 1377529 },
    { name: 'New Jersey', code: 'NJ', flag: '🏖️', layoffs: 9540, unemployment: 3.8, population: 9288994 },
    { name: 'New York', code: 'NY', flag: '🗽', layoffs: 11678, unemployment: 4.0, population: 20201249 },
    { name: 'New Mexico', code: 'NM', flag: '🌶️', layoffs: 520, unemployment: 4.1, population: 2117522 },
    { name: 'North Carolina', code: 'NC', flag: '🌲', layoffs: 1900, unemployment: 3.3, population: 10439388 },
    { name: 'North Dakota', code: 'ND', flag: '🌾', layoffs: 180, unemployment: 2.4, population: 779094 },
    { name: 'Ohio', code: 'OH', flag: '🌰', layoffs: 2100, unemployment: 3.6, population: 11799448 },
    { name: 'Oklahoma', code: 'OK', flag: '🌪️', layoffs: 750, unemployment: 3.4, population: 3959353 },
    { name: 'Oregon', code: 'OR', flag: '🌲', layoffs: 980, unemployment: 3.7, population: 4237256 },
    { name: 'Pennsylvania', code: 'PA', flag: '🔔', layoffs: 2200, unemployment: 3.8, population: 13002700 },
    { name: 'Rhode Island', code: 'RI', flag: '🦞', layoffs: 320, unemployment: 3.5, population: 1097379 },
    { name: 'South Carolina', code: 'SC', flag: '🌴', layoffs: 980, unemployment: 3.2, population: 5118425 },
    { name: 'South Dakota', code: 'SD', flag: '🐂', layoffs: 220, unemployment: 2.8, population: 886667 },
    { name: 'Tennessee', code: 'TN', flag: '🎸', layoffs: 1200, unemployment: 3.1, population: 6910840 },
    { name: 'Texas', code: 'TX', flag: '🤠', layoffs: 4200, unemployment: 3.5, population: 29145505 },
    { name: 'Utah', code: 'UT', flag: '🏔️', layoffs: 650, unemployment: 2.9, population: 3271616 },
    { name: 'Vermont', code: 'VT', flag: '🍁', layoffs: 180, unemployment: 2.8, population: 643077 },
    { name: 'Virginia', code: 'VA', flag: '🏛️', layoffs: 1400, unemployment: 3.0, population: 8631393 },
    { name: 'West Virginia', code: 'WV', flag: '⛰️', layoffs: 420, unemployment: 4.2, population: 1793716 },
    { name: 'Wisconsin', code: 'WI', flag: '🧀', layoffs: 850, unemployment: 3.0, population: 5893718 },
    { name: 'Wyoming', code: 'WY', flag: '🐎', layoffs: 150, unemployment: 3.3, population: 576851 }
];

// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const statesGrid = document.getElementById('statesGrid');
const stateSearch = document.getElementById('stateSearch');
const statNumbers = document.querySelectorAll('.stat-number');

// Load real data from JSON files
async function loadRealData() {
    try {
        const [njResponse, nyResponse, caResponse, waResponse] = await Promise.all([
            fetch('NJ.json'),
            fetch('NY.json'),
            fetch('CA.json'),
            fetch('WA.json')
        ]);

        const njData = await njResponse.json();
        const nyData = await nyResponse.json();
        const caData = await caResponse.json();
        const waData = await waResponse.json();

        return {
            nj: njData,
            ny: nyData,
            ca: caData,
            wa: waData,
            totalLayoffs: njData.totalLayoffs + nyData.totalLayoffs + caData.totalLayoffs + waData.totalLayoffs
        };
    } catch (error) {
        console.error('Error loading real data:', error);
        return null;
    }
}

// Mobile Navigation Toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Generate state cards
function generateStateCards(states = statesData) {
    statesGrid.innerHTML = '';
    
    states.forEach(state => {
        const stateCard = document.createElement('a');
        stateCard.href = `state.html?state=${state.code}`;
        stateCard.className = 'state-card fade-in-up';
        stateCard.innerHTML = `
            <div class="state-flag">${state.flag}</div>
            <div class="state-name">${state.name}</div>
            <div class="state-layoffs">${state.layoffs.toLocaleString()} layoffs</div>
            <div class="state-unemployment">${state.unemployment}% unemployment</div>
        `;
        statesGrid.appendChild(stateCard);
    });
}

// Search functionality
stateSearch.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filteredStates = statesData.filter(state => 
        state.name.toLowerCase().includes(searchTerm) ||
        state.code.toLowerCase().includes(searchTerm)
    );
    generateStateCards(filteredStates);
});

// Animate statistics numbers
function animateNumbers() {
    statNumbers.forEach(stat => {
        const target = parseFloat(stat.getAttribute('data-target'));
        const increment = target / 100;
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            if (target % 1 === 0) {
                stat.textContent = Math.floor(current).toLocaleString();
            } else {
                stat.textContent = current.toFixed(1);
            }
        }, 20);
    });
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            if (entry.target.classList.contains('stats-section')) {
                animateNumbers();
            }
            entry.target.classList.add('fade-in-up');
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', async () => {
    // Load real data and update statistics
    const realData = await loadRealData();
    
    if (realData) {
        // Update the total layoffs statistic with real data
        const totalLayoffsStat = document.querySelector('.stat-number[data-target="125000"]');
        if (totalLayoffsStat) {
            totalLayoffsStat.setAttribute('data-target', realData.totalLayoffs);
        }
        
        // Update the label to reflect current year
        const totalLayoffsLabel = document.querySelector('.stat-label');
        if (totalLayoffsLabel) {
            totalLayoffsLabel.textContent = 'Total Layoffs (2025)';
        }
        
        // Update the change text to reflect real data
        const totalLayoffsChange = document.querySelector('.stat-change.positive');
        if (totalLayoffsChange) {
                const njUpcoming = realData.nj.upcomingLayoffs.length;
                const nyUpcoming = realData.ny.upcomingLayoffs.length;
                const caUpcoming = realData.ca.upcomingLayoffs.length;
                const waUpcoming = realData.wa.upcomingLayoffs.length;
                const totalUpcoming = njUpcoming + nyUpcoming + caUpcoming + waUpcoming;
            totalLayoffsChange.textContent = `${totalUpcoming} upcoming layoffs scheduled`;
        }
    }
    
    // Generate initial state cards
    generateStateCards();
    
    // Observe sections for animations
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
    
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

// Utility function to format numbers
function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

// Add loading states for better UX
function showLoading(element) {
    element.innerHTML = '<div class="loading"></div>';
}

function hideLoading(element, content) {
    element.innerHTML = content;
}

// Error handling
window.addEventListener('error', (e) => {
    console.error('An error occurred:', e.error);
});

// Performance optimization - lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}
