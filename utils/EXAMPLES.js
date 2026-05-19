/**
 * EXAMPLES - Utility Functions Usage
 * Real-world examples of how to use the utility functions in your tests
 */

// ============================================================================
// EXAMPLE 1: Generate Random Employee Data
// ============================================================================

const dataGenerator = require('./dataGenerator');

function example1_GenerateEmployee() {
    console.log('\n--- Example 1: Generate Employee Data ---');
    
    // Single employee
    const employee = dataGenerator.generateEmployeeData();
    console.log('Generated Employee:', employee);
    
    // Multiple employees
    const employees = dataGenerator.generateEmployeeBatch(5);
    console.log('Generated 5 Employees:', employees);
}

// ============================================================================
// EXAMPLE 2: Validate Test Data
// ============================================================================

const dataValidator = require('./dataValidator');

function example2_ValidateData() {
    console.log('\n--- Example 2: Validate Test Data ---');
    
    const employee = dataGenerator.generateEmployeeData();
    const validation = dataValidator.validateEmployeeData(employee);
    
    console.log('Validation Result:', validation);
    
    if (validation.valid) {
        console.log('✓ Employee data is valid');
    } else {
        console.log('✗ Validation errors:', validation.errors);
    }
}

// ============================================================================
// EXAMPLE 3: Save Generated Data to File
// ============================================================================

const fileHandler = require('./fileHandler');

function example3_SaveToFile() {
    console.log('\n--- Example 3: Save Generated Data to File ---');
    
    // Generate employees
    const employees = dataGenerator.generateEmployeeBatch(10);
    
    // Save to JSON file
    const filePath = './Test_Data/generated_employees.json';
    fileHandler.writeJsonFile(filePath, employees);
    
    console.log('✓ Saved 10 employees to:', filePath);
    
    // Read back the file
    const readData = fileHandler.readJsonFile(filePath);
    console.log('✓ Read back', readData.length, 'employees');
}

// ============================================================================
// EXAMPLE 4: Use Builder Pattern for Complex Objects
// ============================================================================

const { EmployeeBuilder, LoginBuilder, AddressBuilder } = require('./testDataBuilder');

function example4_BuilderPattern() {
    console.log('\n--- Example 4: Builder Pattern ---');
    
    // Build employee with specific data
    const employee = new EmployeeBuilder()
        .withFirstName('John')
        .withLastName('Doe')
        .withEmail('john.doe@company.com')
        .withPhoneNumber('5551234567')
        .withPosition('Senior Manager')
        .withGender('Male')
        .build();
    
    console.log('Built Employee:', employee);
    
    // Build login credentials
    const login = new LoginBuilder()
        .withUsername('johndoe')
        .withPassword('SecurePassword@123')
        .withEmail('john.doe@company.com')
        .build();
    
    console.log('Built Login:', login);
    
    // Build address
    const address = new AddressBuilder()
        .withStreet('123 Business Ave')
        .withCity('New York')
        .withState('NY')
        .withZipCode('10001')
        .withCountry('United States')
        .build();
    
    console.log('Built Address:', address);
}

// ============================================================================
// EXAMPLE 5: Use Constants Throughout Tests
// ============================================================================

const { CREDENTIALS, URLS, TIMEOUTS, JOB_TITLES, DEPARTMENTS } = require('./testConstants');

function example5_Constants() {
    console.log('\n--- Example 5: Using Constants ---');
    
    console.log('Login URL:', URLS.ORANGEHRM_LOGIN);
    console.log('Admin Credentials:', CREDENTIALS.ORANGEHRM_ADMIN);
    console.log('Medium Timeout:', TIMEOUTS.MEDIUM, 'ms');
    console.log('Available Job Titles:', JOB_TITLES);
    console.log('Available Departments:', DEPARTMENTS);
}

// ============================================================================
// EXAMPLE 6: Date and Time Operations
// ============================================================================

const dateHelper = require('./dateTimeHelper');

function example6_DateOperations() {
    console.log('\n--- Example 6: Date and Time Operations ---');
    
    // Get current date
    const today = dateHelper.getCurrentDate();
    console.log('Today:', today);
    
    // Add days
    const nextWeek = dateHelper.addDaysToDate(today, 7);
    console.log('Next week:', nextWeek);
    
    // Get birth date for age
    const birthDate25 = dateHelper.getBirthDateForAge(25);
    console.log('Birth date for age 25:', birthDate25);
    console.log('Age calculated back:', dateHelper.calculateAge(birthDate25), 'years');
    
    // Format date
    const formatted = dateHelper.formatDate(today, 'DD/MM/YYYY');
    console.log('Today formatted (DD/MM/YYYY):', formatted);
    
    // Check date properties
    console.log('Today is a weekend?', dateHelper.isWeekend(today));
    console.log('Day of week:', dateHelper.getDayOfWeek(today));
}

// ============================================================================
// EXAMPLE 7: Real Test Scenario - Adding Employee
// ============================================================================

