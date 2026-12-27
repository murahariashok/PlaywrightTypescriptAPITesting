/**
 * https://naveenautomationlabs.com/opencart/index.php?route=account/login
 * 
 * open the browser : chromium , firefox ,webkit
 * 
* open the URL : https://naveenautomationlabs.com/opencart/index.php?route=account/login
* 
* cretae the locators for the below elements
* pwtest@opencart123.com
* playwright@123
 */

import {test,  expect, type Browser, type Page,type Locator} from '@playwright/test';

import { chromium, firefox, webkit } from 'playwright';

test('login test firefox', async () => {
    const browser : Browser = await firefox.launch({headless:false});
    const page : Page = await browser.newPage();

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');

    await page.locator('#input-email').fill('pwtest@opencart123.com');
    await page.locator('#input-password').fill('playwright@123');
    await page.locator('input[value="Login"]').click();

    const title = await page.title();
    console.log('Page Title:', title);

    await page.screenshot({path: 'screenshot1.png'});

    await expect(page).toHaveTitle('My Account');

    
    browser.close();
    

});

test('login test chromium', async () => {
    const browser : Browser = await chromium.launch({headless:false});
    const page : Page = await browser.newPage();

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');

    await page.locator('#input-email').fill('pwtest@opencart123.com');
    await page.locator('#input-password').fill('playwright@123');
    await page.locator('input[value="Login"]').click();

    const title = await page.title();
    console.log('Page Title:', title);

    await page.screenshot({path: 'screenshot1.png'});

    await expect(page).toHaveTitle('My Account');

    
    browser.close();
    

});

test('login test webkit', async () => {
    const browser : Browser = await webkit.launch({headless:false});
    const page : Page = await browser.newPage();

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');

    // await page.locator('#input-email').fill('pwtest@opencart123.com');
    // await page.locator('#input-password').fill('playwright@123');
    // await page.locator('input[value="Login"]').click();

    const username : Locator =   await page.locator('#input-email');
    const password : Locator = await page.locator('#input-password');
    const loginButton : Locator = await page.locator('input[value="Login"]');

    await username.fill('pwtest@opencart123.com');
    await password.fill('playwright@123');
    await loginButton.click();

    const title = await page.title();
    console.log('Page Title:', title);

    await page.screenshot({path: 'screenshot1.png'});

    await expect(page).toHaveTitle('My Account');

    
    browser.close();
    

});

test('login test chrome', async () => {
    const browser : Browser = await chromium.launch({headless:false, channel:'chrome'});
    const page : Page = await browser.newPage();

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');

    // await page.locator('#input-email').fill('pwtest@opencart123.com');
    // await page.locator('#input-password').fill('playwright@123');
    // await page.locator('input[value="Login"]').click();

    const username =   await page.locator('#input-email');
    const password = await page.locator('#input-password');
    const loginButton = await page.locator('input[value="Login"]');

    await username.fill('pwtest@opencart123.com');
    await password.fill('playwright@123');
    await loginButton.click();

    const title = await page.title();
    console.log('Page Title:', title);

    await page.screenshot({path: 'screenshot1.png'});

    await expect(page).toHaveTitle('My Account');

    
    browser.close();
    

});