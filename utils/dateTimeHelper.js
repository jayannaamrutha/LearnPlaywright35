/**
 * DateTime Helper Utilities
 * Provides functions for date and time operations in test data
 */

/**
 * Get current date in YYYY-MM-DD format
 * @returns {string} Current date
 */
function getCurrentDate() {
    return new Date().toISOString().split('T')[0];
}

/**
 * Get current date and time in ISO format
 * @returns {string} Current date and time
 */
function getCurrentDateTime() {
    return new Date().toISOString();
}

/**
 * Get current time in HH:MM:SS format
 * @returns {string} Current time
 */
function getCurrentTime() {
    const now = new Date();
    return `${padZero(now.getHours())}:${padZero(now.getMinutes())}:${padZero(now.getSeconds())}`;
}

/**
 * Add days to a date
 * @param {Date|string} date - Starting date
 * @param {number} days - Number of days to add
 * @returns {string} Result date in YYYY-MM-DD format
 */
function addDaysToDate(date, days) {
    const d = new Date(date);
    d.setDate(d.getDate() + days);
    return d.toISOString().split('T')[0];
}

/**
 * Subtract days from a date
 * @param {Date|string} date - Starting date
 * @param {number} days - Number of days to subtract
 * @returns {string} Result date in YYYY-MM-DD format
 */
function subtractDaysFromDate(date, days) {
    return addDaysToDate(date, -days);
}

/**
 * Get date N months ago
 * @param {number} months - Number of months
 * @returns {string} Date in YYYY-MM-DD format
 */
function getDateMonthsAgo(months) {
    const d = new Date();
    d.setMonth(d.getMonth() - months);
    return d.toISOString().split('T')[0];
}

/**
 * Get date N months ahead
 * @param {number} months - Number of months
 * @returns {string} Date in YYYY-MM-DD format
 */
function getDateMonthsAhead(months) {
    const d = new Date();
    d.setMonth(d.getMonth() + months);
    return d.toISOString().split('T')[0];
}

/**
 * Get date N years ago
 * @param {number} years - Number of years
 * @returns {string} Date in YYYY-MM-DD format
 */
function getDateYearsAgo(years) {
    const d = new Date();
    d.setFullYear(d.getFullYear() - years);
    return d.toISOString().split('T')[0];
}

/**
 * Get first day of current month
 * @returns {string} Date in YYYY-MM-DD format
 */
function getFirstDayOfMonth() {
    const d = new Date();
    d.setDate(1);
    return d.toISOString().split('T')[0];
}

/**
 * Get last day of current month
 * @returns {string} Date in YYYY-MM-DD format
 */
function getLastDayOfMonth() {
    const d = new Date();
    d.setMonth(d.getMonth() + 1);
    d.setDate(0);
    return d.toISOString().split('T')[0];
}

/**
 * Convert date string to specific format
 * @param {string} dateString - Date string (YYYY-MM-DD)
 * @param {string} format - Target format (DD/MM/YYYY, MM/DD/YYYY, etc.)
 * @returns {string} Formatted date
 */
function formatDate(dateString, format = 'DD/MM/YYYY') {
    const [year, month, day] = dateString.split('-');
    
    const formatMap = {
        'DD/MM/YYYY': `${day}/${month}/${year}`,
        'MM/DD/YYYY': `${month}/${day}/${year}`,
        'YYYY/MM/DD': `${year}/${month}/${day}`,
        'DD-MM-YYYY': `${day}-${month}-${year}`,
        'MM-DD-YYYY': `${month}-${day}-${year}`,
        'YYYY-MM-DD': dateString,
        'DD MMM YYYY': formatMonthName(dateString, 'short'),
        'DD MMMM YYYY': formatMonthName(dateString, 'long')
    };
    
    return formatMap[format] || dateString;
}

/**
 * Format date with month name
 * @param {string} dateString - Date string (YYYY-MM-DD)
 * @param {string} monthType - 'short' or 'long'
 * @returns {string} Formatted date
 */
function formatMonthName(dateString, monthType = 'long') {
    const date = new Date(dateString);
    const day = padZero(date.getDate());
    const year = date.getFullYear();
    const monthIndex = date.getMonth();
    
    const shortMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const longMonths = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    
    const monthName = monthType === 'short' ? shortMonths[monthIndex] : longMonths[monthIndex];
    return `${day} ${monthName} ${year}`;
}

/**
 * Get day of week for a date
 * @param {string} dateString - Date string (YYYY-MM-DD)
 * @returns {string} Day name (Monday, Tuesday, etc.)
 */
function getDayOfWeek(dateString) {
    const date = new Date(dateString);
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days[date.getDay()];
}

/**
 * Calculate age from birth date
 * @param {string} birthDate - Birth date (YYYY-MM-DD)
 * @returns {number} Age in years
 */
function calculateAge(birthDate) {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        age--;
    }
    
    return age;
}

/**
 * Check if date is weekend
 * @param {string} dateString - Date string (YYYY-MM-DD)
 * @returns {boolean} True if date is Saturday or Sunday
 */
function isWeekend(dateString) {
    const date = new Date(dateString);
    const day = date.getDay();
    return day === 0 || day === 6;
}

/**
 * Check if date is today
 * @param {string} dateString - Date string (YYYY-MM-DD)
 * @returns {boolean} True if date is today
 */
function isToday(dateString) {
    return dateString === getCurrentDate();
}

/**
 * Check if date is in the past
 * @param {string} dateString - Date string (YYYY-MM-DD)
 * @returns {boolean} True if date is in the past
 */
function isDateInPast(dateString) {
    return new Date(dateString) < new Date();
}

/**
 * Check if date is in the future
 * @param {string} dateString - Date string (YYYY-MM-DD)
 * @returns {boolean} True if date is in the future
 */
function isDateInFuture(dateString) {
    return new Date(dateString) > new Date();
}

/**
 * Calculate days between two dates
 * @param {string} date1 - First date (YYYY-MM-DD)
 * @param {string} date2 - Second date (YYYY-MM-DD)
 * @returns {number} Number of days between dates
 */
function daysBetweenDates(date1, date2) {
    const d1 = new Date(date1);
    const d2 = new Date(date2);
    const diffTime = Math.abs(d2 - d1);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

/**
 * Get age-appropriate birth date
 * @param {number} targetAge - Target age
 * @returns {string} Birth date in YYYY-MM-DD format
 */
function getBirthDateForAge(targetAge) {
    const d = new Date();
    d.setFullYear(d.getFullYear() - targetAge);
    return d.toISOString().split('T')[0];
}

/**
 * Pad zero to single digit numbers
 * @private
 */
function padZero(num) {
    return String(num).padStart(2, '0');
}

module.exports = {
    getCurrentDate,
    getCurrentDateTime,
    getCurrentTime,
    addDaysToDate,
    subtractDaysFromDate,
    getDateMonthsAgo,
    getDateMonthsAhead,
    getDateYearsAgo,
    getFirstDayOfMonth,
    getLastDayOfMonth,
    formatDate,
    formatMonthName,
    getDayOfWeek,
    calculateAge,
    isWeekend,
    isToday,
    isDateInPast,
    isDateInFuture,
    daysBetweenDates,
    getBirthDateForAge
};
