/**
 * Test Data Builder Utilities
 * Provides builder pattern for creating test data objects
 */

const { generateEmployeeData, generateLoginCredentials, generateAddressData } = require('./dataGenerator');

/**
 * Employee Data Builder
 * Allows creating employee objects with custom values
 */
class EmployeeBuilder {
    constructor() {
        this.data = generateEmployeeData();
    }

    /**
     * Set first name
     */
    withFirstName(firstName) {
        this.data.firstName = firstName;
        return this;
    }

    /**
     * Set last name
     */
    withLastName(lastName) {
        this.data.lastName = lastName;
        return this;
    }

    /**
     * Set employee ID
     */
    withEmployeeId(employeeId) {
        this.data.employeeId = employeeId;
        return this;
    }

    /**
     * Set email
     */
    withEmail(email) {
        this.data.email = email;
        return this;
    }

    /**
     * Set phone number
     */
    withPhoneNumber(phoneNumber) {
        this.data.phoneNumber = phoneNumber;
        return this;
    }

    /**
     * Set date of birth
     */
    withDateOfBirth(dateOfBirth) {
        this.data.dateOfBirth = dateOfBirth;
        return this;
    }

    /**
     * Set gender
     */
    withGender(gender) {
        this.data.gender = gender;
        return this;
    }

    /**
     * Set position
     */
    withPosition(position) {
        this.data.position = position;
        return this;
    }

    /**
     * Set multiple fields at once
     */
    withData(data) {
        this.data = { ...this.data, ...data };
        return this;
    }

    /**
     * Build and return the employee object
     */
    build() {
        return { ...this.data };
    }
}

/**
 * Login Data Builder
 */
class LoginBuilder {
    constructor() {
        this.data = generateLoginCredentials();
    }

    /**
     * Set username
     */
    withUsername(username) {
        this.data.username = username;
        return this;
    }

    /**
     * Set password
     */
    withPassword(password) {
        this.data.password = password;
        return this;
    }

    /**
     * Set email
     */
    withEmail(email) {
        this.data.email = email;
        return this;
    }

    /**
     * Build and return the login object
     */
    build() {
        return { ...this.data };
    }
}

/**
 * Address Data Builder
 */
class AddressBuilder {
    constructor() {
        this.data = generateAddressData();
    }

    /**
     * Set street
     */
    withStreet(street) {
        this.data.street = street;
        return this;
    }

    /**
     * Set city
     */
    withCity(city) {
        this.data.city = city;
        return this;
    }

    /**
     * Set state
     */
    withState(state) {
        this.data.state = state;
        return this;
    }

    /**
     * Set zip code
     */
    withZipCode(zipCode) {
        this.data.zipCode = zipCode;
        return this;
    }

    /**
     * Set country
     */
    withCountry(country) {
        this.data.country = country;
        return this;
    }

    /**
     * Build and return the address object
     */
    build() {
        return { ...this.data };
    }
}

/**
 * Form Data Builder
 * Generic builder for form data
 */
class FormDataBuilder {
    constructor(initialData = {}) {
        this.data = { ...initialData };
    }

    /**
     * Add a field to the form
     */
    addField(fieldName, fieldValue) {
        this.data[fieldName] = fieldValue;
        return this;
    }

    /**
     * Add multiple fields
     */
    addFields(fields) {
        this.data = { ...this.data, ...fields };
        return this;
    }

    /**
     * Remove a field
     */
    removeField(fieldName) {
        delete this.data[fieldName];
        return this;
    }

    /**
     * Clear all fields
     */
    clear() {
        this.data = {};
        return this;
    }

    /**
     * Build and return the form data
     */
    build() {
        return { ...this.data };
    }

    /**
     * Build and return as filled form string (key=value pairs)
     */
    buildAsString(separator = '&') {
        return Object.entries(this.data)
            .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
            .join(separator);
    }
}

/**
 * Test Suite Data Builder
 * Creates multiple test data objects for batch testing
 */
class TestSuiteBuilder {
    constructor() {
        this.testCases = [];
    }

    /**
     * Add a test case
     */
    addTestCase(testName, testData) {
        this.testCases.push({
            name: testName,
            data: testData
        });
        return this;
    }

    /**
     * Add multiple test cases
     */
    addTestCases(testCases) {
        this.testCases.push(...testCases);
        return this;
    }

    /**
     * Get test case by name
     */
    getTestCase(testName) {
        return this.testCases.find(tc => tc.name === testName);
    }

    /**
     * Get all test cases
     */
    build() {
        return [...this.testCases];
    }

    /**
     * Get number of test cases
     */
    size() {
        return this.testCases.length;
    }

    /**
     * Clear all test cases
     */
    clear() {
        this.testCases = [];
        return this;
    }
}

module.exports = {
    EmployeeBuilder,
    LoginBuilder,
    AddressBuilder,
    FormDataBuilder,
    TestSuiteBuilder
};
