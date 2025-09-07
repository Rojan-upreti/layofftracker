// Company Search Functionality

// DOM Elements
const companySearchInput = document.getElementById('companySearchInput');
const searchBtn = document.getElementById('searchBtn');
const searchSuggestions = document.getElementById('searchSuggestions');
const searchResultsSection = document.getElementById('searchResultsSection');
const searchResults = document.getElementById('searchResults');
const searchResultsTitle = document.getElementById('searchResultsTitle');
const clearSearchBtn = document.getElementById('clearSearch');
const companyDetailsSection = document.getElementById('companyDetailsSection');
const loadingOverlay = document.getElementById('loadingOverlay');

// Global variables
let allCompanies = [];
let currentSearchResults = [];

// Load all company data
async function loadAllCompanies() {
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
        
        // Combine all companies from all states
        const njCompanies = [
            ...(njData.upcomingLayoffs || []),
            ...(njData.recentLayoffs || [])
        ];
        
        const nyCompanies = [
            ...(nyData.upcomingLayoffs || []),
            ...(nyData.recentLayoffs || [])
        ];
        
        const caCompanies = [
            ...(caData.upcomingLayoffs || []),
            ...(caData.recentLayoffs || [])
        ];
        
        const waCompanies = [
            ...(waData.upcomingLayoffs || []),
            ...(waData.recentLayoffs || [])
        ];
        
        // Create unique company list with aggregated data
        const companyMap = new Map();
        
        // Process NJ companies
        njCompanies.forEach(layoff => {
            const key = layoff.company.toLowerCase();
            if (!companyMap.has(key)) {
                companyMap.set(key, {
                    name: layoff.company,
                    layoffs: [],
                    industry: layoff.industry,
                    states: new Set(['New Jersey']),
                    upcoming: [],
                    recent: []
                });
            }
            
            const company = companyMap.get(key);
            company.layoffs.push(layoff.layoffs);
            
            if (layoff.daysUntil > 0) {
                company.upcoming.push(layoff);
            } else {
                company.recent.push(layoff);
            }
        });
        
        // Process NY companies
        nyCompanies.forEach(layoff => {
            const key = layoff.company.toLowerCase();
            if (!companyMap.has(key)) {
                companyMap.set(key, {
                    name: layoff.company,
                    layoffs: [],
                    industry: layoff.industry,
                    states: new Set(['New York']),
                    upcoming: [],
                    recent: []
                });
            } else {
                companyMap.get(key).states.add('New York');
            }
            
            const company = companyMap.get(key);
            company.layoffs.push(layoff.layoffs);
            
            if (layoff.daysUntil > 0) {
                company.upcoming.push(layoff);
            } else {
                company.recent.push(layoff);
            }
        });
        
        // Process CA companies
        caCompanies.forEach(layoff => {
            const key = layoff.company.toLowerCase();
            if (!companyMap.has(key)) {
                companyMap.set(key, {
                    name: layoff.company,
                    layoffs: [],
                    industry: layoff.industry,
                    states: new Set(['California']),
                    upcoming: [],
                    recent: []
                });
            } else {
                companyMap.get(key).states.add('California');
            }
            
            const company = companyMap.get(key);
            company.layoffs.push(layoff.layoffs);
            
            if (layoff.daysUntil > 0) {
                company.upcoming.push(layoff);
            } else {
                company.recent.push(layoff);
            }
        });
        
        // Process WA companies
        waCompanies.forEach(layoff => {
            const key = layoff.company.toLowerCase();
            if (!companyMap.has(key)) {
                companyMap.set(key, {
                    name: layoff.company,
                    layoffs: [],
                    industry: layoff.industry,
                    states: new Set(['Washington']),
                    upcoming: [],
                    recent: []
                });
            } else {
                companyMap.get(key).states.add('Washington');
            }
            
            const company = companyMap.get(key);
            company.layoffs.push(layoff.layoffs);
            
            if (layoff.daysUntil > 0) {
                company.upcoming.push(layoff);
            } else {
                company.recent.push(layoff);
            }
        });
        
        // Convert to array and calculate totals
        allCompanies = Array.from(companyMap.values()).map(company => ({
            ...company,
            totalLayoffs: company.layoffs.reduce((sum, count) => sum + count, 0),
            states: Array.from(company.states)
        }));
        
        console.log(`Loaded ${allCompanies.length} unique companies from NJ, NY, CA, and WA`);
        
    } catch (error) {
        console.error('Error loading company data:', error);
    }
}

// Show loading state
function showLoading() {
    loadingOverlay.style.display = 'flex';
}

