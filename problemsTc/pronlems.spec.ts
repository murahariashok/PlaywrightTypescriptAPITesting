import {test , expect } from "@playwright/test" ;

test("login test", async({page})=>{
    await page.goto("url");
    await page.locator("#usrname").fill("ashok");
    await page.locator("#password").fill("paswword");
    await page.getByText('Submit').click();

});


import {test,  expect} from "@playwright/test";

test("static dropdown test", async({page})=>{
    await page.goto("url");

    //static dropdown value
    await page.locator("#country").selectOption("India");

    //index 
    await page.locator("#country").selectOption({index : 5});

    //label 

    await page.locator("#country").selectOption({label : 'IND'});
})

//Handle dynamic dropdown

import {test, expect} from '@playwright/test' ;

test("dynamic dropdown test" , async({page}) =>{
    await page.goto("url");
    await page.locator("#search").fill("india");

    const options = page.locator('.dropdown-options');

    await options.filter({hasText : 'India'}).click();

});


//Handle multiple checkboxes

import {test, expect} from '@playwright/test' ;

test("dynamic dropdown test" , async({page}) =>{
    await page.goto("url");
    const checkbox = await page.locator('input[type="checkbox"]');
    checkbox.first().click();

    checkbox.nth(3).click()

    expect(checkbox.first()).toBeChecked();

});

//Handle multiple windows
test('Multiple windows', async ({ page }) => {

    await page.goto('https://example.com');
    // Step 2: Wait for a new page (tab/window)
    const newPagePromise = page.content().waitForEvent('page'); //page.waitForEvent("popup")
    // Step 3: Click the button that opens a new window
    await page.locator('#newwindow').click()
     // Step 4: Capture the newly opened page
    const newpage = await newPagePromise;
    await newpage.waitForLoadState();
    console.log(await newpage.title());


});


//6. Handle alerts
test('Handle alerts accept', async ({ page }) => {

    page.on('dialog' , async dailog =>{
        console.log(dailog.message());
        await dailog.accept();
    });
    await page.goto('https://example.com');

    await page.locator('#alert-button').click();


});

test('Handle alerts dismiss', async({page})=>{
   page.on('dialog', async dialog => {
    console.log(dialog.message());
    await dialog.dismiss();
   })
   await page.goto('https://example.com');
   await page.locator('#alert-button').click();

});

test('Handle alerts sendtext', async({page})=>{
   page.on('dialog', async dialog => {
    console.log(dialog.message());
    await dialog.accept("text");
   })
   await page.goto('https://example.com');
   await page.locator('#alert-button').click();

});

//7. Handle frames
test('Handle frame', async({page})=>{
    page.goto("url");
    const child = await page.frameLocator("#iframe");
    await child.locator("#username").fill("ashok");
    await child.locator("#password").fill("ashok@123");
    await child.locator('#login').click();

});

test('Handle frames', async({page})=>{
    page.goto("url");
    const child =  page.frameLocator("#iframe");
    const nestedchild =  child.frameLocator("#childirame");
    await nestedchild.locator("#username").fill("ashok");
    await nestedchild.locator("#password").fill("ashok@123");
    await nestedchild.locator('#login').click();

});

//10. Upload a file
test('Handle upload file', async({page})=>{
   await page.goto("url");

   await page.locator("#fileupload").setInputFiles( 'test-data/sample.pdf');

});
test('Handle upload files', async({page})=>{
    await page.goto("url");

    await page.locator("#fileupload").setInputFiles(['test-data/sample.pdf',
        'test-data/image.png',
        'test-data/report.xlsx'])


    await page.locator('#upload').setInputFiles([]); //remove the files


});

test('Handle upload files buffer', async({page})=>{
    await page.goto("url");

    await page.locator("#fileupload").setInputFiles([{
                name : 'sample.txt',
                mimeType : 'plan/text',
                buffer : Buffer.from('hello word')

            }
        ]);
});


//11. Take screenshot when test fails

import {test, expect} from '@playwright/test';

test("take screenshotfull" , async({page}) =>{

    await page.goto("url");
    await page.screenshot({path : "./screenshot/scr.png" ,  fullPage: true});

});

test("take screenshot" , async({page}) =>{

    await page.goto("url");
    await page.screenshot({path : "./screenshot/scr1.png"});

});

