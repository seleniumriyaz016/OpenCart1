import { Page } from "playwright";
import { BasePage } from "./BasePage.po";


export class AccountPage extends BasePage{
    // page:Page;

     constructor(page:Page){
    
        super(page);
    
   // this.page=page;
                   
}


// async getPageTitle():Promise<string>{

//     return await this.page.title();

// }

}