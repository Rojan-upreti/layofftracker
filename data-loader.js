// Data loader for state-specific JSON files
class StateDataLoader {
    constructor() {
        this.cache = new Map();
    }

    async loadStateData(stateCode) {
        // Check cache first
        if (this.cache.has(stateCode)) {
            return this.cache.get(stateCode);
        }

        try {
            const response = await fetch(`${stateCode}.json`);
            if (!response.ok) {
                throw new Error(`Failed to load data for ${stateCode}`);
            }
            
            const data = await response.json();
            this.cache.set(stateCode, data);
            return data;
        } catch (error) {
            console.warn(`Could not load real data for ${stateCode}, using default data:`, error);
            return null;
        }
    }

    // Get industry data from real data or fallback to default
    getIndustryData(stateCode, realData) {
        if (realData && realData.industryData) {
            return realData.industryData.map(industry => ({
                name: industry.name,
                layoffs: industry.layoffs,
                percentage: industry.percentage,
                trend: this.getTrendFromData(industry.layoffs)
            }));
        }
        return this.getDefaultIndustryData(stateCode);
    }

    // Get recent layoffs from real data or fallback to default
    getRecentLayoffs(stateCode, realData) {
        if (realData && realData.recentLayoffs) {
            return realData.recentLayoffs.map(layoff => ({
                company: layoff.company,
                layoffs: layoff.layoffs,
                date: layoff.date,
                description: layoff.description,
                industry: layoff.industry,
                status: layoff.status,
                daysUntil: layoff.daysUntil,
                layoffRound: layoff.layoffRound,
                totalRounds: layoff.totalRounds
            }));
        }
        return this.getDefaultRecentLayoffs(stateCode);
    }

    // Get upcoming layoffs from real data or fallback to default
    getUpcomingLayoffs(stateCode, realData) {
        let layoffs;
        if (realData && realData.upcomingLayoffs) {
            layoffs = realData.upcomingLayoffs.map(layoff => ({
                company: layoff.company,
                layoffs: layoff.layoffs,
                date: layoff.date,
                description: layoff.description,
                industry: layoff.industry,
                status: layoff.status,
                daysUntil: layoff.daysUntil,
                layoffRound: layoff.layoffRound,
                totalRounds: layoff.totalRounds
            }));
        } else {
            layoffs = this.getDefaultUpcomingLayoffs(stateCode);
        }
        
        // Sort by date (nearest to farthest)
        return layoffs.sort((a, b) => {
            const dateA = new Date(a.date);
            const dateB = new Date(b.date);
            return dateA - dateB;
        });
    }

    // Get companies data from real data or fallback to default
    getCompaniesData(stateCode, realData) {
        if (realData && realData.topCompanies) {
            return realData.topCompanies.map(company => ({
                name: company.name,
                layoffs: company.layoffs,
                industry: company.industry,
                city: company.city,
                rounds: company.rounds
            }));
        }
        return this.getDefaultCompaniesData(stateCode);
    }

    // Get monthly trends from real data
    getMonthlyTrends(stateCode, realData) {
        if (realData && realData.monthlyTrends) {
            return realData.monthlyTrends;
        }
        return this.getDefaultMonthlyTrends();
    }

    // Get total layoffs from real data
    getTotalLayoffs(stateCode, realData) {
        if (realData && realData.totalLayoffs) {
            return realData.totalLayoffs;
        }
        return stateData[stateCode]?.layoffs || 0;
    }

    // Helper method to determine trend
    getTrendFromData(layoffs) {
        // Simple trend calculation based on layoff numbers
        if (layoffs > 500) return 'up';
        if (layoffs < 100) return 'down';
        return 'neutral';
    }

    // Default data fallbacks
    getDefaultIndustryData(stateCode) {
        const state = stateData[stateCode];
        if (!state) return [];
        
        const totalLayoffs = state.layoffs;
        return [
            { name: 'Manufacturing', layoffs: Math.floor(totalLayoffs * 0.25), percentage: 25, trend: 'up' },
            { name: 'Healthcare', layoffs: Math.floor(totalLayoffs * 0.20), percentage: 20, trend: 'down' },
            { name: 'Retail', layoffs: Math.floor(totalLayoffs * 0.15), percentage: 15, trend: 'up' },
            { name: 'Technology', layoffs: Math.floor(totalLayoffs * 0.12), percentage: 12, trend: 'up' },
            { name: 'Finance', layoffs: Math.floor(totalLayoffs * 0.10), percentage: 10, trend: 'neutral' },
            { name: 'Other', layoffs: Math.floor(totalLayoffs * 0.18), percentage: 18, trend: 'neutral' }
        ];
    }

    getDefaultRecentLayoffs(stateCode) {
        const state = stateData[stateCode];
        if (!state) return [];
        
        const companies = ['Local Manufacturing Co.', 'Regional Healthcare System', 'State Retail Chain', 'Technology Solutions Inc.'];
        return companies.map((company, index) => ({
            company: company,
            layoffs: Math.floor(state.layoffs * (0.1 + Math.random() * 0.2)),
            date: new Date(Date.now() - (index + 1) * 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            description: 'Operational restructuring and cost optimization initiatives',
            industry: 'Various',
            status: 'completed',
            daysUntil: -(index + 1) * 7
        }));
    }

    getDefaultUpcomingLayoffs(stateCode) {
        const state = stateData[stateCode];
        if (!state) return [];
        
        const companies = ['Future Tech Corp.', 'Upcoming Manufacturing', 'Scheduled Retail Chain', 'Planned Healthcare System'];
        return companies.map((company, index) => ({
            company: company,
            layoffs: Math.floor(state.layoffs * (0.05 + Math.random() * 0.15)),
            date: new Date(Date.now() + (index + 1) * 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            description: 'Planned operational restructuring and cost optimization initiatives',
            industry: 'Various',
            status: 'scheduled',
            daysUntil: (index + 1) * 14
        }));
    }

    getDefaultCompaniesData(stateCode) {
        const state = stateData[stateCode];
        if (!state) return [];
        
        const industries = ['Manufacturing', 'Healthcare', 'Retail', 'Technology', 'Finance'];
        const companies = [];
        
        for (let i = 0; i < 6; i++) {
            const industry = industries[i % industries.length];
            companies.push({
                name: `${industry} Corp.`,
                layoffs: Math.floor(state.layoffs * (0.05 + Math.random() * 0.15)),
                industry: industry,
                date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
                city: 'Various'
            });
        }
        
        return companies;
    }

    getDefaultMonthlyTrends() {
        return {
            'January': 100,
            'February': 150,
            'March': 200,
            'April': 180,
            'May': 250,
            'June': 220,
            'July': 190,
            'August': 210,
            'September': 180,
            'October': 160,
            'November': 140,
            'December': 120
        };
    }
}

// Create global instance
window.stateDataLoader = new StateDataLoader();
