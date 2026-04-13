import {test , expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
test('Verify User can Add Employee', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.locator('input[name="username"]').fill('Admin');
    await page.locator('input[name="password"]').fill('admin123');
    await page.locator('button[type="submit"]').click();
    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index')
    await page.locator("(//li[@class='oxd-main-menu-item-wrapper']//a)[1]").click()
    await page.locator("//span[normalize-space(text())='Job']").click()
    await page.locator("//a[normalize-space(text())='Job Titles']").click()
    await page.locator("//button[contains(.,'Add')]").click()
    await page.locator("(//label[normalize-space(text())='Job Title']/following::input)[1]").fill(faker.person.jobTitle())
    await page.waitForTimeout(4000)
    await page.locator("//textarea[@placeholder='Type description here']").fill("Automation testing")
    await page.locator("//textarea[@placeholder='Add note']").fill("this is automation scripts")
    await page.locator("//button[@type='submit']").click()
    //await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewJobTitleList')


    

})