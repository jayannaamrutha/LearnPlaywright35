import {test, expect} from "@playwright/test"
import { loginPage } from "../pages/loginpage.po"
import { dashBoardPage } from "../pages/dashboardpage.po"
import {buzzpage} from "../pages/buzzpage.po"

let login
let dashboard 
let buzz

test.beforeEach(async ({page}) =>{

    login = new loginPage(page)
    dashboard = new dashBoardPage(page)


     await login.launchApp()
    await login.isLogoDisplayed()
    await login.loginwithcreds(process.env.APP_USERNAME, process.env.APP_PASSWORD)
    await dashboard.openbuzzModule()
    await createpost.openbuzzPage()

})


test("Verify create post in buzz ", async () =>{
    await buzz.createPost(data.message)
    await buzz.verifyPost(data.message)

})