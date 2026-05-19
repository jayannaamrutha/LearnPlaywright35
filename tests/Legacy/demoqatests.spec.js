import { test, expect } from '@playwright/test';
const data=["Amrutha J","amruthaj369@gmail.com", "Blr", "Agali"]

test('test', async ({ page }) => {
  await page.goto('https://demoqa.com/text-box');
  await page.getByRole('textbox', { name: 'Full Name' }).click();
  await page.getByRole('textbox', { name: 'Full Name' }).fill(data[0]);
  await page.getByRole('textbox', { name: 'name@example.com' }).click();
  await page.getByRole('textbox', { name: 'name@example.com' }).fill(data[1]);
  await page.getByRole('textbox', { name: 'Current Address' }).click();
  await page.getByRole('textbox', { name: 'Current Address' }).fill(data[2]);
  await page.locator('#permanentAddress').click();
  await page.locator('#permanentAddress').fill(data[3]);
  await page.getByRole('button', { name: 'Submit' }).click();
});