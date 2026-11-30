import  {test as base} from '@playwright/test';
import { LoginPage } from "../pages/LoginPage.po";
import { MyAccountPage } from "../pages/MyAccountPage.po";

type pageFixture = {
    loginPage:LoginPage;
    accountPage:MyAccountPage;
};


export let test=base.extend<pageFixture>({

    loginPage:async({page},use)=>{
        let loginPage=new LoginPage(page);
        await use(loginPage);

    },
    accountPage:async({page},use)=>{
        let loginPage=new MyAccountPage(page);
        await use(loginPage);

    }


});

export {expect} from '@playwright/test';