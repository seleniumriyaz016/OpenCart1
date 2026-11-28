import {expect, test} from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage.po';
import { AccountPage } from '../src/pages/AccountPage.po';



test('Login with valid credentials test',async ({page})=>{

   //page.goto('https://tutorialsninja.com/demo/index.php?route=account/login');

   await page.waitForTimeout(2000);
   let loginPage= new LoginPage(page);
   await page.waitForTimeout(2000);
   await loginPage.gotoLoginPage();
   await loginPage.doLogin('riseitacademy@gmail.com', 'Pass1234!')
   //await page.waitForTimeout(5000);
   let accountPage=new AccountPage(page);
   expect(await accountPage.getPageTitle()).toBe('My Account')
   console.log(await accountPage.getPageTitle());

});