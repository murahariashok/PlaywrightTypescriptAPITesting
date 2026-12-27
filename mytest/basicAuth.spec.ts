import {test, expect, Browser, Page, Locator, BrowserContext } from '@playwright/test';
import { chromium, firefox, webkit } from 'playwright';


test('auth test', async () => {
    const browser : Browser = await chromium.launch({headless:false});
    const context : BrowserContext = await browser.newContext()
    const page : Page = await context.newPage();

    const username = 'admin';
    const password = 'admin';
    const authHeader = 'Basic '+btoa(username+':'+password);
    page.setExtraHTTPHeaders({Authorization: authHeader});

    await page.goto('https://the-internet.herokuapp.com/basic_auth');


    await new Promise(()=>{});


});
