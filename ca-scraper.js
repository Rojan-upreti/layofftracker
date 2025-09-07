const XLSX = require('xlsx');
const fs = require('fs');

// Parse date from Excel serial number or string
function parseDate(dateStr) {
    if (typeof dateStr === 'number') {
        // Excel serial date (days since 1900-01-01)
        const excelEpoch = new Date(1900, 0, 1);
        const date = new Date(excelEpoch.getTime() + (dateStr - 2) * 24 * 60 * 60 * 1000);
        return date;
    }
    
    if (typeof dateStr === 'string') {
        // Try to parse string dates
        const date = new Date(dateStr);
        if (!isNaN(date.getTime())) {
            return date;
        }
    }
    
    return null;
}

// Categorize layoff based on date
function categorizeLayoff(item) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const yearStart = new Date(2025, 0, 1);
    const effectiveDate = parseDate(item['Effective \r\nDate']);
    
    if (!effectiveDate) {
        return { ...item, category: 'current', daysUntil: 0 };
    }
    
    const daysUntil = Math.ceil((effectiveDate - today) / (1000 * 60 * 60 * 24));
    
    if (effectiveDate > today) {
        return { ...item, category: 'upcoming', daysUntil, effectiveDate };
    } else if (effectiveDate >= yearStart) {
        return { ...item, category: 'recent', daysUntil, effectiveDate };
    } else {
        return { ...item, category: 'current', daysUntil, effectiveDate };
    }
}

// Determine industry based on company name and related industry
function determineIndustry(companyName, relatedIndustry) {
    const name = companyName.toLowerCase();
    
    // First check the related industry code
    if (relatedIndustry) {
        const industryCode = relatedIndustry.toString();
        if (industryCode.includes('31-33') || industryCode.includes('Manufacturing')) return 'Manufacturing';
        if (industryCode.includes('42') || industryCode.includes('Wholesale')) return 'Wholesale Trade';
        if (industryCode.includes('44-45') || industryCode.includes('Retail')) return 'Retail Trade';
        if (industryCode.includes('51') || industryCode.includes('Information')) return 'Technology';
        if (industryCode.includes('52') || industryCode.includes('Finance')) return 'Financial Services';
        if (industryCode.includes('53') || industryCode.includes('Real Estate')) return 'Real Estate';
        if (industryCode.includes('54') || industryCode.includes('Professional')) return 'Professional Services';
        if (industryCode.includes('55') || industryCode.includes('Management')) return 'Management';
        if (industryCode.includes('56') || industryCode.includes('Administrative')) return 'Administrative Services';
        if (industryCode.includes('61') || industryCode.includes('Educational')) return 'Education';
        if (industryCode.includes('62') || industryCode.includes('Health')) return 'Healthcare';
        if (industryCode.includes('71') || industryCode.includes('Arts')) return 'Arts & Entertainment';
        if (industryCode.includes('72') || industryCode.includes('Accommodation')) return 'Hospitality';
        if (industryCode.includes('81') || industryCode.includes('Other')) return 'Other Services';
        if (industryCode.includes('92') || industryCode.includes('Public')) return 'Government';
    }
    
    // Then check company name keywords
    if (name.includes('hospital') || name.includes('medical') || name.includes('health') || 
        name.includes('clinic') || name.includes('care') || name.includes('pharma') ||
        name.includes('biotech') || name.includes('therapeutic')) {
        return 'Healthcare';
    }
    
    if (name.includes('tech') || name.includes('software') || name.includes('digital') ||
        name.includes('data') || name.includes('cyber') || name.includes('ai') ||
        name.includes('cloud') || name.includes('app') || name.includes('system')) {
        return 'Technology';
    }
    
    if (name.includes('retail') || name.includes('store') || name.includes('shop') ||
        name.includes('market') || name.includes('mall') || name.includes('outlet') ||
        name.includes('walmart') || name.includes('target') || name.includes('amazon')) {
        return 'Retail Trade';
    }
    
    if (name.includes('manufacturing') || name.includes('factory') || name.includes('plant') ||
        name.includes('production') || name.includes('assembly') || name.includes('industrial')) {
        return 'Manufacturing';
    }
    
    if (name.includes('bank') || name.includes('financial') || name.includes('investment') ||
        name.includes('credit') || name.includes('insurance') || name.includes('capital')) {
        return 'Financial Services';
    }
    
    if (name.includes('restaurant') || name.includes('food') || name.includes('cafe') ||
        name.includes('dining') || name.includes('kitchen') || name.includes('catering')) {
        return 'Food Service';
    }
    
    if (name.includes('hotel') || name.includes('resort') || name.includes('hospitality') ||
        name.includes('accommodation') || name.includes('lodging')) {
        return 'Hospitality';
    }
    
    if (name.includes('transport') || name.includes('logistics') || name.includes('shipping') ||
        name.includes('delivery') || name.includes('freight') || name.includes('trucking')) {
        return 'Transportation';
    }
    
    if (name.includes('education') || name.includes('school') || name.includes('university') ||
        name.includes('college') || name.includes('academy') || name.includes('learning')) {
        return 'Education';
    }
    
    if (name.includes('construction') || name.includes('building') || name.includes('contractor') ||
        name.includes('engineering') || name.includes('architect')) {
        return 'Construction';
    }
    
    if (name.includes('entertainment') || name.includes('media') || name.includes('film') ||
        name.includes('television') || name.includes('music') || name.includes('gaming')) {
        return 'Media & Entertainment';
    }
    
    if (name.includes('energy') || name.includes('power') || name.includes('electric') ||
        name.includes('gas') || name.includes('oil') || name.includes('utility')) {
        return 'Energy & Utilities';
    }
    
    if (name.includes('real estate') || name.includes('property') || name.includes('development') ||
        name.includes('housing') || name.includes('commercial')) {
        return 'Real Estate';
    }
    
    if (name.includes('wholesale') || name.includes('distribution') || name.includes('supply') ||
        name.includes('trading') || name.includes('import') || name.includes('export')) {
        return 'Wholesale Trade';
    }
    
    return 'Other';
}

