/* ============================================================================
   TEST DATA UTILITIES - Complete Documentation
   ============================================================================ */

# Utils Folder - Test Data Utilities

A comprehensive collection of utility functions designed to facilitate test data creation, validation, and management for Playwright automation tests.

---

## 📁 Folder Structure

```
utils/
├── dataGenerator.js        # Generate random test data
├── dataValidator.js        # Validate test data format and values
├── fileHandler.js          # Read/write test data files (JSON, CSV, TXT)
├── testDataBuilder.js      # Builder pattern for creating test objects
├── testConstants.js        # Centralized test constants and configurations
├── dateTimeHelper.js       # Date/time utilities for test data
├── index.js               # Central export point
└── README.md              # This file
```

---

## 📦 Modules Overview

### 1. **dataGenerator.js**
Generates random test data for automation testing.

**Key Functions:**
- `generateRandomString(length)` - Random alphanumeric string
- `generateRandomEmail(domain)` - Random email address
- `generateEmployeeId()` - Random 6-digit employee ID
- `generateFirstName()` - Random first name
- `generateLastName()` - Random last name
- `generatePhoneNumber()` - Random phone number
- `generateRandomDate(startDate, endDate)` - Random date in range
- `generateEmployeeData()` - Complete employee object
- `generateLoginCredentials()` - Login object with username/password
- `generateAddressData()` - Complete address object
- `generateEmployeeBatch(count)` - Multiple employee records

**Usage Example:**
```javascript
const { generateEmployeeData, generateRandomEmail } = require('./utils/dataGenerator');

const employee = generateEmployeeData();
const email = generateRandomEmail('company.com');
const batch = require('./utils/dataGenerator').generateEmployeeBatch(5);
```

---

### 2. **dataValidator.js**
Validates test data to ensure correct format and values.

**Key Functions:**
- `isValidEmail(email)` - Email format validation
- `isValidPhoneNumber(phone)` - Phone number validation
- `isValidZipCode(zipCode)` - Zip code validation
- `isValidEmployeeId(employeeId)` - Employee ID validation
- `isValidDate(date)` - Date format validation (YYYY-MM-DD)
- `isNotEmpty(str)` - Check if string is not empty
- `hasRequiredFields(obj, requiredFields)` - Validate required fields exist
- `validateEmployeeData(employee)` - Validate complete employee object
- `validateLoginCredentials(credentials)` - Validate login data
- `validateAddressData(address)` - Validate address data
- `isInRange(value, min, max)` - Check if number is within range

**Usage Example:**
```javascript
const { validateEmployeeData, isValidEmail } = require('./utils/dataValidator');

const employee = generateEmployeeData();
const validation = validateEmployeeData(employee);
if (!validation.valid) {
    console.log('Errors:', validation.errors);
}

if (isValidEmail('test@example.com')) {
    // Process email
}
```

---

### 3. **fileHandler.js**
Handles reading and writing test data files.

**Key Functions:**
- `readJsonFile(filePath)` - Read JSON file
- `writeJsonFile(filePath, data, pretty)` - Write JSON file
- `appendToJsonFile(filePath, data)` - Append to JSON array
- `readCsvFile(filePath)` - Read CSV file
- `writeCsvFile(filePath, data)` - Write CSV file
- `readTextFile(filePath)` - Read text file
- `writeTextFile(filePath, content)` - Write text file
- `fileExists(filePath)` - Check if file exists
- `deleteFile(filePath)` - Delete file
- `copyFile(sourceFilePath, destinationFilePath)` - Copy file
- `getFileSize(filePath)` - Get file size

**Usage Example:**
```javascript
const fileHandler = require('./utils/fileHandler');

// Read test data
const testData = fileHandler.readJsonFile('./Test_Data/login.json');

// Write generated data
const employees = generateEmployeeBatch(10);
fileHandler.writeJsonFile('./Test_Data/employees.json', employees);

// Append to existing data
const newEmployee = generateEmployeeData();
fileHandler.appendToJsonFile('./Test_Data/employees.json', newEmployee);
```

---

### 4. **testDataBuilder.js**
Builder pattern classes for creating complex test objects fluently.

