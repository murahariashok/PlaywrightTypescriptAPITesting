import {test,  expect, type Browser, type Page,type Locator} from '@playwright/test';

import { chromium, firefox, webkit } from 'playwright';

test('login test firefox', async () => {
    const browser : Browser = await firefox.launch({headless:false});
    const page : Page = await browser.newPage();

    await page.goto('https://practice.expandtesting.com/dropdown#google_vignette');


    // await page.locator('select#country').selectOption('India');

    // await page.waitForTimeout(3000);

    // await   page.locator('select#country').selectOption({label: 'United States'});

    // await page.waitForTimeout(3000);  

    // await   page.locator('select#country').selectOption({index: 3});
    
    // await page.waitForTimeout(3000); 

    // await page.locator('select#country').selectOption({value: 'CA'});

    // await page.waitForTimeout(3000); 


    const countryDropdown = 'select#country';

    // await page.selectOption(countryDropdown, 'India');


    //print all values from dropdown

    const allOptions = await page.$$(countryDropdown + '> option');
    console.log(allOptions.length);

    for(const option of allOptions){
        const optionText = await option.textContent();
        console.log(optionText);

        if(optionText === 'United States'){
            await page.selectOption(countryDropdown, {label: 'United States'});
            break;
        }
    }
        
});    