// Hide loading state
function hideLoading() {
    loadingOverlay.style.display = 'none';
}

// Search companies
function searchCompanies(query) {
    if (!query.trim()) {
        hideSuggestions();
        return;
    }
    
    const searchTerm = query.toLowerCase().trim();
    const allMatches = allCompanies.filter(company => 
        company.name.toLowerCase().includes(searchTerm)
    );
    
    // Show first 15 suggestions, with option to show more
    const matches = allMatches.slice(0, 15);
    const hasMore = allMatches.length > 15;
    
    showSuggestions(matches, hasMore, allMatches.length);
}

// Show search suggestions
function showSuggestions(companies, hasMore = false, totalCount = 0) {
    if (companies.length === 0) {
        hideSuggestions();
        return;
    }
    
    let suggestionsHTML = companies.map(company => `
        <div class="suggestion-item" onclick="selectCompany('${company.name}')">
            <i class="fas fa-building"></i>
            <div>
                <div class="suggestion-company-name">${company.name}</div>
                <div class="suggestion-company-details">
                    ${company.totalLayoffs.toLocaleString()} layoffs • ${company.states.join(', ')}
                </div>
            </div>
        </div>
    `).join('');
    
    // Add "show more" option if there are more results
    if (hasMore) {
        suggestionsHTML += `
            <div class="suggestion-item show-more" onclick="showAllResults()">
                <i class="fas fa-ellipsis-h"></i>
                <div>
                    <div class="suggestion-company-name">Show all ${totalCount} results</div>
                    <div class="suggestion-company-details">Click to see complete list</div>
                </div>
            </div>
        `;
    }
    
    searchSuggestions.innerHTML = suggestionsHTML;
    searchSuggestions.style.display = 'block';
}

// Hide search suggestions
function hideSuggestions() {
    searchSuggestions.style.display = 'none';
}

// Show all search results
function showAllResults() {
    const query = companySearchInput.value.trim();
    if (query) {
        hideSuggestions();
        performSearch(query);
    }
}

// Select company from suggestions
function selectCompany(companyName) {
    companySearchInput.value = companyName;
    hideSuggestions();
    performSearch(companyName);
}

// Perform search
async function performSearch(query) {
    if (!query.trim()) {
        showNoResults('Please enter a company name to search.');
        return;
    }
    
    showLoading();
    
    try {
        const searchTerm = query.toLowerCase().trim();
        const results = allCompanies.filter(company => 
            company.name.toLowerCase().includes(searchTerm)
        );
        
        currentSearchResults = results;
        
        if (results.length === 0) {
            showNoResults(`No companies found matching "${query}". Your company may not be affected.`);
        } else {
            showSearchResults(results, query);
        }
        
    } catch (error) {
        console.error('Error searching companies:', error);
        showNoResults('An error occurred while searching. Please try again.');
    } finally {
        hideLoading();
    }
}

// Show search results
function showSearchResults(results, query) {
    searchResultsTitle.textContent = `Search Results for "${query}" (${results.length} found)`;
    
    searchResults.innerHTML = results.map(company => `
        <div class="company-result-card" onclick="showCompanyDetails('${company.name}')">
            <div class="company-result-header">
                <h3 class="company-result-name">${company.name}</h3>
                <span class="company-result-status affected">Affected</span>
            </div>
            <div class="company-result-details">
                <div class="company-result-detail">
                    <i class="fas fa-users"></i>
                    <span>${company.totalLayoffs.toLocaleString()} layoffs</span>
                </div>
                <div class="company-result-detail">
                    <i class="fas fa-building"></i>
                    <span>${company.industry}</span>
                </div>
                <div class="company-result-detail">
                    <i class="fas fa-flag"></i>
                    <span>${company.states.join(', ')}</span>
                </div>
                <div class="company-result-detail">
                    <i class="fas fa-calendar-alt"></i>
                    <span>${company.upcoming.length} upcoming, ${company.recent.length} recent</span>
                </div>
            </div>
        </div>
    `).join('');
    
    searchResultsSection.style.display = 'block';
    companyDetailsSection.style.display = 'none';
    
    // Auto-scroll to results section
    setTimeout(() => {
        const elementPosition = searchResultsSection.offsetTop;
        const offsetPosition = elementPosition - 100; // Move up by 100px
        
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }, 100);
}

// Show no results message
function showNoResults(message) {
    searchResultsTitle.textContent = 'No Results Found';
    searchResults.innerHTML = `
        <div style="text-align: center; padding: 3rem; color: #666;">
            <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 1rem; color: #ccc;"></i>
            <h3>No Results Found</h3>
            <p>${message}</p>
        </div>
    `;
    
    searchResultsSection.style.display = 'block';
    companyDetailsSection.style.display = 'none';
}

