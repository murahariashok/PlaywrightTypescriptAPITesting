import {test,  expect,  Browser, Page, Locator} from '@playwright/test';
import {chromium} from 'playwright';


test('chain Locators', async()=>{ 
 const browser : Browser = await chromium.launch({headless:false});
 const page : Page = await browser.newPage();

 await page.goto('https://orangehrm.com/30-day-free-trial');

//  await page.locator('form#Form_getForm>>input#Form_getForm_subdomain').fill('test123');


// const form = await page.locator('form#Form_getForm');
// const sundomainInput = await page.locator('input#Form_getForm_subdomain');
// await form.locator(sundomainInput).fill('test123');

await page.locator('form#Form_getForm').locator('input#Form_getForm_subdomain').fill('test123');





 await page.waitForTimeout(3000);







});