**Available Builders:**

#### **EmployeeBuilder**
```javascript
const { EmployeeBuilder } = require('./utils/testDataBuilder');

const employee = new EmployeeBuilder()
    .withFirstName('John')
    .withLastName('Doe')
    .withEmail('john@example.com')
    .withPosition('Manager')
    .build();
```

#### **LoginBuilder**
```javascript
const { LoginBuilder } = require('./utils/testDataBuilder');

const login = new LoginBuilder()
    .withUsername('testuser')
    .withPassword('SecurePass@123')
    .build();
```

#### **AddressBuilder**
```javascript
const { AddressBuilder } = require('./utils/testDataBuilder');

const address = new AddressBuilder()
    .withStreet('123 Main St')
    .withCity('Springfield')
    .withState('IL')
    .withZipCode('62701')
    .build();
```

#### **FormDataBuilder**
```javascript
const { FormDataBuilder } = require('./utils/testDataBuilder');

const formData = new FormDataBuilder()
    .addField('firstName', 'John')
    .addField('lastName', 'Doe')
    .addField('email', 'john@example.com')
    .build();
```

#### **TestSuiteBuilder**
```javascript
const { TestSuiteBuilder } = require('./utils/testDataBuilder');

const suite = new TestSuiteBuilder()
    .addTestCase('Valid Login', { username: 'admin', password: 'admin123' })
    .addTestCase('Invalid Login', { username: 'invalid', password: 'wrong' })
    .build();
```

---

### 5. **testConstants.js**
Centralized constants used throughout tests.

**Available Constants:**
- `URLS` - Application URLs
- `CREDENTIALS` - Pre-defined login credentials
- `TIMEOUTS` - Timeout values
- `GENDER` - Gender options
- `EMPLOYMENT_STATUS` - Employment types
- `JOB_TITLES` - Job titles list
- `DEPARTMENTS` - Department names
- `COUNTRIES` - Country list
- `US_STATES` - US state abbreviations
- `TEST_DATA_PATHS` - File paths for test data
- `PATTERNS` - Regex patterns for validation
- `HTTP_STATUS` - HTTP status codes
- `TEST_DATA_VALUES` - Common test values
- `ERROR_MESSAGES` - Error message constants
- `SELECTORS` - Element selector patterns

**Usage Example:**
```javascript
const { CREDENTIALS, TIMEOUTS, URLS } = require('./utils/testConstants');

await page.goto(URLS.ORANGEHRM_LOGIN);
await page.fill('input[name="username"]', CREDENTIALS.ORANGEHRM_ADMIN.username);
await page.waitForTimeout(TIMEOUTS.SHORT);
```

---

### 6. **dateTimeHelper.js**
Date and time utilities for test data creation.

**Key Functions:**
- `getCurrentDate()` - Today's date (YYYY-MM-DD)
- `getCurrentDateTime()` - Current date and time (ISO format)
- `getCurrentTime()` - Current time (HH:MM:SS)
- `addDaysToDate(date, days)` - Add days to a date
- `subtractDaysFromDate(date, days)` - Subtract days from a date
- `getDateMonthsAgo(months)` - Date from N months ago
- `getDateMonthsAhead(months)` - Date N months ahead
- `getDateYearsAgo(years)` - Date from N years ago
- `getFirstDayOfMonth()` - First day of current month
- `getLastDayOfMonth()` - Last day of current month
- `formatDate(dateString, format)` - Format date to specific pattern
- `getDayOfWeek(dateString)` - Get day name
- `calculateAge(birthDate)` - Calculate age from birth date
- `isWeekend(dateString)` - Check if date is weekend
- `daysBetweenDates(date1, date2)` - Days between two dates
- `getBirthDateForAge(targetAge)` - Get birth date for specific age

**Usage Example:**
```javascript
const dateHelper = require('./utils/dateTimeHelper');

const birthDate = dateHelper.getBirthDateForAge(30);
const futureDate = dateHelper.addDaysToDate(dateHelper.getCurrentDate(), 7);
const age = dateHelper.calculateAge(birthDate);
const formatted = dateHelper.formatDate('2024-04-13', 'DD/MM/YYYY');
```

