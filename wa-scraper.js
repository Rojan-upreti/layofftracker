const XLSX = require('xlsx');
const fs = require('fs');

// Helper function to parse date strings
function parseDate(dateStr) {
    if (!dateStr) return null;
    
    // Handle Excel date serial numbers (days since 1900-01-01)
    if (typeof dateStr === 'number') {
        const excelEpoch = new Date(1900, 0, 1);
        const daysSinceEpoch = dateStr - 2; // Excel has a leap year bug, so subtract 2
        return new Date(excelEpoch.getTime() + daysSinceEpoch * 24 * 60 * 60 * 1000);
    }
    
    // Handle MM/DD/YYYY format
    if (typeof dateStr === 'string') {
        const parts = dateStr.split('/');
        if (parts.length === 3) {
            const month = parseInt(parts[0]) - 1; // JavaScript months are 0-indexed
            const day = parseInt(parts[1]);
            const year = parseInt(parts[2]);
            return new Date(year, month, day);
        }
    }
    
    // Handle Date objects
    if (dateStr instanceof Date) {
        return dateStr;
    }
    
    return null;
}

// Helper function to categorize layoffs
function categorizeLayoff(item) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const yearStart = new Date(2025, 0, 1); // January 1, 2025
    const effectiveDate = parseDate(item['Layoff Start Date']);
    
    if (!effectiveDate) {
        return { category: 'current', daysUntil: 0, effectiveDate: null };
    }
    
    const daysUntil = Math.ceil((effectiveDate - today) / (1000 * 60 * 60 * 24));
    
    if (effectiveDate > today) {
        return { category: 'upcoming', daysUntil: daysUntil, effectiveDate: effectiveDate };
    } else if (effectiveDate >= yearStart) {
        return { category: 'recent', daysUntil: daysUntil, effectiveDate: effectiveDate };
    } else {
        return { category: 'current', daysUntil: daysUntil, effectiveDate: effectiveDate };
    }
}

// Helper function to determine industry based on company name
function determineIndustry(companyName) {
    const name = companyName.toLowerCase();
    
    // Technology & Software
    if (name.includes('microsoft') || name.includes('oracle') || name.includes('salesforce') || 
        name.includes('amazon') || name.includes('f5') || name.includes('rec room') ||
        name.includes('zeco systems') || name.includes('t-mobile')) {
        return 'Technology';
    }
    
    // Healthcare & Medical
    else if (name.includes('health') || name.includes('medical') || name.includes('care') || 
             name.includes('hospital') || name.includes('clinic') || name.includes('doctor') ||
             name.includes('nursing') || name.includes('pharmacy') || name.includes('therapeutic') ||
             name.includes('wellness') || name.includes('rehabilitation') || name.includes('mental health') ||
             name.includes('providence') || name.includes('pfizer')) {
        return 'Healthcare';
    }
    
    // Retail & Consumer Goods
    else if (name.includes('retail') || name.includes('store') || name.includes('shop') || 
             name.includes('market') || name.includes('fred meyer') || name.includes('nordstrom') ||
             name.includes('car toys') || name.includes('starbucks') || name.includes('costco')) {
        return 'Retail';
    }
    
    // Manufacturing & Industrial
    else if (name.includes('manufacturing') || name.includes('factory') || name.includes('production') || 
             name.includes('industrial') || name.includes('boeing')) {
        return 'Manufacturing';
    }
    
    // Financial Services
    else if (name.includes('finance') || name.includes('bank') || name.includes('investment') || 
             name.includes('capital') || name.includes('credit')) {
        return 'Financial Services';
    }
    
    // Aerospace & Defense
    else if (name.includes('aerospace') || name.includes('defense') || name.includes('boeing')) {
        return 'Aerospace & Defense';
    }
    
    // Food Service
    else if (name.includes('food') || name.includes('restaurant') || name.includes('cafe') ||
             name.includes('starbucks')) {
        return 'Food Service';
    }
    
    // Transportation & Logistics
    else if (name.includes('transportation') || name.includes('logistics') || name.includes('shipping') ||
             name.includes('delivery') || name.includes('freight')) {
        return 'Transportation';
    }
    
    // Energy & Utilities
    else if (name.includes('energy') || name.includes('utility') || name.includes('power') ||
             name.includes('electric') || name.includes('gas')) {
        return 'Energy & Utilities';
    }
    
    // Construction & Engineering
    else if (name.includes('construction') || name.includes('engineering') || name.includes('building') ||
             name.includes('contractor')) {
        return 'Construction & Engineering';
    }
    
    // Education
    else if (name.includes('education') || name.includes('school') || name.includes('university') ||
             name.includes('college') || name.includes('academy')) {
        return 'Education';
    }
    
    // Media & Entertainment
    else if (name.includes('media') || name.includes('entertainment') || name.includes('broadcast') ||
             name.includes('publishing') || name.includes('gaming')) {
        return 'Media & Entertainment';
    }
    
    // Real Estate
    else if (name.includes('real estate') || name.includes('property') || name.includes('housing') ||
             name.includes('development')) {
        return 'Real Estate';
    }
    
    // Professional Services
    else if (name.includes('consulting') || name.includes('legal') || name.includes('accounting') ||
             name.includes('advisory') || name.includes('services')) {
        return 'Professional Services';
    }
    
    // Non-Profit & Social Services
    else if (name.includes('non-profit') || name.includes('foundation') || name.includes('charity') ||
             name.includes('social services') || name.includes('community')) {
        return 'Non-Profit & Social Services';
    }
    
    else {
        return 'Other';
    }
}