// Show company details
function showCompanyDetails(companyName) {
    const company = allCompanies.find(c => c.name === companyName);
    if (!company) return;
    
    // Update company header
    document.getElementById('companyName').textContent = company.name;
    
    // Update stats
    document.getElementById('totalLayoffs').textContent = company.totalLayoffs.toLocaleString();
    document.getElementById('upcomingLayoffs').textContent = company.upcoming.length;
    document.getElementById('recentLayoffs').textContent = company.recent.length;
    document.getElementById('statesAffected').textContent = company.states.length;
    
    // Show upcoming layoffs
    const upcomingList = document.getElementById('upcomingLayoffsList');
    if (company.upcoming.length > 0) {
        upcomingList.innerHTML = company.upcoming.map(layoff => `
            <div class="layoff-item">
                <div class="layoff-item-header">
                    <div class="layoff-item-date">${layoff.date}</div>
                </div>
                <div class="layoff-item-details">
                    <div class="layoff-item-detail">
                        <i class="fas fa-users"></i>
                        <span>${layoff.layoffs.toLocaleString()} layoffs</span>
                    </div>
                    <div class="layoff-item-detail">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${layoff.description.split(' in ')[1] || 'Various locations'}</span>
                    </div>
                    <div class="layoff-item-detail">
                        <i class="fas fa-clock"></i>
                        <span>in ${layoff.daysUntil} days</span>
                    </div>
                </div>
                <div class="layoff-item-description">
                    ${layoff.description}
                </div>
            </div>
        `).join('');
    } else {
        upcomingList.innerHTML = `
            <div style="text-align: center; padding: 2rem; color: #666;">
                <i class="fas fa-calendar-check" style="font-size: 2rem; margin-bottom: 1rem; color: #4ade80;"></i>
                <p>No upcoming layoffs scheduled</p>
            </div>
        `;
    }
    
    // Show recent layoffs
    const recentList = document.getElementById('recentLayoffsList');
    if (company.recent.length > 0) {
        recentList.innerHTML = company.recent.map(layoff => `
            <div class="layoff-item">
                <div class="layoff-item-header">
                    <div class="layoff-item-date">${layoff.date}</div>
                </div>
                <div class="layoff-item-details">
                    <div class="layoff-item-detail">
                        <i class="fas fa-users"></i>
                        <span>${layoff.layoffs.toLocaleString()} layoffs</span>
                    </div>
                    <div class="layoff-item-detail">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${layoff.description.split(' in ')[1] || 'Various locations'}</span>
                    </div>
                    <div class="layoff-item-detail">
                        <i class="fas fa-history"></i>
                        <span>${Math.abs(layoff.daysUntil)} days ago</span>
                    </div>
                </div>
                <div class="layoff-item-description">
                    ${layoff.description}
                </div>
            </div>
        `).join('');
    } else {
        recentList.innerHTML = `
            <div style="text-align: center; padding: 2rem; color: #666;">
                <i class="fas fa-history" style="font-size: 2rem; margin-bottom: 1rem; color: #94a3b8;"></i>
                <p>No recent layoffs recorded</p>
            </div>
        `;
    }
    
    // Show company details section
    companyDetailsSection.style.display = 'block';
    searchResultsSection.style.display = 'none';
    
    // Scroll to company details
    companyDetailsSection.scrollIntoView({ behavior: 'smooth' });
}

// Clear search
function clearSearch() {
    companySearchInput.value = '';
    searchResultsSection.style.display = 'none';
    companyDetailsSection.style.display = 'none';
    hideSuggestions();
    currentSearchResults = [];
}

// Event Listeners
document.addEventListener('DOMContentLoaded', async () => {
    // Load company data
    await loadAllCompanies();
    
    // Search input events
    companySearchInput.addEventListener('input', (e) => {
        searchCompanies(e.target.value);
    });
    
    companySearchInput.addEventListener('focus', () => {
        if (companySearchInput.value.trim()) {
            searchCompanies(companySearchInput.value);
        }
    });
    
    // Hide suggestions when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-container')) {
            hideSuggestions();
        }
    });
    
    // Search button
    searchBtn.addEventListener('click', () => {
        performSearch(companySearchInput.value);
    });
    
    // Enter key search
    companySearchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch(companySearchInput.value);
        }
    });
    
    // Clear search button
    clearSearchBtn.addEventListener('click', clearSearch);
    
    // Mobile navigation
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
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
});
