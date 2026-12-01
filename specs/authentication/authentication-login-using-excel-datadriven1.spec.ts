import { test,expect } from '../../src/fixtures/page-fixtures';
import { ExcelHelper } from '../../src/utils/ExcelHelper';


//cons:
//1. maintenance
//2. MS Licenses
//DD_2: read xlsx data directly fromn the excel file and loop the test method row wise...

let testExcelData=ExcelHelper.readExcel('src/data/opencarttestdata.xlsx','login');
for(let row of testExcelData){

   test(`Login with InValid credentials test ${row.username} : ${row.password}`,async ({loginPage})=>{

   
 
    await loginPage.doLogin(row.username, row.password);
    expect(await loginPage.inInvalidLoginErrorDisplayed()).toBeTruthy();

    
    

});
};
