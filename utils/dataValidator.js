/**
 * Data Validator Utilities
 * Provides validation functions for test data
 */

/**
 * Check if email is valid
 * @param {string} email - Email to validate
 * @returns {boolean} True if email is valid
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Check if phone number is valid (US format)
 * @param {string} phone - Phone number to validate
 * @returns {boolean} True if phone number is valid
 */
function isValidPhoneNumber(phone) {
    const phoneRegex = /^[0-9]{10}$/;
    return phoneRegex.test(phone.replace(/\D/g, ''));
}

/**
 * Check if zip code is valid (US format)
 * @param {string} zipCode - Zip code to validate
 * @returns {boolean} True if zip code is valid
 */
function isValidZipCode(zipCode) {
    const zipRegex = /^\d{5}(-\d{4})?$/;
    return zipRegex.test(zipCode);
}

/**
 * Check if employee ID is valid
 * @param {string} employeeId - Employee ID to validate
 * @returns {boolean} True if employee ID is valid
 */
function isValidEmployeeId(employeeId) {
    return /^\d{6}$/.test(employeeId);
}

/**
 * Check if date is in valid format (YYYY-MM-DD)
 * @param {string} date - Date to validate
 * @returns {boolean} True if date is valid
 */
function isValidDate(date) {
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(date)) return false;
    const parsedDate = new Date(date);
    return !isNaN(parsedDate.getTime());
}

/**
 * Check if string is not empty
 * @param {string} str - String to validate
 * @returns {boolean} True if string is not empty
 */
function isNotEmpty(str) {
    return typeof str === 'string' && str.trim().length > 0;
}

/**
 * Check if object has all required fields
 * @param {object} obj - Object to validate
 * @param {array} requiredFields - Array of required field names
 * @returns {boolean} True if all required fields exist
 */
function hasRequiredFields(obj, requiredFields) {
    if (!obj || typeof obj !== 'object') return false;
    return requiredFields.every(field => field in obj && obj[field] !== null && obj[field] !== undefined);
}

/**
 * Validate employee data object
 * @param {object} employee - Employee object to validate
 * @returns {object} Validation result {valid: boolean, errors: array}
 */
function validateEmployeeData(employee) {
    const errors = [];
    
    if (!isNotEmpty(employee.firstName)) errors.push('First name is required');
    if (!isNotEmpty(employee.lastName)) errors.push('Last name is required');
    if (!isValidEmployeeId(employee.employeeId)) errors.push('Invalid employee ID format');
    if (!isValidEmail(employee.email)) errors.push('Invalid email format');
    if (!isValidPhoneNumber(employee.phoneNumber)) errors.push('Invalid phone number format');
    if (!isValidDate(employee.dateOfBirth)) errors.push('Invalid date of birth');
    
    return {
        valid: errors.length === 0,
        errors: errors
    };
}

/**
 * Validate login credentials
 * @param {object} credentials - Login object with username and password
 * @returns {object} Validation result {valid: boolean, errors: array}
 */
function validateLoginCredentials(credentials) {
    const errors = [];
    
    if (!isNotEmpty(credentials.username)) errors.push('Username is required');
    if (!isNotEmpty(credentials.password)) errors.push('Password is required');
    if (credentials.password && credentials.password.length < 6) {
        errors.push('Password must be at least 6 characters');
    }
    if (credentials.email && !isValidEmail(credentials.email)) {
        errors.push('Invalid email format');
    }
    
    return {
        valid: errors.length === 0,
        errors: errors
    };
}

/**
 * Validate address data
 * @param {object} address - Address object
 * @returns {object} Validation result {valid: boolean, errors: array}
 */
function validateAddressData(address) {
    const errors = [];
    
    if (!isNotEmpty(address.street)) errors.push('Street is required');
    if (!isNotEmpty(address.city)) errors.push('City is required');
    if (!isNotEmpty(address.state)) errors.push('State is required');
    if (!isValidZipCode(address.zipCode)) errors.push('Invalid zip code format');
    if (!isNotEmpty(address.country)) errors.push('Country is required');
    
    return {
        valid: errors.length === 0,
        errors: errors
    };
}

/**
 * Check if value is null or undefined
 * @param {any} value - Value to check
 * @returns {boolean} True if value is null or undefined
 */
function isNullOrUndefined(value) {
    return value === null || value === undefined;
}

/**
 * Check if value is within range
 * @param {number} value - Value to check
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @returns {boolean} True if value is within range
 */
function isInRange(value, min, max) {
    return !isNaN(value) && value >= min && value <= max;
}

module.exports = {
    isValidEmail,
    isValidPhoneNumber,
    isValidZipCode,
    isValidEmployeeId,
    isValidDate,
    isNotEmpty,
    hasRequiredFields,
    validateEmployeeData,
    validateLoginCredentials,
    validateAddressData,
    isNullOrUndefined,
    isInRange
};