---

## 🚀 Quick Start Examples

### Example 1: Generate and Validate Employee Data
```javascript
const { dataGenerator, dataValidator } = require('./utils');

const employee = dataGenerator.generateEmployeeData();
const validation = dataValidator.validateEmployeeData(employee);

if (validation.valid) {
    console.log('Employee data is valid:', employee);
} else {
    console.log('Validation errors:', validation.errors);
}
```

### Example 2: Create and Save Test Data
```javascript
const { dataGenerator, fileHandler } = require('./utils');

const employees = dataGenerator.generateEmployeeBatch(10);
fileHandler.writeJsonFile('./testdata/employees.json', employees);
```

### Example 3: Use Builder Pattern for Complex Objects
```javascript
const { EmployeeBuilder, AddressBuilder } = require('./utils').testDataBuilder;

const employee = new EmployeeBuilder()
    .withFirstName('Jane')
    .withLastName('Smith')
    .withEmail('jane@example.com')
    .build();

const address = new AddressBuilder()
    .withStreet('456 Oak Ave')
    .withCity('Portland')
    .withState('OR')
    .build();
```

### Example 4: Test Data with Dates
```javascript
const { dateTimeHelper, EmployeeBuilder } = require('./utils');

const employee = new EmployeeBuilder()
    .withDateOfBirth(dateTimeHelper.getBirthDateForAge(25))
    .build();

console.log('Age:', dateTimeHelper.calculateAge(employee.dateOfBirth));
```

### Example 5: Using Constants in Tests
```javascript
const { CREDENTIALS, URLS, TIMEOUTS } = require('./utils').testConstants;

test('Login with valid credentials', async ({ page }) => {
    await page.goto(URLS.ORANGEHRM_LOGIN);
    await page.fill('input[name="username"]', CREDENTIALS.ORANGEHRM_ADMIN.username);
    await page.fill('input[name="password"]', CREDENTIALS.ORANGEHRM_ADMIN.password);
    await page.click('button[type="submit"]');
    await page.waitForTimeout(TIMEOUTS.MEDIUM);
});
```

---

## 💡 Best Practices

1. **Use Constants**: Store URLs, credentials, and timeouts in `testConstants.js`
2. **Validate Early**: Always validate generated data using `dataValidator`
3. **Builder Pattern**: Use builders for complex objects instead of constructors
4. **File Management**: Use `fileHandler` for all file operations
5. **Date Handling**: Use `dateTimeHelper` for consistent date formatting
6. **Batch Generation**: Use `generateEmployeeBatch()` for multiple records
7. **Error Handling**: Wrap file operations in try-catch blocks

---

## 🔧 Integration with Tests

### Playwright Test Example:
```javascript
import { test, expect } from '@playwright/test';
const { dataGenerator, dataValidator, CREDENTIALS, URLS } = require('../utils');

test('Add Employee with generated data', async ({ page }) => {
    // Generate test data
    const employee = dataGenerator.generateEmployeeData();
    
    // Validate data
    const validation = dataValidator.validateEmployeeData(employee);
    expect(validation.valid).toBeTruthy();
    
    // Use in test
    await page.goto(URLS.ORANGEHRM_LOGIN);
    await page.fill('input[name="username"]', CREDENTIALS.ORANGEHRM_ADMIN.username);
    await page.fill('input[name="password"]', CREDENTIALS.ORANGEHRM_ADMIN.password);
    await page.click('button[type="submit"]');
    
    // Add employee with generated data
    await page.fill('input[placeholder="First Name"]', employee.firstName);
    await page.fill('input[placeholder="Last Name"]', employee.lastName);
});
```

---

## 📝 Notes

- All date functions use **YYYY-MM-DD** format by default
- Phone numbers are generated as 10-digit US format
- Zip codes are generated as 5-digit US format
- Employee IDs are generated as 6-digit numbers
- File handler supports JSON, CSV, and plain text files
- Builders use fluent interface pattern for method chaining

---

## 🤝 Support

For questions or improvements, refer to the individual module files which contain detailed JSDoc comments.
