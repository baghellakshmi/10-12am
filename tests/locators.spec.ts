import {test,expect,Locator} from '@playwright/test'

test('getByAltText',async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let logo:Locator =page.getByAltText("Tricentis Demo Web Shop",{exact:true})
    await 


})