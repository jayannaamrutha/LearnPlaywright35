import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demoqa.com/text-box');
  await page.getByRole('textbox', { name: 'Full Name' }).click();
  await page.getByRole('textbox', { name: 'Full Name' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Full Name' }).fill('A');
  await page.getByRole('textbox', { name: 'Full Name' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Full Name' }).fill('Amrutha');
  await page.getByRole('textbox', { name: 'name@example.com' }).click();
  await page.getByRole('textbox', { name: 'name@example.com' }).fill('amruthaj157@gmailcom');
  await page.getByRole('textbox', { name: 'name@example.com' }).click();
  await page.getByRole('textbox', { name: 'name@example.com' }).fill('amruthaj157@gmail.com');
  await page.getByRole('textbox', { name: 'Current Address' }).click();
  await page.getByRole('textbox', { name: 'Current Address' }).fill('');
  await page.getByRole('textbox', { name: 'Current Address' }).press('ArrowUp');
  await page.getByRole('textbox', { name: 'Current Address' }).fill('bangalore');
  await page.locator('#permanentAddress').click();
  await page.locator('#permanentAddress').press('CapsLock');
  await page.locator('#permanentAddress').fill('A');
  await page.locator('#permanentAddress').press('CapsLock');
  await page.locator('#permanentAddress').fill('Agali');
  await page.getByRole('button', { name: 'Submit' }).click();
  await page.getByText('Name:Amrutha').click();
  await page.getByText('Email:amruthaj157@gmail.com').click();
  await page.getByText('Name:AmruthaEmail:amruthaj157').click();
});