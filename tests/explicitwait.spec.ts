import {expect,test} from '@playwright/test'

test("element based wait",async({page})=>{
    await page.goto("https://www.amazon.com/")
    await page.locator("//input[@id='twotabsearchtextbox']").fill("shoes")
    await page.locator("//div[@role='row']",{hasText:'rack with door'}).waitFor()
    //await page.locator("//div[@role='row']").first().waitFor({timeout:2000})
    //await page.locator("//div[@role='row']").first().waitFor({state:'visible'})
    //await page.locator("//div[@role='row']",{hasText:'for women'}).waitFor({state:'visible',timeout:2000})
    //await page.waitForSelector("//div[@role='row']")
    let autosuggestion:string[]=await page.locator("//div[@role='row']").allInnerTexts()
    console.log(autosuggestion)
})

test("page based wait",async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/login")
    await page.locator("#username").fill("tomsmith")
    await page.locator("#password").fill("SuperSecretPassword!")
    await Promise.all([
    page.waitForNavigation(),
    page.locator("[type='submit']").click()

    ])
    await expect(page).toHaveURL(/secure/)
})

test("waitforloadstate",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator("#nav-cart-text-container").click()
    //await page.waitForloadState('domcontentloaded)
    //await page.waitForLoadState('load')
    await page.waitForLoadState('networkidle')
    await expect(page).toHaveURL(/cart/)
})

test("waitforevent",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
    await page.locator("#writeArea").fill("in downloading a file")
    let [downloadfile] =await Promise.all([
        page.waitForEvent('download'),
        page.locator("#downloadButton").click()  
    ])
    console.log(await downloadfile.path())
})

test("customwwait",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator("//button[@type='submit']").click()
    await page.locator("#nav-cart-text-container").click()
    await page.waitForFunction(()=>{
        return document.readyState==='complete'
    })
    await expect(page).toHaveURL(/cart/)
})

test.only("customwait1",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator("//button[@type='submit']").click()
    await page.locator("//input[@id='twotabsearchtextbox']").fill("shoes")
    await page.waitForFunction(()=>{
        let element= document.querySelectorAll(".s-suggestion-container")
        return element.length>1
    })
    let autosuggestion:string[]=await page.locator("//div[@role='row']").allInnerTexts()
    console.log(autosuggestion)
})
