import { expect } from "@playwright/test"

export class buzzpage {

    constructor(page) {
        this.page = page

        this.postInput = page.locator('//textarea[@placeholder="What\'s on your mind?"]')
        this.postBtn = page.locator('//button[@type="submit"]')
        this.latestPost = page.locator('(//div[contains(@class,"orangehrm-buzz-post-body")])[1]')
    }

    async createPost(message) {
        await this.postInput.waitFor({ state: 'visible' })
        await this.postInput.fill(message)
        await this.postBtn.click()
    }

    async verifyPost(message) {
        await expect(this.latestPost).toContainText(message)
    }
}