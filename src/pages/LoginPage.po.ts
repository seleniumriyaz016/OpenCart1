//Locators and Action on Locators

import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage.po";



export class LoginPage extends BasePage{

   //  page:Page;

//1. private locators

private readonly emailIdTextbox:Locator;
private readonly passwordTextbox:Locator;
private readonly forgotPasswordLink:Locator;
private readonly loginButton:Locator;

//constructor : initialize locators
constructor(page:Page){
    super(page);
    //page.goto('https://tutorialsninja.com/demo/index.php?route=account/login');
    this.emailIdTextbox=page.getByRole("textbox",{name:'E-Mail Address'});
    this.passwordTextbox=page.getByRole("textbox",{name:'Password'});
    this.forgotPasswordLink=page.getByRole('link', { name: 'Forgotten Password' }).first();
    this.loginButton=page.getByRole("button",{name:'Login'});
    //this.page=page;
                   
}


async gotoLoginPage(){

    await this.page.goto('');
    await this.page.waitForTimeout(3000);
   //expect(accountPage.getTitle()).toBe('My Account')
    await this.page.goto('?route=account/login') 

}

async doLogin(username:string,password:string){

    console.log(`user credentials ${username} : ${password}`);
    await this.emailIdTextbox.fill(username);
    await this.passwordTextbox.fill(password);
    await this.loginButton.click();


}


// async getPageTitle():Promise<string>{

//     return await this.page.title();

// }


}