// Process California data
function processCAData() {
    try {
        console.log('Reading CA data from CAdata.xlsx...');
        const workbook = XLSX.readFile('CAdata.xlsx');
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const rawData = XLSX.utils.sheet_to_json(worksheet);
        
        console.log(`Found ${rawData.length} layoff records`);
        
        // Process and categorize data
        const processedData = rawData.map(item => {
            const categorized = categorizeLayoff(item);
            const industry = determineIndustry(item.Company, item['Related Industry']);
            const city = extractCityFromAddress(item.Address);
            
            return {
                company: item.Company,
                city: city,
                county: item['County/Parish'],
                effectiveDate: categorized.effectiveDate,
                workforceAffected: item['No. Of\r\nEmployees'] || 0,
                industry: industry,
                address: item.Address,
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
            
        const recentLayoffs = roundData
            .filter(item => item.category === 'recent')
            .sort((a, b) => b.effectiveDate - a.effectiveDate);
            
        const currentLayoffs = roundData
            .filter(item => item.category === 'current')
            .sort((a, b) => b.effectiveDate - a.effectiveDate);
        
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
        
        // Clean company name by removing ID numbers in parentheses
        function cleanCompanyName(companyName) {
            return companyName.replace(/^\(\d+\)\s*/, '').trim();
        }
        
        // Extract city name from address
        function extractCityFromAddress(address) {
            if (!address) return 'Unknown';
            
            // Use regex to extract city from address pattern: [street] [city] CA [zip]
            // This handles multi-word city names like "San Diego", "Los Angeles", etc.
            const cityMatch = address.match(/([A-Za-z\s]+?)\s+CA\s+\d{5}$/);
            if (cityMatch) {
                let city = cityMatch[1].trim();
                
                // Split by spaces and take the last 1-3 words as city name
                const parts = city.split(/\s+/);
                
                // Handle special cases
                if (parts.length >= 3 && parts[parts.length - 2] === 'of') {
                    // "City of Industry" pattern
                    return `${parts[parts.length - 3]} of ${parts[parts.length - 1]}`;
                } else if (parts.length >= 2) {
                    // Take last 2 words for cities like "San Diego", "Los Angeles"
                    const lastTwo = parts.slice(-2).join(' ');
                    if (lastTwo.match(/^(San|Los|Las|El|La|Santa|Santo|New|Fort|Mount|Saint|St\.?)\s/)) {
                        return lastTwo;
                    }
                    // Otherwise take just the last word
                    return parts[parts.length - 1];
                } else {
                    return parts[0];
                }
            }
            
            // Fallback: try to find city before "CA"
            const parts = address.trim().split(/\s+/);
            const caIndex = parts.findIndex(part => part === 'CA');
            if (caIndex > 0) {
                return parts[caIndex - 1];
            }
            
            return 'Unknown';
        }
        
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
            .map(company => ({
                ...company,
                name: cleanCompanyName(company.name)
            }))
            .sort((a, b) => b.layoffs - a.layoffs)
            .slice(0, 20);
        
        // Format data for output
        const formattedUpcomingLayoffs = upcomingLayoffs.map(item => ({
            company: cleanCompanyName(item.company),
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
            company: cleanCompanyName(item.company),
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
            currentLayoffs: currentLayoffs,
            industryBreakdown: industryBreakdown,
            monthlyTrends: monthlyTrends,
            topCompanies: topCompanies,
            lastUpdated: new Date().toISOString()
        };
        
        // Write to JSON file
        fs.writeFileSync('CA.json', JSON.stringify(result, null, 2));
        
        console.log('✅ CA data processed successfully!');
        console.log(`📊 Total layoffs: ${totalLayoffs.toLocaleString()}`);
        console.log(`📅 Upcoming layoffs: ${upcomingLayoffs.length}`);
        console.log(`📈 Recent layoffs: ${recentLayoffs.length}`);
        console.log(`🏢 Top industries: ${Object.keys(industryBreakdown).slice(0, 5).join(', ')}`);
        
        return result;
        
    } catch (error) {
        console.error('❌ Error processing CA data:', error);
        throw error;
    }
}

// Run the scraper
if (require.main === module) {
    processCAData();
}

module.exports = { processCAData };
