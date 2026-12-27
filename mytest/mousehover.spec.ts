import {test,  expect, type Browser, type Page,type Locator} from '@playwright/test';

import { chromium, firefox, webkit } from 'playwright';

test('login test firefox', async () => {
    const browser : Browser = await firefox.launch({headless:false});
    const page : Page = await browser.newPage();

    // await page.goto('https://www.spicejet.com/');

    // await page.getByText('Add-ons').first().hover();

    // await page.getByText('Student Discount').first().click();


    // await page.waitForTimeout(7000);



    ////

    await page.goto('https://www.bigbasket.com/');

    // await page.locator('[id="headlessui-menu-button-:Rld956:"]').click();
    // await page.getByRole('link', { name: 'Green Tea' }).click();

    // await page.getByText('Shop by Category').first().hover();
    // await page.getByText('Shop by Category').first().click();
    // await page.getByText('Beverages').first().hover();
    // await page.getByText('Tea').first().click();
    // await page.getByText('Tea Bags').first().click();

    await page.waitForTimeout(7000);

});    