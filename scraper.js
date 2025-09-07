// Data scraper for NJ WARN notices
// This script processes the NJ layoff data from the WARN notices

// Helper function to parse dates
function parseDate(dateStr) {
    if (!dateStr) return null;
    
    // Handle different date formats
    const cleanDate = dateStr.replace(/[^\d\/\-]/g, '');
    const parts = cleanDate.split(/[\/\-]/);
    
    if (parts.length >= 2) {
        let month = parseInt(parts[0]);
        let day = parseInt(parts[1]);
        let year = parts[2] ? parseInt(parts[2]) : 2025;
        
        // Handle 2-digit years
        if (year < 100) {
            year += 2000;
        }
        
        return new Date(year, month - 1, day);
    }
    
    return null;
}

// Helper function to parse multiple dates from a single string
function parseMultipleDates(dateStr) {
    if (!dateStr) return [];
    
    // Handle special cases first
    if (dateStr.includes('Rolling basis')) {
        // For rolling basis, just use the start date
        const match = dateStr.match(/(\d+\/\d+\/\d+)/);
        if (match) {
            const date = parseDate(match[1]);
            return date ? [date] : [];
        }
        return [];
    }
    
    // Split by common separators (comma, and, -)
    const dateStrings = dateStr.split(/[,\s]+and\s+|[,\s]+/).map(s => s.trim()).filter(s => s && s !== '-');
    const dates = [];
    
    for (const dateString of dateStrings) {
        // Handle date ranges (e.g., "5/29/25 - 6/12/25")
        if (dateString.includes(' - ')) {
            const [startDate, endDate] = dateString.split(' - ');
            const start = parseDate(startDate.trim());
            const end = parseDate(endDate.trim());
            if (start && !isNaN(start.getTime())) dates.push(start);
            if (end && !isNaN(end.getTime())) dates.push(end);
        } else {
            const date = parseDate(dateString);
            if (date && !isNaN(date.getTime())) dates.push(date);
        }
    }
    
    return dates.sort((a, b) => a - b); // Sort chronologically
}

// Helper function to split layoff data with multiple dates
function splitLayoffData(originalData) {
    const splitData = [];
    
    for (const item of originalData) {
        const dates = parseMultipleDates(item.effectiveDate);
        
        if (dates.length === 0) {
            // No valid dates found, keep original
            splitData.push(item);
        } else if (dates.length === 1) {
            // Single date, keep original
            splitData.push(item);
        } else {
            // Multiple dates, create separate entries
            const workforcePerDate = Math.ceil(item.workforceAffected / dates.length);
            
            dates.forEach((date, index) => {
                splitData.push({
                    ...item,
                    effectiveDate: date,
                    workforceAffected: index === dates.length - 1 
                        ? item.workforceAffected - (workforcePerDate * (dates.length - 1))
                        : workforcePerDate,
                    layoffRound: index + 1,
                    totalRounds: dates.length
                });
            });
        }
    }
    
    return splitData;
}

// Helper function to categorize layoffs
function categorizeLayoff(item) {
    const today = new Date();
    const yearStart = new Date('2025-01-01');
    const postedDate = new Date(`${item.month} 1, 2025`); // Approximate posted date
    const effectiveDate = item.effectiveDate instanceof Date ? item.effectiveDate : parseDate(item.effectiveDate);
    
    let category = 'recent';
    let status = 'completed';
    
    if (effectiveDate) {
        if (effectiveDate > today) {
            category = 'upcoming';
            status = 'scheduled';
        } else if (effectiveDate >= yearStart) {
            // All layoffs from 2025 year-to-date are considered "recent"
            category = 'recent';
            status = 'completed';
        } else {
            // Layoffs from before 2025 are still recent for this year's data
            category = 'recent';
            status = 'completed';
        }
    }
    
    return {
        ...item,
        postedDate: postedDate,
        effectiveDate: effectiveDate,
        category: category,
        status: status,
        daysUntil: effectiveDate ? Math.ceil((effectiveDate - today) / (1000 * 60 * 60 * 24)) : null
    };
}

