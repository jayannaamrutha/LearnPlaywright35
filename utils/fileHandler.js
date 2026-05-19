/**
 * File Handler Utilities
 * Provides functions to read and write test data files
 */

const fs = require('fs');
const path = require('path');

/**
 * Read JSON file
 * @param {string} filePath - Path to JSON file
 * @returns {object} Parsed JSON data
 */
function readJsonFile(filePath) {
    try {
        if (!fs.existsSync(filePath)) {
            throw new Error(`File not found: ${filePath}`);
        }
        const fileContent = fs.readFileSync(filePath, 'utf8');
        return JSON.parse(fileContent);
    } catch (error) {
        console.error(`Error reading JSON file: ${error.message}`);
        throw error;
    }
}

/**
 * Write JSON file
 * @param {string} filePath - Path to JSON file
 * @param {object} data - Data to write
 * @param {boolean} pretty - Format output with indentation
 */
function writeJsonFile(filePath, data, pretty = true) {
    try {
        const directory = path.dirname(filePath);
        if (!fs.existsSync(directory)) {
            fs.mkdirSync(directory, { recursive: true });
        }
        const jsonString = pretty ? JSON.stringify(data, null, 2) : JSON.stringify(data);
        fs.writeFileSync(filePath, jsonString, 'utf8');
        console.log(`File written successfully: ${filePath}`);
    } catch (error) {
        console.error(`Error writing JSON file: ${error.message}`);
        throw error;
    }
}

/**
 * Append data to JSON file (if file contains array)
 * @param {string} filePath - Path to JSON file
 * @param {object} data - Data to append
 */
function appendToJsonFile(filePath, data) {
    try {
        let existingData = [];
        if (fs.existsSync(filePath)) {
            existingData = readJsonFile(filePath);
        }
        if (!Array.isArray(existingData)) {
            throw new Error('File must contain a JSON array to append data');
        }
        existingData.push(data);
        writeJsonFile(filePath, existingData);
    } catch (error) {
        console.error(`Error appending to JSON file: ${error.message}`);
        throw error;
    }
}

/**
 * Read CSV file and convert to array of objects
 * @param {string} filePath - Path to CSV file
 * @returns {array} Array of objects
 */
function readCsvFile(filePath) {
    try {
        if (!fs.existsSync(filePath)) {
            throw new Error(`File not found: ${filePath}`);
        }
        const fileContent = fs.readFileSync(filePath, 'utf8');
        const lines = fileContent.trim().split('\n');
        if (lines.length === 0) return [];
        
        const headers = lines[0].split(',').map(h => h.trim());
        const data = lines.slice(1).map(line => {
            const values = line.split(',').map(v => v.trim());
            const obj = {};
            headers.forEach((header, index) => {
                obj[header] = values[index];
            });
            return obj;
        });
        return data;
    } catch (error) {
        console.error(`Error reading CSV file: ${error.message}`);
        throw error;
    }
}

/**
 * Write data to CSV file
 * @param {string} filePath - Path to CSV file
 * @param {array} data - Array of objects to write
 */
function writeCsvFile(filePath, data) {
    try {
        if (data.length === 0) {
            throw new Error('Data array cannot be empty');
        }
        const directory = path.dirname(filePath);
        if (!fs.existsSync(directory)) {
            fs.mkdirSync(directory, { recursive: true });
        }
        
        const headers = Object.keys(data[0]);
        const csvHeader = headers.join(',');
        const csvRows = data.map(row => {
            return headers.map(header => {
                const value = row[header] || '';
                return `"${value}"`;
            }).join(',');
        });
        
        const csvContent = [csvHeader, ...csvRows].join('\n');
        fs.writeFileSync(filePath, csvContent, 'utf8');
        console.log(`CSV file written successfully: ${filePath}`);
    } catch (error) {
        console.error(`Error writing CSV file: ${error.message}`);
        throw error;
    }
}

/**
 * Read text file
 * @param {string} filePath - Path to text file
 * @returns {string} File content
 */
function readTextFile(filePath) {
    try {
        if (!fs.existsSync(filePath)) {
            throw new Error(`File not found: ${filePath}`);
        }
        return fs.readFileSync(filePath, 'utf8');
    } catch (error) {
        console.error(`Error reading text file: ${error.message}`);
        throw error;
    }
}

/**
 * Write text file
 * @param {string} filePath - Path to text file
 * @param {string} content - Content to write
 */
function writeTextFile(filePath, content) {
    try {
        const directory = path.dirname(filePath);
        if (!fs.existsSync(directory)) {
            fs.mkdirSync(directory, { recursive: true });
        }
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Text file written successfully: ${filePath}`);
    } catch (error) {
        console.error(`Error writing text file: ${error.message}`);
        throw error;
    }
}

/**
 * Check if file exists
 * @param {string} filePath - Path to file
 * @returns {boolean} True if file exists
 */
function fileExists(filePath) {
    return fs.existsSync(filePath);
}

/**
 * Delete file
 * @param {string} filePath - Path to file to delete
 */
function deleteFile(filePath) {
    try {
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
            console.log(`File deleted successfully: ${filePath}`);
        } else {
            console.warn(`File not found: ${filePath}`);
        }
    } catch (error) {
        console.error(`Error deleting file: ${error.message}`);
        throw error;
    }
}

/**
 * Copy file
 * @param {string} sourceFilePath - Source file path
 * @param {string} destinationFilePath - Destination file path
 */
function copyFile(sourceFilePath, destinationFilePath) {
    try {
        if (!fs.existsSync(sourceFilePath)) {
            throw new Error(`Source file not found: ${sourceFilePath}`);
        }
        const directory = path.dirname(destinationFilePath);
        if (!fs.existsSync(directory)) {
            fs.mkdirSync(directory, { recursive: true });
        }
        fs.copyFileSync(sourceFilePath, destinationFilePath);
        console.log(`File copied successfully from ${sourceFilePath} to ${destinationFilePath}`);
    } catch (error) {
        console.error(`Error copying file: ${error.message}`);
        throw error;
    }
}

/**
 * Get file size in bytes
 * @param {string} filePath - Path to file
 * @returns {number} File size in bytes
 */
function getFileSize(filePath) {
    try {
        const stats = fs.statSync(filePath);
        return stats.size;
    } catch (error) {
        console.error(`Error getting file size: ${error.message}`);
        throw error;
    }
}

module.exports = {
    readJsonFile,
    writeJsonFile,
    appendToJsonFile,
    readCsvFile,
    writeCsvFile,
    readTextFile,
    writeTextFile,
    fileExists,
    deleteFile,
    copyFile,
    getFileSize
};
