import {test , expect } from '@playwright/test';
test('Get all menuitems', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await page.locator("//input[@name='username']").fill('Admin')
    await page.locator("//input[@type='password']").fill('admin123')
    await page.locator("//button[@type='submit']").click()
    await page.waitForTimeout(3000)

    const menuitems=await page.locator('//a[@class="oxd-main-menu-item"]').allTextContents()
    console.log(menuitems)

}) 