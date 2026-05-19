import { expect } from "@playwright/test";

export class AddPayGradePage {

    constructor(page) {

        this.page = page
        this.adminmenu=page.locator('//span[text()="Admin"]')
        this.jobmenu = page.locator("//span[text()='Job']")
        this.payGrademenu = page.locator("//a[text()='Pay Grades']")
        this.addButton = page.locator("//button[normalize-space()='Add']")
        this.nameInput = page.locator("//label[normalize-space()='Name']/following::input[1]")
        this.saveButton = page.locator("//button[@type='submit']")
        this.successMessage = page.locator("//div[contains(@class,'oxd-toast')]")
    }

    async openAddPayGrade(){
        await this.adminmenu.click()
        await this.jobmenu.click()
        await this.payGradeOption.click()
    }

    async clickAdd(){
        await this.addButton.click()
    }

    async EnterAddPayGradeName(){
        await this.nameInput.fill(name)
    }
    
    async clickSave(){
        await this.saveButton.click()
    }

    async PayGradeCreationSuccess() {
        await expect(this.successMessage).toBeVisible()
    }
}