test("take screenshot locator" , async({page}) =>{

    await page.goto("url");
    await page.locator("#username").screenshot({path : "./screenshot/scr2.png", fullPage: true});

});


//12. Verify broken links

import {test, expect } from "@playwright/test";

test("check the brokenlinks", async({page, request}) =>{
  await page.goto("url");

  const links =  page.locator("a");
  const count = await links.count();
  for(let i=0 ;i<count;i++){
    const url = await links.nth(i).getAttribute('href');

    if(url && url.startsWith("http")){
        const response = request.get(url);
        console.log(url , response.status())

    }
  }


});


//network interputed 

test('Mock API response', async ({ page }) => {
    await page.route("**/api/user" , async route =>{
        route.fulfill({
            status : 200 ,
            contentType : "application/json"
            body: JSON.stringify({
                id : 101 ,
                name : "ashook",
                role : "automation"
            })

        });

    });
    await page.goto('https://example.com');
});

//. Block API request

await page.route('**/api/users', async route => {
    await route.abort();
});

//Modify request header 

await page.route('**/api/users', async route => {

    await route.continue({
        headers: {
            ...route.request().headers(),
            Authorization: 'Bearer my-token'
        }
    });

});


//Read .env file in Playwright with TypeScript

we can use the dotenv package to read environment variables : npm install dotenv 

Create .env file
BASE_URL=https://www.saucedemo.com
USERNAME=standard_user
PASSWORD=secret_sauce
API_URL=https://reqres.in

Create config.ts

import dotenv from 'dotenv';

dotenv.config(); //dotenv.config() – Loads variables from .env.

export const config ={
    baseUrl : process.env.BASE_URL!,  //! – TypeScript non-null assertion.
    username : process.env.USERNAME!, //process.env.BASE_URL – Reads the BASE_URL value.
    password : process.env.PASSWORD!,
    apiUrl : process.env.API_URL! 
}

Read .env values in test
import { test, expect } from '@playwright/test';
import { config } from '../src/config/config';

test('Login test using env', async ({ page }) => {
    await page.goto(config.baseUrl);  // await page.goto(process.env.BASE_URL!); direct access

    await page.locator('#user-name').fill(config.username);

    await page.locator('#password').fill(config.password);

    await page.locator('#login-button').click();
});

import dotenv from 'dotenv';

dotenv.config();

test('Login test using .env', async ({ page }) => {

    await page.goto(process.env.BASE_URL!);

    await page.locator('#user-name').fill(process.env.USERNAME!);

    await page.locator('#password').fill(process.env.PASSWORD!);

    await page.locator('#login-button').click();

});


//Excel → ExcelReader → Test in Playwright TypeScript

We will use the xlsx package. :npm install xlsx


import *as XLSX from 'xlsx';
 const filepath = `./test-data/${fileName}`;
 const workbook = XLSX.readFile(filepath);
 const worksheet = workbook.Sheets['Login'];

 const data = XLSX.utils.sheet_to_json(worksheet);

 for (const data of testData) {

    test(`Login test - ${data.username}`, async ({ page }) => {

        await page.goto('https://www.saucedemo.com');

        await page.locator('#user-name').fill(data.username);

        await page.locator('#password').fill(data.password);

        await page.locator('#login-button').click();
    });


//JSON file → Playwright Tests (TypeScript)
Create JSON file
File: test-data/LoginData.json
[
    {
        "username": "standard_user",
        "password": "secret_sauce",
        "expectedResult": "success"
    },
    {
        "username": "invalid_user",
        "password": "wrong123",
        "expectedResult": "failure"
    }
]


import { test } from '@playwright/test';

const userData = require('../test-data/User.json');

test('Read JSON data', async ({ page }) => {

    await page.goto('https://www.saucedemo.com');

    await page.locator('#user-name').fill(userData.username);

    await page.locator('#password').fill(userData.password);

});

import { test, expect } from '@playwright/test';
import userData from '../test-data/User.json';

test('Read JSON data', async ({ page }) => {

    await page.goto('https://www.saucedemo.com');

    await page.locator('#user-name').fill(userData.username);

    await page.locator('#password').fill(userData.password);

    await page.locator('#login-button').click();

});


//25. Create Page Object Model
LoginPage.ts

import {Page , Locator} from '@playwright/test';
export class LoginPage{
    readonly page: Page ;
    readonly username : Locator ;
    readonly password : Locator ;
    readonly loginButton : Locator ;

    constructor(page : Page){
        this.page = page ;
         this.username = page.locator('#user-name');

        this.password = page.locator('#password');

        this.loginButton = page.locator('#login-button');
    }

    async login(username:string ,password:string){
        await username.fill("text");
        await password.fill("password");
        await loginButton.click();
    }
}

26. Use the Page Object Model in test
test('POM login', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await page.goto('https://www.saucedemo.com/');

    await loginPage.login(
        'standard_user',
        'secret_sauce'
    );

});


