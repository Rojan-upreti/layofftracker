// Data scraper for NY WARN notices
// This script processes the NY layoff data from the Excel file

const fs = require('fs');
const XLSX = require('xlsx');

// Helper function to parse dates
function parseDate(dateStr) {
    if (!dateStr) return null;
    
    // Handle different date formats
    if (dateStr instanceof Date) {
        return dateStr;
    }
    
    // Handle Excel serial numbers (days since 1900-01-01)
    if (typeof dateStr === 'number') {
        // Excel serial date conversion
        // Excel counts days since 1900-01-01, but has a bug where it treats 1900 as a leap year
        const excelEpoch = new Date(1900, 0, 1);
        const daysSinceEpoch = dateStr - 2; // Subtract 2 to account for Excel's leap year bug
        return new Date(excelEpoch.getTime() + daysSinceEpoch * 24 * 60 * 60 * 1000);
    }
    
    const cleanDate = dateStr.toString().replace(/[^\d\/\-]/g, '');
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

// Helper function to categorize layoffs
function categorizeLayoff(item) {
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Reset time to start of day for accurate comparison
    const yearStart = new Date('2025-01-01');
    const effectiveDate = parseDate(item.effectiveDate);
    
    let category = 'recent';
    let status = 'completed';
    
    if (effectiveDate) {
        // Reset time to start of day for accurate comparison
        const effectiveDateOnly = new Date(effectiveDate);
        effectiveDateOnly.setHours(0, 0, 0, 0);
        
        if (effectiveDateOnly > today) {
            category = 'upcoming';
            status = 'scheduled';
        } else if (effectiveDateOnly >= yearStart) {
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
        effectiveDate: effectiveDate,
        category: category,
        status: status,
        daysUntil: effectiveDate ? Math.ceil((effectiveDate - today) / (1000 * 60 * 60 * 24)) : null
    };
}

// Helper function to determine industry based on company name
function determineIndustry(companyName) {
    const name = companyName.toLowerCase();
    
    // Healthcare & Medical
    if (name.includes('health') || name.includes('medical') || name.includes('care') || 
        name.includes('hospital') || name.includes('clinic') || name.includes('doctor') ||
        name.includes('nursing') || name.includes('pharmacy') || name.includes('therapeutic') ||
        name.includes('wellness') || name.includes('rehabilitation') || name.includes('mental health') ||
        name.includes('docgo') || name.includes('guardian') || name.includes('abbott') ||
        name.includes('ipro') || name.includes('head start')) {
        return 'Healthcare';
    }
    
    // Technology & Software
    else if (name.includes('tech') || name.includes('software') || name.includes('digital') || 
             name.includes('data') || name.includes('computer') || name.includes('systems') ||
             name.includes('wireless') || name.includes('kore') || name.includes('integron') ||
             name.includes('plug power') || name.includes('ebay') || name.includes('technicolor') ||
             name.includes('quantumscape') || name.includes('battery') || name.includes('exel inc')) {
        return 'Technology';
    }
    
    // Retail & Consumer Goods
    else if (name.includes('retail') || name.includes('store') || name.includes('shop') || 
             name.includes('market') || name.includes('rite aid') || name.includes('frito-lay') ||
             name.includes('katz group') || name.includes('gvc') || name.includes('tomra') ||
             name.includes('f21 opco') || name.includes('forever 21') || name.includes('klēn space') ||
             name.includes('ferguson enterprises') || name.includes('philippe nyc')) {
        return 'Retail';
    }
    
    // Manufacturing & Industrial
    else if (name.includes('manufacturing') || name.includes('factory') || name.includes('production') || 
             name.includes('industrial') || name.includes('cascades') || name.includes('zumtobel') ||
             name.includes('lighting') || name.includes('recycling') || name.includes('plumbing') ||
             name.includes('pace plumbing') || name.includes('fellers') || name.includes('poly craft') ||
             name.includes('pinnacle thermal') || name.includes('waste harmonics')) {
        return 'Manufacturing';
    }
    
    // Financial Services
    else if (name.includes('finance') || name.includes('bank') || name.includes('investment') || 
             name.includes('capital') || name.includes('alliancebernstein') || name.includes('goldman') ||
             name.includes('sachs') || name.includes('morgan stanley') || name.includes('mercantile') ||
             name.includes('atria wealth') || name.includes('wealth solutions')) {
        return 'Financial Services';
    }
    
    // Food Service & Hospitality
    else if (name.includes('food') || name.includes('restaurant') || name.includes('catering') || 
             name.includes('dining') || name.includes('galaxy restaurants') || name.includes('restaurant associates') ||
             name.includes('aramark') || name.includes('barons cove') || name.includes('cape barons') ||
             name.includes('paradies') || name.includes('watermark retirement') || name.includes('otg management') ||
             name.includes('terminal') || name.includes('red clam')) {
        return 'Food Service';
    }
    
    // Security Services
    else if (name.includes('security') || name.includes('guard') || name.includes('protection') ||
             name.includes('mulligan security') || name.includes('securitech')) {
        return 'Security';
    }
    
    // Transportation & Logistics
    else if (name.includes('transport') || name.includes('logistics') || name.includes('shipping') || 
             name.includes('delivery') || name.includes('transit') || name.includes('revel transit') ||
             name.includes('landey ev') || name.includes('dispatch')) {
        return 'Transportation';
    }
    
    // Education & Training
    else if (name.includes('education') || name.includes('school') || name.includes('university') || 
             name.includes('college') || name.includes('training') || name.includes('career systems') ||
             name.includes('eedu') || name.includes('development institute') || name.includes('catapult learning') ||
             name.includes('maximus') || name.includes('arbor e&t')) {
        return 'Education';
    }
    
    // Media & Entertainment
    else if (name.includes('media') || name.includes('entertainment') || name.includes('broadcast') || 
             name.includes('news') || name.includes('paramount') || name.includes('sky projects') ||
             name.includes('rhubarb') || name.includes('creative services') || name.includes('nyp holdings') ||
             name.includes('tourbillon1')) {
        return 'Media & Entertainment';
    }
    
    // Real Estate & Property
    else if (name.includes('real estate') || name.includes('property') || name.includes('housing') ||
             name.includes('gc riverside') || name.includes('riverside')) {
        return 'Real Estate';
    }
    
    // Professional Services & Staffing
    else if (name.includes('consulting') || name.includes('services') || name.includes('staffing') || 
             name.includes('agency') || name.includes('boutique') || name.includes('adjustment bureau') ||
             name.includes('career systems') || name.includes('catholic guardian')) {
        return 'Professional Services';
    }
    
    // Energy & Utilities
    else if (name.includes('energy') || name.includes('power') || name.includes('utility') ||
             name.includes('plug power') || name.includes('upstate niagara')) {
        return 'Energy & Utilities';
    }
    
    // Non-Profit & Social Services
    else if (name.includes('catholic') || name.includes('guardian') || name.includes('community') ||
             name.includes('institute') || name.includes('house') || name.includes('abbott house') ||
             name.includes('the door') || name.includes('center of alternatives') || name.includes('aids vaccine') ||
             name.includes('international aids')) {
        return 'Non-Profit & Social Services';
    }
    
    // Construction & Engineering
    else if (name.includes('construction') || name.includes('engineering') || name.includes('building') ||
             name.includes('contractor') || name.includes('projects')) {
        return 'Construction & Engineering';
    }
    
    else {
        return 'Other';
    }
}

// Main function to process NY data
function processNYData() {
    try {
        // Read the Excel file
        const workbook = XLSX.readFile('nydata.xlsx');
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        
        // Convert to JSON
        const rawData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
        
        // The first row contains headers, so skip it
        const headers = rawData[0];
        const dataRows = rawData.slice(1);
        
        console.log('Headers:', headers);
        console.log('Total rows:', dataRows.length);
        
        // Process the data
        const processedData = dataRows.map((row, index) => {
            const [city, businessName, layoffDate, affectedWorkers] = row;
            
            return {
                company: businessName || 'Unknown Company',
                city: city || 'Unknown City',
                effectiveDate: layoffDate,
                workforceAffected: parseInt(affectedWorkers) || 0,
                industry: determineIndustry(businessName || ''),
                month: new Date(layoffDate).toLocaleString('default', { month: 'long' }),
                layoffRound: 1,
                totalRounds: 1
            };
        }).filter(item => item.company !== 'Unknown Company' && item.workforceAffected > 0);
        
        console.log('Processed data entries:', processedData.length);
        
        // Group by company to identify multiple rounds
        const companyGroups = {};
        processedData.forEach(item => {
            if (!companyGroups[item.company]) {
                companyGroups[item.company] = [];
            }
            companyGroups[item.company].push(item);
        });
        
        // Update layoff rounds for companies with multiple entries
        const finalData = [];
        Object.keys(companyGroups).forEach(company => {
            const entries = companyGroups[company];
            if (entries.length > 1) {
                // Sort by date
                entries.sort((a, b) => new Date(a.effectiveDate) - new Date(b.effectiveDate));
                
                entries.forEach((entry, index) => {
                    finalData.push({
                        ...entry,
                        layoffRound: index + 1,
                        totalRounds: entries.length
                    });
                });
            } else {
                finalData.push(entries[0]);
            }
        });
        
        // Categorize layoffs
        const categorizedData = finalData.map(categorizeLayoff);
        
        // Calculate totals
        const totalLayoffs = categorizedData.reduce((sum, item) => sum + item.workforceAffected, 0);
        
        // Group by industry
        const industryBreakdown = {};
        categorizedData.forEach(item => {
            if (!industryBreakdown[item.industry]) {
                industryBreakdown[item.industry] = { layoffs: 0, count: 0 };
            }
            industryBreakdown[item.industry].layoffs += item.workforceAffected;
            industryBreakdown[item.industry].count += 1;
        });
        
        // Convert to array and sort
        const industryData = Object.entries(industryBreakdown)
            .map(([name, data]) => ({
                name,
                layoffs: data.layoffs,
                percentage: Math.round((data.layoffs / totalLayoffs) * 100),
                count: data.count
            }))
            .sort((a, b) => b.layoffs - a.layoffs);
        
        // Group by month for trends
        const monthlyTrends = {};
        categorizedData.forEach(item => {
            if (item.effectiveDate) {
                const monthKey = item.effectiveDate.toISOString().substring(0, 7); // YYYY-MM
                if (!monthlyTrends[monthKey]) {
                    monthlyTrends[monthKey] = 0;
                }
                monthlyTrends[monthKey] += item.workforceAffected;
            }
        });
        
        // Separate upcoming and recent layoffs
        const upcomingLayoffs = categorizedData
            .filter(item => item.category === 'upcoming')
            .sort((a, b) => a.effectiveDate - b.effectiveDate);
        
        const recentLayoffs = categorizedData
            .filter(item => item.category === 'recent')
            .sort((a, b) => b.effectiveDate - a.effectiveDate);
        
        // Format for display
        const formattedRecentLayoffs = recentLayoffs.map(layoff => ({
            company: layoff.company,
            layoffs: layoff.workforceAffected,
            date: layoff.effectiveDate ? layoff.effectiveDate.toLocaleDateString() : 'TBD',
            description: `${layoff.workforceAffected} employees affected in ${layoff.city}`,
            industry: layoff.industry,
            status: layoff.status,
            daysUntil: layoff.daysUntil,
            layoffRound: layoff.layoffRound,
            totalRounds: layoff.totalRounds
        }));
        
        const formattedUpcomingLayoffs = upcomingLayoffs.map(layoff => ({
            company: layoff.company,
            layoffs: layoff.workforceAffected,
            date: layoff.effectiveDate ? layoff.effectiveDate.toLocaleDateString() : 'TBD',
            description: `${layoff.workforceAffected} employees affected in ${layoff.city}`,
            industry: layoff.industry,
            status: layoff.status,
            daysUntil: layoff.daysUntil,
            layoffRound: layoff.layoffRound,
            totalRounds: layoff.totalRounds
        }));
        
        // Top companies by layoffs
        const companyTotals = {};
        categorizedData.forEach(item => {
            if (!companyTotals[item.company]) {
                companyTotals[item.company] = {
                    layoffs: 0,
                    industry: item.industry,
                    city: item.city,
                    rounds: 0
                };
            }
            companyTotals[item.company].layoffs += item.workforceAffected;
            companyTotals[item.company].rounds = Math.max(companyTotals[item.company].rounds, item.totalRounds);
        });
        
        const topCompanies = Object.entries(companyTotals)
            .map(([name, data]) => ({
                name,
                layoffs: data.layoffs,
                industry: data.industry,
                city: data.city,
                rounds: data.rounds
            }))
            .sort((a, b) => b.layoffs - a.layoffs)
            .slice(0, 20);
        
        // Create the final JSON structure
        const nyData = {
            state: 'New York',
            stateCode: 'NY',
            totalLayoffs: totalLayoffs,
            totalCompanies: Object.keys(companyTotals).length,
            dataSource: 'NY WARN Notices',
            lastUpdated: new Date().toISOString(),
            industryBreakdown: industryData,
            monthlyTrends: monthlyTrends,
            upcomingLayoffs: formattedUpcomingLayoffs,
            recentLayoffs: formattedRecentLayoffs,
            topCompanies: topCompanies,
            rawData: categorizedData
        };
        
        // Write to JSON file
        fs.writeFileSync('NY.json', JSON.stringify(nyData, null, 2));
        
        console.log('\n=== NY DATA PROCESSING COMPLETE ===');
        console.log(`Total layoffs: ${totalLayoffs.toLocaleString()}`);
        console.log(`Total companies: ${Object.keys(companyTotals).length}`);
        console.log(`Upcoming layoffs: ${formattedUpcomingLayoffs.length}`);
        console.log(`Recent layoffs: ${formattedRecentLayoffs.length}`);
        console.log(`Industries: ${industryData.length}`);
        console.log('\nTop 5 industries:');
        industryData.slice(0, 5).forEach(industry => {
            console.log(`  ${industry.name}: ${industry.layoffs.toLocaleString()} (${industry.percentage}%)`);
        });
        console.log('\nTop 5 companies:');
        topCompanies.slice(0, 5).forEach(company => {
            console.log(`  ${company.name}: ${company.layoffs.toLocaleString()} layoffs`);
        });
        
        console.log('\nNY.json file created successfully!');
        
    } catch (error) {
        console.error('Error processing NY data:', error);
    }
}

// Run the processing
processNYData();