const njWarnData = [
    // January 2025
    { company: "Ready Pac Produce", city: "Florence", month: "January", effectiveDate: "4/1/25", workforceAffected: 75, industry: "Food Production" },
    { company: "Barclays Services Corporation", city: "Whippany", month: "January", effectiveDate: "4/16/25 - 5/1/25", workforceAffected: 69, industry: "Financial Services" },
    { company: "Optum Services", city: "Basking Ridge", month: "January", effectiveDate: "4/23/25", workforceAffected: 71, industry: "Healthcare" },
    { company: "GEODIS Logistics", city: "Monroe Township", month: "January", effectiveDate: "4/27/25", workforceAffected: 92, industry: "Logistics" },
    
    // February 2025
    { company: "Kyowa Kirin, Inc.", city: "Princeton", month: "February", effectiveDate: "5/1/25", workforceAffected: 52, industry: "Pharmaceuticals" },
    { company: "Bristol Myers Squibb (BMS)", city: "Lawrence Twp", month: "February", effectiveDate: "4/24/25, 7/3/25, 7/18/25, 7/31/25, 12/11/25", workforceAffected: 67, industry: "Pharmaceuticals" },
    { company: "Walmart", city: "Hoboken", month: "February", effectiveDate: "6/13/25", workforceAffected: 481, industry: "Retail" },
    { company: "CWS (Church World Service, Inc.)", city: "Jersey City", month: "February", effectiveDate: "1/31/25 and 2/3/25", workforceAffected: 79, industry: "Non-Profit" },
    { company: "RCHP (Reformed Church of Highland Park Affordable Housing Corporation)", city: "Highland Park", month: "February", effectiveDate: "2/10/25", workforceAffected: 195, industry: "Non-Profit" },
    { company: "Planitro", city: "Denville", month: "February", effectiveDate: "2/11/25", workforceAffected: 100, industry: "Technology" },
    { company: "Boehringer Ingelheim Animal Health", city: "New Brunswick", month: "February", effectiveDate: "6/30/25 - 12/31/25", workforceAffected: 90, industry: "Pharmaceuticals" },
    { company: "JP Morgan Chase Bank", city: "Jersey City", month: "February", effectiveDate: "5/5/25", workforceAffected: 121, industry: "Financial Services" },
    { company: "Eisai", city: "Nutley", month: "February", effectiveDate: "3/31/25, 4/7/25, 4/30/25, 5/30/25", workforceAffected: 57, industry: "Pharmaceuticals" },
    { company: "BetMGM", city: "Jersey City", month: "February", effectiveDate: "5/27/25", workforceAffected: 83, industry: "Gaming" },
    { company: "Bristol Myers Squibb (BMS)", city: "Lawrence Twp", month: "February", effectiveDate: "5/22/25, 6/6/25, 6/20/25, 8/1/25", workforceAffected: 223, industry: "Pharmaceuticals" },
    
    // March 2025
    { company: "JoAnn Stores Support Center", city: "Multiple NJ Counties", month: "March", effectiveDate: "5/29/25 - 6/12/25", workforceAffected: 262, industry: "Retail" },
    { company: "GEODIS Logistics", city: "Monroe Township", month: "March", effectiveDate: "7/31/25", workforceAffected: 334, industry: "Logistics" },
    { company: "Henry Bayonne LLC", city: "Bayonne", month: "March", effectiveDate: "3/13/25", workforceAffected: 84, industry: "Manufacturing" },
    { company: "Henry RAC Holding Corp", city: "Bayonne", month: "March", effectiveDate: "3/13/25", workforceAffected: 62, industry: "Manufacturing" },
    { company: "Novartis", city: "East Hanover", month: "March", effectiveDate: "6/13/25 - 10/24/25", workforceAffected: 427, industry: "Pharmaceuticals" },
    { company: "Forever 21", city: "Multiple NJ cities", month: "March", effectiveDate: "6/11/25 - 6/25/25", workforceAffected: 59, industry: "Retail" },
    { company: "Brinks Home", city: "Monmouth County", month: "March", effectiveDate: "6/30/25", workforceAffected: 61, industry: "Security" },
    { company: "Barclays Services Corporation", city: "Whippany", month: "March", effectiveDate: "06/23/25 - 07/7/25", workforceAffected: 78, industry: "Financial Services" },
    { company: "UBS", city: "Weehawken", month: "March", effectiveDate: "03/25/25 - 3/27/25", workforceAffected: 50, industry: "Financial Services" },
    { company: "TD Bank N.A.", city: "Cherry Hill", month: "March", effectiveDate: "03/31/25, 4/29/25, 5/19/25, 6/5/25, 6/16/25, 6/23/25, 6/25/25, 6/26/25", workforceAffected: 52, industry: "Financial Services" },
    { company: "BioReference Health", city: "Elmwood Park", month: "March", effectiveDate: "1/1/25 - 3/31/25", workforceAffected: 84, industry: "Healthcare" },
    { company: "Organon", city: "Jersey City", month: "March", effectiveDate: "4/30/25, 5/30/25, 5/31/25", workforceAffected: 93, industry: "Pharmaceuticals" },
    { company: "Barrette Outdoor Living, Inc", city: "Egg Harbor City", month: "March", effectiveDate: "7/1/25", workforceAffected: 120, industry: "Manufacturing" },
    
    // April 2025
    { company: "JP Morgan Chase Bank", city: "Jersey City", month: "April", effectiveDate: "6/23/25", workforceAffected: 145, industry: "Financial Services" },
    { company: "Mead Johnson, RB Health, and Reckitt Benckiser", city: "Parsippany", month: "April", effectiveDate: "9/8/24 - 8/1/25", workforceAffected: 190, industry: "Consumer Goods" },
    { company: "Cigna Evernorth Services, Inc.", city: "Morris Plains", month: "April", effectiveDate: "3/15/25, 3/29/25, 4/12/25, 7/3/25", workforceAffected: 62, industry: "Healthcare" },
    { company: "Dufry by Avolta", city: "East Rutherford", month: "April", effectiveDate: "7/9/25", workforceAffected: 80, industry: "Retail" },
    { company: "Whitsons Food Service", city: "Edison", month: "April", effectiveDate: "4/18/25", workforceAffected: 66, industry: "Food Service" },
    
    // May 2025
    { company: "Summit BHC New Jersey", city: "Bridgeton", month: "May", effectiveDate: "7/30/25", workforceAffected: 96, industry: "Healthcare" },
    { company: "Bristol Myers Squibb (BMS)", city: "Lawrence Twp", month: "May", effectiveDate: "5/9/25, 7/31/25, 8/29/25, 9/1/25, 9/30/25, 10/3/25, 10/10/25, 10/24/25, 11/21/25, 12/5/25, 12/12/25, 12/19/25, 1/2/26, 3/27/26", workforceAffected: 516, industry: "Pharmaceuticals" },
    { company: "Rite Aid", city: "Throughout NJ", month: "May", effectiveDate: "Rolling basis beginning on 6/4/25", workforceAffected: 1122, industry: "Retail" },
    { company: "JP Morgan Chase", city: "Jersey City", month: "May", effectiveDate: "8/4/25", workforceAffected: 63, industry: "Financial Services" },
    { company: "PHV Corp", city: "Bridgewater", month: "May", effectiveDate: "12/1/25, 1/1/26", workforceAffected: 59, industry: "Manufacturing" },
    { company: "TEKsystems", city: "Secaucus", month: "May", effectiveDate: "8/12/25 and 11/7/25", workforceAffected: 58, industry: "Technology" },
    { company: "Accenture", city: "Morristown", month: "May", effectiveDate: "8/29/25", workforceAffected: 71, industry: "Technology" },
    { company: "Seviroli Foods", city: "Bellmawr", month: "May", effectiveDate: "8/13/25", workforceAffected: 77, industry: "Food Production" },
    { company: "GMRI Inc. T/A Bahama Breeze", city: "Paramus", month: "May", effectiveDate: "5/15/25", workforceAffected: 327, industry: "Food Service" },
    { company: "Kinkisharyo International", city: "Jersey City", month: "May", effectiveDate: "6/13/25", workforceAffected: 72, industry: "Manufacturing" },
    { company: "TransAale", city: "Cinnaminson", month: "May", effectiveDate: "8/15/25 - 9/29/25", workforceAffected: 129, industry: "Transportation" },
    { company: "Walmart", city: "Hoboken", month: "May", effectiveDate: "8/22/25", workforceAffected: 187, industry: "Retail" },
    { company: "Ranstad US", city: "Secaucus", month: "May", effectiveDate: "8/12/25", workforceAffected: 236, industry: "Staffing" },
    
    // June 2025
    { company: "Edison Job Corps - ON HOLD", city: "Edison", month: "June", effectiveDate: "6/6/25 - 6/30/25", workforceAffected: 176, industry: "Education" },
    { company: "Panera", city: "Fairfield", month: "June", effectiveDate: "9/8/25, 9/10/25, 9/12/25, 6/27/25, 7/11/25, 8/11/25, 8/29/25, 9/11/25, 10/31/25, 11/1/25, 11/17/25, 2/14/26", workforceAffected: 201, industry: "Food Service" },
    { company: "PVH Corp.", city: "Bridgewater", month: "June", effectiveDate: "2/14/26", workforceAffected: 51, industry: "Manufacturing" },
    { company: "KRP Transport", city: "Burlington", month: "June", effectiveDate: "9/15/25", workforceAffected: 298, industry: "Transportation" },
    { company: "USA DBA Charwells", city: "Orange", month: "June", effectiveDate: "6/27/25", workforceAffected: 73, industry: "Manufacturing" },
    { company: "At Home", city: "Princeton, Ledgewood, Middletown Township", month: "June", effectiveDate: "9/30/25", workforceAffected: 77, industry: "Retail" },
    { company: "Kenvue", city: "Summit", month: "June", effectiveDate: "10/10/25, 12/19/25", workforceAffected: 69, industry: "Consumer Goods" },
    { company: "Bristol Myers Squibb (BMS)", city: "Lawrence Twp", month: "June", effectiveDate: "9/25/25, 10/24/25, 12/19/25, 1/15/26", workforceAffected: 68, industry: "Pharmaceuticals" },
    
    // July 2025
    { company: "Ashland Inc.", city: "Sayreville", month: "July", effectiveDate: "8/1/25, 8/29/25, 9/30/25", workforceAffected: 55, industry: "Manufacturing" },
    { company: "Prudential", city: "Newark", month: "July", effectiveDate: "7/31/25 - 10/18/25", workforceAffected: 57, industry: "Financial Services" },
    { company: "Rocket Pharmaceuticals", city: "Cranbury", month: "July", effectiveDate: "10/23/25 - 12/31/25", workforceAffected: 80, industry: "Pharmaceuticals" },
    { company: "Citibank", city: "Jersey City", month: "July", effectiveDate: "10/21/25, 10/28/25, 10/29/25, 11/3/25, 11/9/25", workforceAffected: 52, industry: "Financial Services" },
    { company: "Spiral Binding", city: "Totowa", month: "July", effectiveDate: "10/27/25", workforceAffected: 137, industry: "Manufacturing" },
    
    // August 2025
    { company: "Claire's Boutiques Inc.", city: "Multiple NJ Counties", month: "August", effectiveDate: "11/3/25", workforceAffected: 155, industry: "Retail" },
    { company: "Ernst & Young", city: "Hudson & Middlesex Counties", month: "August", effectiveDate: "10/31/25", workforceAffected: 130, industry: "Professional Services" },
    { company: "Merck & Co.", city: "Rahway", month: "August", effectiveDate: "11/14/25", workforceAffected: 58, industry: "Pharmaceuticals" },
    { company: "Mark Anthony Brewing", city: "Hillside", month: "August", effectiveDate: "9/26/25 - 11/3/25", workforceAffected: 143, industry: "Manufacturing" },
    { company: "Valley National Bank", city: "Morristown", month: "August", effectiveDate: "6/13/25 - 8/22/25", workforceAffected: 59, industry: "Financial Services" },
    
    // September 2025
    { company: "Novartis", city: "East Hanover", month: "September", effectiveDate: "11/28/25, 12/31/25, 1/19/26, 1/30/26, 3/6/26, 6/26/26", workforceAffected: 58, industry: "Pharmaceuticals" },
    { company: "JP Morgan Chase", city: "Jersey City", month: "September", effectiveDate: "11/24/25", workforceAffected: 58, industry: "Financial Services" },
    { company: "YNAP Corporation", city: "Mahwah", month: "September", effectiveDate: "11/15/25", workforceAffected: 68, industry: "Retail" },
    { company: "Essendant", city: "Cranbury", month: "September", effectiveDate: "12/1/25", workforceAffected: 171, industry: "Distribution" },
    { company: "BioReference Health", city: "Elmwood Park", month: "September", effectiveDate: "7/14/25 - 9/15/25", workforceAffected: 69, industry: "Healthcare" }
];