//31. GET request and validate response

import {test , expect } from '@playwright/test' ;

test("api get call", async({request})=>{
 
 const response = request.get("url");

 console.log(response.status());
 console.log(response.statusText());

 //body validation
 const body = await response.json();
 console.log(body);

  // Print individual values
  console.log(body.id);
  console.log(body.name);
  console.log(body.lastname);


  //validate assertions
   // 1. Status code validation
  expect(repsonse.status()).toBe(200);

 //status text check
  expect(response.statusText()).toBe("Ok");
  // check the status code in between 200to299
  expect(response.ok()).toBeTruthy();
   // 4. Response body validation
   expect(body).toBeDefined();
    // 5. ID validation
    expect(body.id).toBe(2);
    expect(body.email).toBe('janet.weaver@reqres.in')

      // 7. First name validation
    expect(body.data.first_name).toBe('Janet');

       // 9. Data type validation
       expect(typeof body.id).toBe('number');
       expect(typeof body.email).toBe('string');

        // 10. Null validation
    expect(body.data.email).not.toBeNull();

    // 11. Empty validation
    expect(body.data.email).not.toBe('');

    // 12. Property existence validation
    expect(body.data).toHaveProperty('id');
    expect(body.data).toHaveProperty('email');

    // 14. Response headers validation
    expect(response.headers()['content-type']).toContain('application/json');



});


{
    id: 2,
    email: 'janet.weaver@reqres.in',
    first_name: 'Janet',
    last_name: 'Weaver'
}

const body = await response.json();
console.log(body.id)
console.log(body.email)

{
    "data": {
        "id": 2,
        "email": "janet.weaver@reqres.in",
        "first_name": "Janet",
        "last_name": "Weaver"
    }
}
const body = await response.json();

console.log(body.data.id);
console.log(body.data.email);


//4. Schema validation (Structure validation)

For schema validation, install AJV: npm install ajv

Use schema validation in the test:
import Ajv from 'ajv';

const ajv = new Ajv();

const schema = require('../test-data/UserSchema.json');

const validate = ajv.compile(schema);

const isValid = validate(body);

expect(isValid, JSON.stringify(validate.errors)).toBeTruthy();


//Pass Bearer token

test('Bearer token', async ({ request }) => {

    const token ='access_toeken' ;
    request.post('url',{
        headers: {
            "contentType": "application/json",
            Authorization : "Bearer"+token 
        }, 
        data : {
                id: 1,
                title: 'Updated title',
                body: 'Updated body',
                userId: 1
            }
    })

});










//Git commands for every new project

Open your project folder

Step 1: Open your project folder
cd C:\PlaywrightTypeScript\NewPlaywrightProject

Step 2: Initialize Git
git init

Step 3: Add project files
git add .

Step 4: Commit your files
git commit -m "Initial commit"

Step 5: Create main branch
git branch -M main


Step 6:  
Go to GitHub New Repository.
- Repository name: NewPlaywrightProject
- Select Public or Private.
- Don't initialize with README if your local project already contains files.
- Click Create Repository.

Step 7: Connect local project to GitHub
Copy the repository URL and execute:
git remote add origin https://github.com/murahariashok/NewPlaywrightProject.git

Purpose: Connects your local repository to the GitHub repository.

Step 8: Push your project
git push -u origin main
Purpose: Uploads your local commits to GitHub and sets upstream tracking.



git init 
git add . 
git commit -m "Initial commit"
git branch -M main
PlaywrightProject  : Create GitHub repository
git remote add origin https://github.com/murahariashok/PlaywrightProject.git
git push -u origin main





