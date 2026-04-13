import {test , expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
test('Verify User can Add Work Shift', async ({ page }) => {
    
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.waitForTimeout(4000)
    await page.locator('input[name="username"]').fill('Admin');
    await page.locator('input[name="password"]').fill('admin123');
    await page.locator('button[type="submit"]').click();
    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index')
    await page.locator("(//li[@class='oxd-main-menu-item-wrapper']//a)[1]").click()
    await page.locator("//span[normalize-space(text())='Job']").click()
    await page.locator("//a[normalize-space(text())='Work Shifts']").click()
    await page.locator("//button[contains(.,'Add')]").click()
    //Wait until the Shift Name input field is visible before performing any action
    await page.locator("(//label[text()='Shift Name']/following::input)[1]").waitFor();
    await page.getByPlaceholder('hh:mm').first().fill('09:00')
    await page.getByPlaceholder('hh:mm').nth(1).fill('05:00')
    //await page.locator("//label[normalize-space(text())='Assigned Employees']/following::input)[1]").fill('Admin')
    await page.locator("//button[@type='submit']").click()
    await expect(page.locator("body")).toBeVisible();







   
})