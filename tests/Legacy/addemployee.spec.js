import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
test('Verify User can add employee', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    const personalDetails=page.locator("//a[text()='Personal Details']")
    await page.locator("input[name='username']").fill('Admin')
    await page.locator("input[name='password']").fill('admin123')
    await page.locator("button[type='submit']").click()
    await page.waitForTimeout(3000)
    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index')
    await page.locator("(//li[@class='oxd-main-menu-item-wrapper']//a)[2]").click()
    await page.locator("//a[normalize-space(text())='Add Employee']").click()
    await page.locator("//input[@placeholder='First Name']").fill('Amrutha')
    await page.locator("//input[@placeholder='Last Name']").fill('J')
    await page.locator("(//label[normalize-space(text())='Employee Id']/following::input)[1]").fill(faker.string.alphanumeric(5))
    await page.locator("//button[@type='submit']").click()
    await page.waitForLoadState('networkidle')
    await expect(personalDetails).toBeVisible()
})