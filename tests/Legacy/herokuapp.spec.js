import { test, expect } from '@playwright/test';

test('Check disappearing elements with refresh', async ({ page }) => {

  await page.goto('https://the-internet.herokuapp.com/disappearing_elements')
 
  //locate gallery element and check if it is visible
  const gallery = await page.locator('text=Gallery').isVisible()
  //print a message if gallery is visible 
  console.log('Gallery is visible')
  //Used if else condition to check if gallery element is visible or not visible 
  if (gallery) {
    await page.locator('text=Gallery').click()
    await page.goto('https://the-internet.herokuapp.com/disappearing_elements')
    
  }
  else {
    console.log('Gallery is not visible, refreshing the page')
  }
  //Used for loop to refresh the page for 5 times to check if gallery element is visible or not
  for (let i = 0; i < 5; i++) {
    await page.reload()
  }
})































// import { test, expect } from '@playwright/test';

// test('Handle disappearing elements with refresh', async ({ page }) => {

//   await page.goto('https://the-internet.herokuapp.com/disappearing_elements');

//   // Locator for Gallery link
//   const gallery = page.locator('text=Gallery');

//   // Check if Gallery is visible
//   if (await gallery.isVisible()) {
//     console.log('Gallery is already visible');
//     await expect(gallery).toBeVisible();
//   } else {
//     console.log('Gallery not visible, refreshing page...');

//     // Refresh until Gallery appears
//     let found = false;

//     for (let i = 0; i < 5; i++) {
//       await page.reload();

//       if (await gallery.isVisible()) {
//         console.log('Gallery appeared after refresh');
//         await expect(gallery).toBeVisible();
//         found = true;
//         break;
//       }
//     }

//     if (!found) {
//       console.log('Gallery did not appear after retries');
//     }
//   }
// });