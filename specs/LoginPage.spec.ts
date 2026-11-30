import {expect, test} from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage.po';
import { MyAccountPage } from '../src/pages/MyAccountPage.po';


test('Login with valid credentials test',async ({page})=>{

   page.goto('https://tutorialsninja.com/demo/index.php?route=account/login');

   let loginPage= new LoginPage(page);
   loginPage.doLogin('riseitacademy@gmail.com', 'Pass1234!')
   await page.waitForTimeout(5000);
   let accountPage=new MyAccountPage(page);
   expect(accountPage.getTitle()).toBe('My Account')

});