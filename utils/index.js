/**
 * Utils Index
 * Central export point for all utility modules
 */

// Export all modules
const dataGenerator = require('./dataGenerator');
const dataValidator = require('./dataValidator');
const fileHandler = require('./fileHandler');
const testDataBuilder = require('./testDataBuilder');
const testConstants = require('./testConstants');
const dateTimeHelper = require('./dateTimeHelper');

module.exports = {
    dataGenerator,
    dataValidator,
    fileHandler,
    testDataBuilder,
    testConstants,
    dateTimeHelper
};

// Export individual functions for convenience
module.exports.default = {
    // Data Generator
    ...dataGenerator,
    
    // Data Validator
    ...dataValidator,
    
    // File Handler
    ...fileHandler,
    
    // Test Constants
    ...testConstants,
    
    // DateTime Helper
    ...dateTimeHelper,
    
    // Test Data Builders
    ...testDataBuilder
};
