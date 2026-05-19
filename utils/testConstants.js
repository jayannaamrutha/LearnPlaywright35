/**
 * Test Constants
 * Centralized constants used across test data and test cases
 */

// ===== URL Constants =====
const URLS = {
    ORANGEHRM: 'https://opensource-demo.orangehrmlive.com',
    ORANGEHRM_LOGIN: 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
    ORANGEHRM_DASHBOARD: 'https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index',
    DEMOQA: 'https://demoqa.com',
    SAUCEDEMO: 'https://www.saucedemo.com'
};

// ===== Credentials Constants =====
const CREDENTIALS = {
    ORANGEHRM_ADMIN: {
        username: 'Admin',
        password: 'admin123'
    },
    ORANGEHRM_ESS: {
        username: 'service.account',
        password: 'Password@123'
    },
    SAUCEDEMO_VALID: {
        username: 'standard_user',
        password: 'secret_sauce'
    },
    SAUCEDEMO_INVALID: {
        username: 'invalid_user',
        password: 'invalid_password'
    }
};

// ===== Timeout Constants (in milliseconds) =====
const TIMEOUTS = {
    SHORT: 3000,
    MEDIUM: 5000,
    LONG: 10000,
    EXTRA_LONG: 15000,
    WAIT_FOR_ELEMENT: 5000,
    WAIT_FOR_NAVIGATION: 10000,
    WAIT_FOR_NETWORK: 8000
};

// ===== Gender Options =====
const GENDER = {
    MALE: 'Male',
    FEMALE: 'Female',
    OTHER: 'Other'
};

// ===== Employment Status =====
const EMPLOYMENT_STATUS = [
    'Freelance',
    'Full-Time',
    'Part-Time',
    'Intern',
    'Consultant',
    'Temporary'
];

// ===== Job Titles =====
const JOB_TITLES = [
    'Software Engineer',
    'QA Tester',
    'Project Manager',
    'Business Analyst',
    'DevOps Engineer',
    'Data Analyst',
    'UI/UX Designer',
    'Scrum Master'
];

// ===== Departments =====
const DEPARTMENTS = [
    'Engineering',
    'Quality Assurance',
    'Product Management',
    'Sales',
    'Marketing',
    'Human Resources',
    'Finance',
    'Operations'
];

// ===== Countries =====
const COUNTRIES = {
    USA: 'United States',
    UK: 'United Kingdom',
    CANADA: 'Canada',
    AUSTRALIA: 'Australia',
    INDIA: 'India',
    GERMANY: 'Germany',
    FRANCE: 'France',
    JAPAN: 'Japan'
};

// ===== US States =====
const US_STATES = [
    'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
    'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
    'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
    'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
    'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'
];

// ===== Test Data Paths =====
const TEST_DATA_PATHS = {
    ADDEMPLOYEE: './Test_Data/addemployee.json',
    LOGIN: './Test_Data/login.json',
    TEXTBOX: './Test_Data/textbox.json',
    ORANGEHRM_ADDEMPLOYEE: './LearnPlaywrightB35/testdata/addemployee.json',
    ORANGEHRM_LOGIN: './LearnPlaywrightB35/testdata/login.json',
    REPORT_DIRECTORY: './test-results',
    SCREENSHOT_DIRECTORY: './screenshots',
    TRACE_DIRECTORY: './traces'
};

// ===== Validation Patterns =====
const PATTERNS = {
    EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    PHONE: /^[0-9]{10}$/,
    ZIP_CODE: /^\d{5}(-\d{4})?$/,
    EMPLOYEE_ID: /^\d{6}$/,
    DATE: /^\d{4}-\d{2}-\d{2}$/,
    PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
    USERNAME: /^[a-zA-Z0-9_]{3,20}$/
};

// ===== HTTP Status Codes =====
const HTTP_STATUS = {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    SERVER_ERROR: 500
};

// ===== Common Test Data Values =====
const TEST_DATA_VALUES = {
    VALID_EMAIL: 'testuser@example.com',
    VALID_PHONE: '5551234567',
    VALID_ZIP_CODE: '12345',
    VALID_EMPLOYEE_ID: '123456',
    VALID_PASSWORD: 'TestPass@123',
    INVALID_EMAIL: 'invalid-email',
    INVALID_PHONE: '12345',
    INVALID_ZIP_CODE: '120',
    EMPTY_STRING: '',
    SPACE_STRING: '   ',
    NULL_VALUE: null,
    UNDEFINED_VALUE: undefined
};

// ===== Error Messages =====
const ERROR_MESSAGES = {
    REQUIRED_FIELD: 'This field is required',
    INVALID_EMAIL: 'Please enter a valid email',
    INVALID_PHONE: 'Please enter a valid phone number',
    INVALID_ZIP: 'Please enter a valid zip code',
    INVALID_DATE: 'Please enter a valid date',
    PASSWORD_WEAK: 'Password must be at least 8 characters',
    LOGIN_FAILED: 'Invalid username or password',
    UNAUTHORIZED: 'You are not authorized to access this resource',
    SERVER_ERROR: 'An error occurred on the server'
};

// ===== Selector Patterns (Common XPath/CSS) =====
const SELECTORS = {
    INPUT_FIELD: (placeholder) => `input[placeholder="${placeholder}"]`,
    BUTTON_BY_TEXT: (text) => `button:has-text("${text}")`,
    LINK_BY_TEXT: (text) => `a:has-text("${text}")`,
    LABEL_BY_TEXT: (text) => `label:has-text("${text}")`,
    ERROR_MESSAGE: '.error-message, .error, [role="alert"]',
    SUCCESS_MESSAGE: '.success-message, .success, .alert-success'
};

module.exports = {
    URLS,
    CREDENTIALS,
    TIMEOUTS,
    GENDER,
    EMPLOYMENT_STATUS,
    JOB_TITLES,
    DEPARTMENTS,
    COUNTRIES,
    US_STATES,
    TEST_DATA_PATHS,
    PATTERNS,
    HTTP_STATUS,
    TEST_DATA_VALUES,
    ERROR_MESSAGES,
    SELECTORS
};
