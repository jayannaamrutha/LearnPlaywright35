import { expect } from "@playwright/test"
export class dashBoardPage {

    constructor(page) {
        this.page = page;

        this.adminMenu = page.locator("//span[text()='Admin']");
        this.pimMenu = page.locator("//span[text()='PIM']");
    }

    async openAdminModule() {
        await this.adminMenu.click();
    }

    async openPIMModule() {
        await this.pimMenu.click();
    }
}
// export class dashBoardPage {


//     // constructor(page) {

//     //     this.page = page
//     //     this.PIMMenu = page.locator('//a[@href="/web/index.php/pim/viewPimModule"]')
//     //     this.adminMenu = page.locator('//a[@href="/web/index.php/admin/viewAdminModule"]')
       
//     // }

//     // async openPIMModule() {

//     //     await this.PIMMenu.click()
//     // }

//     // async openAdminModule(){
//     //     await this.openAdminModule()
//     // }

    
// }