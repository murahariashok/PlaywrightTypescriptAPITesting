import {test,  expect, type Browser, type Page,type Locator} from '@playwright/test';

import { chromium, firefox, webkit } from 'playwright';

test('locator test', async () => {
    const browser : Browser = await chromium.launch({headless:false});
    const page : Page = await browser.newPage();

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

    //id:unique
    const firstName : Locator = await page.locator('#input-firstname');
    const lastName : Locator = await page.locator('#input-lastname');
    
    await firstName.fill('Naveen');
    await lastName.fill('Automation');

    //classname 
    const logo : Locator = await page.locator('.img-responsive');
    const isLogoEnabled = await logo.isEnabled();
    console.log('Is Logo Enabled:', isLogoEnabled);

    const isLogoVisible = await logo.isVisible();
    console.log('Is Logo Visible:', isLogoVisible);


    const registerAccountLink = await page.locator('text=Register Account');
    const isRegisterAccountLinkVisible = await registerAccountLink.isVisible();
    console.log('Is Register Account Link Visible:', isRegisterAccountLinkVisible);

   //css selector
    const email : Locator = await page.locator('css=input#input-email');    
    const telephone : Locator = await page.locator('css=input#input-telephone');

    await email.fill('naveen@gmail.com');
    await telephone.fill('1234567890');

    const privacyPolicyCheckbox : Locator = await page.locator('css=input[name="agree"]');
    await privacyPolicyCheckbox.check();


    const password : Locator = await page.locator('css=input#input-password');
    const searchbox : Locator = await page.locator('xpath=//input[@name="search"]');

    await password.fill('playwright@123');
    await searchbox.fill('playwright');

    await new Promise(()=>{});

});