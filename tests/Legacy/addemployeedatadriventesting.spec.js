import { test, expect } from '@playwright/test';
//import { faker } from '@faker-js/faker';
const addemployees = {
    emp1: { firstname: "Amrutha", lastname: "J", employeeId: '123456' },
    emp2: { firstname: "Anusha", lastname: "J", employeeId: '123457' },
    emp3: { firstname: "Akhila", lastname: "J", employeeId: '123458' },
    emp4: { firstname: "Hemanth", lastname: "P", employeeId: '123459' }
}
for (let i in addemployees) {
    test('Verify User can add employee' + i, async ({ page }) => {
        await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        const personalDetails=page.locator("//a[text()='Personal Details']")
        await page.locator("input[name='username']").fill('Admin')
        await page.locator("input[name='password']").fill('admin123')
        await page.locator("button[type='submit']").click()
        //await page.waitForTimeout(4000)
        await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index')
        await page.locator("(//li[@class='oxd-main-menu-item-wrapper']//a)[2]").click()
        await page.locator("//a[normalize-space(text())='Add Employee']").click()
        await page.locator("//input[@placeholder='First Name']").fill(addemployees[i].firstname)
        await page.locator("//input[@placeholder='Last Name']").fill(addemployees[i].lastname)
        await page.locator("(//label[normalize-space(text())='Employee Id']/following::input)[1]").fill(addemployees[i].employeeId)
        await page.locator("//button[@type='submit']").click()
        await expect(page.locator("//h6[normalize-space(text())='Personal Details']")).toBeVisible();
        await page.waitForLoadState('networkidle')
        await expect(personalDetails).toBeVisible()



    })
}















































//await page.waitForLoadState('networkidle')
//await expect(personalDetails).toBeVisible()
//const personalDetails=page.locator("//a[text()='Personal Details']")(This should be in line number12)
//})
//}