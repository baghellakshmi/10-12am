import {Locator, test} from '@playwright/test'

// test("getAttribute",async({page})=>{
//     await page.goto("https://demowebshop.tricentis.com/")
//     let textfield =page.locator("input#small-searchterms")
//     console.log(await textfield.getAttribute("type"))
//     console.log(await textfield.getAttribute("class"))
//     console.log(await textfield.getAttribute("id"))
// })

// test("all",async({page})=>{
//     await page.goto("https://demowebshop.tricentis.com/")
//     let alltext:Locator[]=await page.locator(".product-title").all()
//     for(let a of alltext){
//         console.log(await a.innerText());
//     }
// })

// test("testcase1",async({page})=>{
//     await page.goto("https://demowebshop.tricentis.com/")
//     let allLink:Locator = await page.locator("//a")
//     let  count =await allLink.count()
//     for(let i=0;i< count;i++){
//         let link = allLink.nth(i);
//         console.log(link);
//  }
// })

test.only("isVisible",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.locator("#user-name").fill("standard_user")
    await page.locator("#password").fill("secret_sauce")
    await page.locator("#login-button").click()
    let img=page.locator("[alt='Sauce Labs Backpack']")
    console.log(await img.isVisible())
    await page.waitForTimeout(3000)
})

test("isEnabled",async({page})=>{
    await page.goto("https://www.instagram.com/")
    await page.locator("[name='email']").fill("amruta")
    await page.locator("[name='pass']").fill("123")
    await page.locator("[aria-label='Log In']").click()
    
})