// Process the data to create structured JSON
function processNJData() {
    // First, split layoff data with multiple dates
    const splitData = splitLayoffData(njWarnData);
    
    // Then categorize all layoffs
    const categorizedData = splitData.map(categorizeLayoff);
    
    // Calculate total layoffs
    const totalLayoffs = categorizedData.reduce((sum, item) => sum + item.workforceAffected, 0);
    
    // Separate upcoming and recent layoffs
    const upcomingLayoffs = categorizedData
        .filter(item => item.category === 'upcoming')
        .sort((a, b) => a.effectiveDate - b.effectiveDate);
    
    const recentLayoffs = categorizedData
        .filter(item => item.category === 'recent')
        .sort((a, b) => b.effectiveDate - a.effectiveDate);
    
    const currentLayoffs = categorizedData
        .filter(item => item.category === 'current')
        .sort((a, b) => b.effectiveDate - a.effectiveDate);
    
    // Group by industry
    const industryBreakdown = {};
    categorizedData.forEach(item => {
        if (!industryBreakdown[item.industry]) {
            industryBreakdown[item.industry] = {
                layoffs: 0,
                companies: []
            };
        }
        industryBreakdown[item.industry].layoffs += item.workforceAffected;
        industryBreakdown[item.industry].companies.push({
            name: item.company,
            layoffs: item.workforceAffected,
            city: item.city,
            effectiveDate: item.effectiveDate,
            layoffRound: item.layoffRound,
            totalRounds: item.totalRounds
        });
    });
    
    // Convert to array and calculate percentages
    const industryData = Object.entries(industryBreakdown).map(([industry, data]) => ({
        name: industry,
        layoffs: data.layoffs,
        percentage: Math.round((data.layoffs / totalLayoffs) * 100),
        companies: data.companies
    })).sort((a, b) => b.layoffs - a.layoffs);
    
    // Group by month for trends
    const monthlyTrends = {};
    categorizedData.forEach(item => {
        if (!monthlyTrends[item.month]) {
            monthlyTrends[item.month] = 0;
        }
        monthlyTrends[item.month] += item.workforceAffected;
    });
    
    // Format recent layoffs for display
    const formattedRecentLayoffs = recentLayoffs.map(item => ({
        company: item.company,
        layoffs: item.workforceAffected,
        date: item.effectiveDate ? item.effectiveDate.toLocaleDateString() : item.effectiveDate,
        description: `${item.workforceAffected} employees affected in ${item.city}`,
        industry: item.industry,
        status: item.status,
        daysUntil: item.daysUntil,
        layoffRound: item.layoffRound,
        totalRounds: item.totalRounds
    }));
    
    // Format upcoming layoffs for display
    const formattedUpcomingLayoffs = upcomingLayoffs.map(item => ({
        company: item.company,
        layoffs: item.workforceAffected,
        date: item.effectiveDate ? item.effectiveDate.toLocaleDateString() : item.effectiveDate,
        description: `${item.workforceAffected} employees affected in ${item.city}`,
        industry: item.industry,
        status: item.status,
        daysUntil: item.daysUntil,
        layoffRound: item.layoffRound,
        totalRounds: item.totalRounds
    }));
    
    // Get top companies by layoffs (aggregate by company name)
    const companyTotals = {};
    categorizedData.forEach(item => {
        if (!companyTotals[item.company]) {
            companyTotals[item.company] = {
                name: item.company,
                layoffs: 0,
                industry: item.industry,
                city: item.city,
                rounds: 0
            };
        }
        companyTotals[item.company].layoffs += item.workforceAffected;
        companyTotals[item.company].rounds += 1;
    });
    
    const topCompanies = Object.values(companyTotals)
        .sort((a, b) => b.layoffs - a.layoffs)
        .slice(0, 15);
    
    return {
        totalLayoffs,
        industryData,
        monthlyTrends,
        upcomingLayoffs: formattedUpcomingLayoffs,
        recentLayoffs: formattedRecentLayoffs,
        currentLayoffs,
        topCompanies,
        rawData: categorizedData
    };
}

// Export the processed data
const njData = processNJData();
console.log('NJ Data Processed:', njData);

// If running in Node.js, write to file
if (typeof module !== 'undefined' && module.exports) {
    const fs = require('fs');
    fs.writeFileSync('NJ.json', JSON.stringify(njData, null, 2));
    console.log('NJ.json file created successfully!');
}
