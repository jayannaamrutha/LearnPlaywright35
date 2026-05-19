/**
 * Data Generator Utilities
 * Provides functions to generate random test data for various scenarios
 */

/**
 * Generate random string of specified length
 * @param {number} length - Length of the string
 * @returns {string} Random alphanumeric string
 */
function generateRandomString(length = 10) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

/**
 * Generate random email address
 * @param {string} domain - Email domain (default: testuser.com)
 * @returns {string} Random email
 */
function generateRandomEmail(domain = 'testuser.com') {
    const randomPart = generateRandomString(8);
    return `${randomPart}@${domain}`;
}

/**
 * Generate random phone number
 * @returns {string} Random 10-digit phone number
 */
function generateRandomPhoneNumber() {
    return Math.floor(Math.random() * 9000000000 + 1000000000).toString();
}

/**
 * Generate random employee ID
 * @returns {string} Random employee ID (6-digit number)
 */
function generateEmployeeId() {
    return Math.floor(Math.random() * 900000 + 100000).toString();
}

/**
 * Generate random first name from predefined list
 * @returns {string} Random first name
 */
function generateFirstName() {
    const firstNames = [
        'John', 'Jane', 'Michael', 'Emily', 'David', 'Sarah', 'Robert', 'Jessica',
        'James', 'Lisa', 'William', 'Mary', 'Richard', 'Patricia', 'Joseph', 'Barbara'
    ];
    return firstNames[Math.floor(Math.random() * firstNames.length)];
}

/**
 * Generate random last name from predefined list
 * @returns {string} Random last name
 */
function generateLastName() {
    const lastNames = [
        'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis',
        'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas'
    ];
    return lastNames[Math.floor(Math.random() * lastNames.length)];
}

/**
 * Generate random date between two dates
 * @param {Date} startDate - Start date
 * @param {Date} endDate - End date
 * @returns {string} Random date in YYYY-MM-DD format
 */
function generateRandomDate(startDate = new Date(1990, 0, 1), endDate = new Date()) {
    const randomTime = startDate.getTime() + Math.random() * (endDate.getTime() - startDate.getTime());
    const date = new Date(randomTime);
    return date.toISOString().split('T')[0];
}

/**
 * Generate random boolean
 * @returns {boolean} Random true or false
 */
function generateRandomBoolean() {
    return Math.random() < 0.5;
}

/**
 * Generate random number within range
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @returns {number} Random number between min and max
 */
function generateRandomNumber(min = 1, max = 100) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

/**
 * Generate complete employee data
 * @returns {object} Employee object with all required fields
 */
function generateEmployeeData() {
    return {
        firstName: generateFirstName(),
        lastName: generateLastName(),
        employeeId: generateEmployeeId(),
        email: generateRandomEmail(),
        phoneNumber: generateRandomPhoneNumber(),
        dateOfBirth: generateRandomDate(new Date(1970, 0, 1), new Date(2005, 0, 1)),
        gender: ['Male', 'Female', 'Other'][Math.floor(Math.random() * 3)],
        position: ['Manager', 'Developer', 'Tester', 'Designer', 'Analyst'][Math.floor(Math.random() * 5)]
    };
}

/**
 * Generate login credentials
 * @returns {object} Login object with username and password
 */
function generateLoginCredentials() {
    return {
        username: `user_${generateRandomString(5)}`,
        password: `Pass_${generateRandomString(8)}@123`,
        email: generateRandomEmail()
    };
}

/**
 * Generate address data
 * @returns {object} Address object with all required fields
 */
function generateAddressData() {
    const streets = ['Main St', 'Elm St', 'Oak Ave', 'Maple Dr', 'Pine Rd', 'Cedar Ln'];
    const cities = ['Springfield', 'Portland', 'Denver', 'Austin', 'Boston', 'Seattle'];
    const states = ['CA', 'TX', 'NY', 'FL', 'IL', 'PA'];
    
    return {
        street: `${generateRandomNumber(1, 999)} ${streets[Math.floor(Math.random() * streets.length)]}`,
        city: cities[Math.floor(Math.random() * cities.length)],
        state: states[Math.floor(Math.random() * states.length)],
        zipCode: generateRandomNumber(10000, 99999).toString(),
        country: 'United States'
    };
}

/**
 * Generate job title data
 * @returns {object} Job title object
 */
function generateJobTitleData() {
    return {
        jobTitle: `Job_${generateRandomString(6)}`,
        description: `This is a test job title for ${generateRandomString(4)}`,
        status: 'Active'
    };
}

/**
 * Generate batch of employee data
 * @param {number} count - Number of employees to generate
 * @returns {array} Array of employee objects
 */
function generateEmployeeBatch(count = 5) {
    const employees = [];
    for (let i = 0; i < count; i++) {
        employees.push(generateEmployeeData());
    }
    return employees;
}

module.exports = {
    generateRandomString,
    generateRandomEmail,
    generateRandomPhoneNumber,
    generateEmployeeId,
    generateFirstName,
    generateLastName,
    generateRandomDate,
    generateRandomBoolean,
    generateRandomNumber,
    generateEmployeeData,
    generateLoginCredentials,
    generateAddressData,
    generateJobTitleData,
    generateEmployeeBatch
};