// Helper function to extract city from location
function extractCityFromLocation(location) {
    if (!location) return 'Unknown';
    
    // Handle special cases
    if (location.includes('Remote in Washington')) {
        return 'Remote';
    }
    
    if (location.includes('Various locations in Washington')) {
        return 'Various Locations';
    }
    
    if (location.includes('King County')) {
        return 'King County';
    }
    
    // Split by comma and take the first part (main city)
    const parts = location.split(',');
    return parts[0].trim();
}

// Main processing function
function processWAData() {
    console.log('Reading WA data from WAdata.xlsx...');
    
    // Read Excel file
    const workbook = XLSX.readFile('WAdata.xlsx');
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const rawData = XLSX.utils.sheet_to_json(worksheet);
    
    console.log(`Found ${rawData.length} layoff records`);
    
    // Process and categorize data
    const processedData = rawData.map(item => {
        const categorized = categorizeLayoff(item);
        const industry = determineIndustry(item.Company);
        const city = extractCityFromLocation(item.Location);
        
        return {
            company: item.Company,
            city: city,
            location: item.Location,
            effectiveDate: categorized.effectiveDate,
            workforceAffected: item.workforce || 0,
            industry: industry,
            closureType: 'Layoff', // Default to layoff since not specified in Excel
            layoffType: 'Permanent', // Default to permanent since not specified in Excel
            receivedDate: null, // Not available in Excel data
            category: categorized.category,
            daysUntil: categorized.daysUntil
        };
    });
    
    // Group by company and create rounds
    const companyGroups = {};
    processedData.forEach(item => {
        const key = item.company;
        if (!companyGroups[key]) {
            companyGroups[key] = [];
        }
        companyGroups[key].push(item);
    });
    
    // Create round data for companies with multiple entries
    const roundData = [];
    Object.values(companyGroups).forEach(companyEntries => {
        if (companyEntries.length === 1) {
            // Single entry - no rounds needed
            roundData.push({
                ...companyEntries[0],
                layoffRound: 1,
                totalRounds: 1
            });
        } else {
            // Multiple entries - create rounds
            companyEntries.forEach((entry, index) => {
                roundData.push({
                    ...entry,
                    layoffRound: index + 1,
                    totalRounds: companyEntries.length
                });
            });
        }
    });
    
    // Calculate totals
    const totalLayoffs = roundData.reduce((sum, item) => sum + item.workforceAffected, 0);
    
    // Separate by category
    const upcomingLayoffs = roundData
        .filter(item => item.category === 'upcoming')
        .sort((a, b) => a.effectiveDate - b.effectiveDate);
        
    // Include both recent and current layoffs in the recent category for better visibility
    const recentLayoffs = roundData
        .filter(item => item.category === 'recent' || item.category === 'current')
        .sort((a, b) => b.effectiveDate - a.effectiveDate);
        
    const currentLayoffs = []; // Keep empty for consistency with other states
    
    // Industry breakdown
    const industryBreakdown = {};
    roundData.forEach(item => {
        if (!industryBreakdown[item.industry]) {
            industryBreakdown[item.industry] = 0;
        }
        industryBreakdown[item.industry] += item.workforceAffected;
    });
    
    // Monthly trends
    const monthlyTrends = {};
    roundData.forEach(item => {
        if (item.effectiveDate) {
            const month = item.effectiveDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
            if (!monthlyTrends[month]) {
                monthlyTrends[month] = 0;
            }
            monthlyTrends[month] += item.workforceAffected;
        }
    });
    
    // Top companies (aggregate by company name, not rounds)
    const companyTotals = {};
    roundData.forEach(item => {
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
        .sort((a, b) => b.layoffs - a.layoffs);
    
    // Format data for output
    const formattedUpcomingLayoffs = upcomingLayoffs.map(item => ({
        company: item.company,
        layoffs: item.workforceAffected,
        date: item.effectiveDate ? item.effectiveDate.toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric', 
            year: 'numeric' 
        }) : 'TBD',
        description: `${item.workforceAffected.toLocaleString()} layoffs in ${item.city}`,
        industry: item.industry,
        daysUntil: item.daysUntil,
        layoffRound: item.layoffRound,
        totalRounds: item.totalRounds
    }));
    
    const formattedRecentLayoffs = recentLayoffs.map(item => ({
        company: item.company,
        layoffs: item.workforceAffected,
        date: item.effectiveDate ? item.effectiveDate.toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric', 
            year: 'numeric' 
        }) : 'TBD',
        description: `${item.workforceAffected.toLocaleString()} layoffs in ${item.city}`,
        industry: item.industry,
        daysUntil: item.daysUntil,
        layoffRound: item.layoffRound,
        totalRounds: item.totalRounds
    }));
    
    const formattedCurrentLayoffs = currentLayoffs.map(item => ({
        company: item.company,
        layoffs: item.workforceAffected,
        date: item.effectiveDate ? item.effectiveDate.toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric', 
            year: 'numeric' 
        }) : 'TBD',
        description: `${item.workforceAffected.toLocaleString()} layoffs in ${item.city}`,
        industry: item.industry,
        daysUntil: item.daysUntil,
        layoffRound: item.layoffRound,
        totalRounds: item.totalRounds
    }));
    
    const result = {
        totalLayoffs: totalLayoffs,
        upcomingLayoffs: formattedUpcomingLayoffs,
        recentLayoffs: formattedRecentLayoffs,
        currentLayoffs: formattedCurrentLayoffs,
        industryBreakdown: industryBreakdown,
        monthlyTrends: monthlyTrends,
        topCompanies: topCompanies,
        lastUpdated: new Date().toISOString()
    };
    
    // Write to JSON file
    fs.writeFileSync('WA.json', JSON.stringify(result, null, 2));
    
    console.log('✅ WA data processed successfully!');
    console.log(`📊 Total layoffs: ${totalLayoffs.toLocaleString()}`);
    console.log(`📅 Upcoming layoffs: ${upcomingLayoffs.length}`);
    console.log(`📈 Recent layoffs: ${recentLayoffs.length}`);
    console.log(`🏢 Top industries: ${Object.keys(industryBreakdown).sort((a, b) => industryBreakdown[b] - industryBreakdown[a]).slice(0, 5).join(', ')}`);
}

// Run the processing
processWAData();
