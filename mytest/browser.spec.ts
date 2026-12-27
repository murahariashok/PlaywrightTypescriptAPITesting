import {test , expect , Browser , Page , Locator, BrowserContext } from '@playwright/test';
import { chromium, firefox, webkit } from 'playwright';


test('login test chromium', async () => {
    const browser : Browser = await chromium.launch({headless:false});

    //browsercontext1
    const context1 : BrowserContext = await browser.newContext();
    const page1 : Page = await context1.newPage();

    //browsercontext2
    const context2 : BrowserContext = await browser.newContext();
    const page2 : Page = await context2.newPage();
    
    //browser1 
    await page1.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');

    const username1 =   await page1.locator('#input-email');
    const password1 = await page1.locator('#input-password');
    const loginButton1 = await page1.locator('input[value="Login"]');

    await username1.fill('pwtest@opencart123.com');
    await password1.fill('playwright@123');
    await loginButton1.click();

    const title = await page1.title();
    console.log('Page Title:', title); 

    //browser2 
    await page2.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');

    const username2 =   await page2.locator('#input-email');
    const password2 = await page2.locator('#input-password');
    const loginButton2 = await page2.locator('input[value="Login"]');

    await username2.fill('pwtest@opencart123.com');
    await password2.fill('playwright@12345');
    await loginButton2.click();

    const title2 = await page2.title();
    console.log('Page Title:', title2); 



});