async function example7_TestScenario() {
    console.log('\n--- Example 7: Real Test Scenario ---');
    console.log('This would be used in a Playwright test:\n');
    
    const code = `
        test('Add new employee with generated data', async ({ page }) => {
            // Setup
            const { generateEmployeeData, validateEmployeeData } = require('./utils/dataGenerator');
            const { CREDENTIALS, URLS, TIMEOUTS } = require('./utils/testConstants');
            const { saveTestData } = require('./utils/fileHandler');
            
            // Generate test data
            const employee = generateEmployeeData();
            const validation = require('./utils/dataValidator').validateEmployeeData(employee);
            
            // Verify data is valid before testing
            expect(validation.valid).toBeTruthy();
            
            // Navigate to login
            await page.goto(URLS.ORANGEHRM_LOGIN);
            
            // Login with admin credentials
            await page.fill('input[name="username"]', CREDENTIALS.ORANGEHRM_ADMIN.username);
            await page.fill('input[name="password"]', CREDENTIALS.ORANGEHRM_ADMIN.password);
            await page.click('button[type="submit"]');
            
            // Wait for dashboard
            await page.waitForURL(URLS.ORANGEHRM_DASHBOARD);
            
            // Navigate to Add Employee
            await page.click('(//li[@class="oxd-main-menu-item-wrapper"]//a)[2]');
            await page.click('//a[normalize-space(text())="Add Employee"]');
            
            // Fill employee data
            await page.fill('input[placeholder="First Name"]', employee.firstName);
            await page.fill('input[placeholder="Last Name"]', employee.lastName);
            await page.fill('input[placeholder="Employee Id"]', employee.employeeId);
            
            // Submit form
            await page.click('button[type="submit"]');
            
            // Verify success
            await expect(page.locator('//h6[normalize-space(text())="Personal Details"]')).toBeVisible();
            
            // Optionally save the test data used
            fileHandler.writeJsonFile('./Test_Data/last_employee_added.json', employee);
        });
    `;
    
    console.log(code);
}

// ============================================================================
// EXAMPLE 8: Data-Driven Testing with Multiple Test Cases
// ============================================================================

const { TestSuiteBuilder } = require('./testDataBuilder');

function example8_DataDrivenTesting() {
    console.log('\n--- Example 8: Data-Driven Testing ---');
    
    const suite = new TestSuiteBuilder()
        // Valid cases
        .addTestCase('Valid Employee - Manager', {
            firstName: 'Jane',
            lastName: 'Smith',
            position: 'Manager',
            email: 'jane.smith@company.com'
        })
        .addTestCase('Valid Employee - Developer', {
            firstName: 'Bob',
            lastName: 'Johnson',
            position: 'Developer',
            email: 'bob.johnson@company.com'
        })
        // Edge cases
        .addTestCase('Minimal Valid Data', {
            firstName: 'A',
            lastName: 'Z',
            position: 'Analyst',
            email: 'a.z@company.com'
        })
        // Invalid cases
        .addTestCase('Missing First Name', {
            firstName: '',
            lastName: 'Smith',
            position: 'Manager',
            email: 'test@company.com'
        })
        .build();
    
    console.log('Created test suite with', suite.length, 'test cases');
    suite.forEach((tc, index) => {
        console.log(`  ${index + 1}. ${tc.name}`);
    });
}

// ============================================================================
// EXAMPLE 9: Custom Data Generation Pattern
// ============================================================================

function example9_CustomGeneration() {
    console.log('\n--- Example 9: Custom Data Generation ---');
    
    const { generateFirstName, generateLastName, generateRandomEmail } = dataGenerator;
    const { FormDataBuilder } = require('./testDataBuilder');
    
    // Create custom employee form data
    const customForm = new FormDataBuilder()
        .addField('firstName', generateFirstName())
        .addField('lastName', generateLastName())
        .addField('email', generateRandomEmail('corporatemail.com'))
        .addField('phone', '555-0123')
        .addField('department', 'Engineering')
        .addField('startDate', dateHelper.getCurrentDate())
        .build();
    
    console.log('Custom Form Data:', customForm);
}

// ============================================================================
// EXAMPLE 10: CSV Data Import and Usage
// ============================================================================

function example10_CsvOperations() {
    console.log('\n--- Example 10: CSV Operations ---');
    
    const employees = dataGenerator.generateEmployeeBatch(5);
    
    // Convert to CSV format
    fileHandler.writeCsvFile('./Test_Data/employees_export.csv', employees);
    console.log('✓ Exported employees to CSV');
    
    // Read CSV back
    const importedData = fileHandler.readCsvFile('./Test_Data/employees_export.csv');
    console.log('✓ Imported', importedData.length, 'records from CSV');
}

// ============================================================================
// RUN ALL EXAMPLES
// ============================================================================

if (require.main === module) {
    example1_GenerateEmployee();
    example2_ValidateData();
    // example3_SaveToFile();  // Uncomment to actually write files
    example4_BuilderPattern();
    example5_Constants();
    example6_DateOperations();
    example7_TestScenario();
    example8_DataDrivenTesting();
    example9_CustomGeneration();
    example10_CsvOperations();
    
    console.log('\n✓ All examples completed!');
}

module.exports = {
    example1_GenerateEmployee,
    example2_ValidateData,
    example3_SaveToFile,
    example4_BuilderPattern,
    example5_Constants,
    example6_DateOperations,
    example7_TestScenario,
    example8_DataDrivenTesting,
    example9_CustomGeneration,
    example10_CsvOperations
};
