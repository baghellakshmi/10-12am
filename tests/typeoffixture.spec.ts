import {test} from '@playwright/test'

test("browserfixture",async({browser})=>{
  let context1=await browser.newContext()
  let page1 = await context1.newPage()
  await page1.goto("https://demowebshop.tricentis.com/")
  let context2=await browser.newContext()
  let page2=await context2.newPage()
  await page2.goto("https://www.instagram.com/")
  await page2.waitForTimeout(3000)
})

test("contextFixture",async({context})=>{
    let page1=await context.newPage()
    await page1.goto("https://www.instagram.com/")

    let page2=await context.newPage()
    await page2.goto("https://demowebshop.tricentis.com/")
    await page2.waitForTimeout(3000)
})

test("pagefixture",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    await page.waitForTimeout(3000)
})

test("browserNameFixture",async({browserName,page})=>{
    await page.goto("https://www.instagram.com/")
    console.log(browserName);

})