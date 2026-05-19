import { test, expect } from "@playwright/test";
import { loginPage } from "../pages/loginpage.po";
import { dashBoardPage } from "../pages/dashboardpage.po";
import { addPayGradePage } from "../pages/addPayGrade.po";

import data from "../Test_Data/addpaygrade.json";
import addPayGradedata from "../Test_Data/addpaygrade.json"


let login
let dashboard
let addPayGrade

test.beforeEach(async ({ page }) => {

    login = new loginPage(page)
    dashboard = new dashBoardPage(page)
    addPayGrade = new AddPayGradePage(page)

    await login.launchApp()
    await login.isLogoDisplayed()
    //await login.loginwithcreds(data.username, data.password)
    await login.loginwithcreds(process.env.APP_USERNAME, process.env.APP_PASSWORD)
    await dashboard.openAdminModule()
    // await PayGrade.openAddPayGradePage()
    await addPayGrade.openAddPayGradePage()

});

test("Verify Add PayGrade with Mandatory Details", async () => {

    await addPayGrade.enterMandatoryDetailsAndSave(data.name);
    await addPayGrade.PayGradeCreationSuccess();

})