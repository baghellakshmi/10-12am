import {expect,test} from '@playwright/test'


test("withoutAssertion",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/")
  let actualresult=page.url()
  let expectresult="https://demowebshop.tricentis.com/"
  if(actualresult==expectresult)
  {
    console.log("pass");
    
  }
  else{
    console.log("fail");
    
  }

})

test("autoRetryingAssertion",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    //tohaveurl
    await expect(page).toHaveURL("https://demowebshop.tricentis.com/")
    //toHavetitle
    await expect(page).toHaveTitle("Demo Web Shop")
    //tobeVisible
    let logo =page.locator("[alt='Tricentis Demo Web Shop']")
    await expect(logo).toBeVisible()

    //toHaveValue
    let textfield=page.locator("//input[@id='small-searchterms']")
    await textfield.fill("amruta")
    await expect(textfield).toHaveValue("amruta")

    //toHavetext
    await expect(page.locator("//a[.='$25 Virtual Gift Card']"))
    .toHaveText("$25 Virtual Gift Card")

    //tocontain
    await expect(page.locator("//a[.='$25 Virtual Gift Card']"))
    .toContainText("Virtual Gift Card")

    //toHaveScreenshot
    await expect(page).toHaveScreenshot("demo.png")

})

test("nn-retryingAssertion",async({page})=>{
      await page.goto("https://demowebshop.tricentis.com/")
      let urlofapp = page.url()
      expect(urlofapp).toBe("https://demowebshop.tricentis.com/")
      
      let titleofapp= await page.title()
      expect(titleofapp).toBe("Demo Web Shop")

      let text =await page.locator("//a[.='$25 Virtual Gift Card']").textContent()
      expect(text).toBe("$25 Virtual Gift Card")

      expect(urlofapp).toContain("demowebshop")
      expect(urlofapp).toMatch(/demowebshop/)

      let count =await page.locator("//a").count()
      expect(count).toBeGreaterThan(10)

      let name=10
      expect(name).toBeTruthy()

      let status 
      expect(status).toBeUndefined()
 })

 test("Negative Assertion",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/")
  //toHaveurl
  await expect(page).not.toHaveURL("https://demowebshop.tricentis.com/")
  //tohavetitle
  await expect(page).not.toHaveTitle("instagram")

  let urlofapp=page.url()
  expect(urlofapp).not.toContain("insta")
  expect(urlofapp).not.toMatch(/insta/)
 })

 test("soft Assertion",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/")
  //tohaveurl
  await expect.soft(page).toHaveURL("https://excalidraw.com/")

   //tohavetitle
  await expect.soft(page).toHaveTitle("instagram")

  let urlofapp=page.url()
  expect.soft(urlofapp).toContain("insta")
  expect.soft(urlofapp).toMatch(/insta/)

 })

test.only("custom assertion",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
//toHaveURL
await expect(page,'page url is incorrect').toHaveURL("https://demowebshop.tricentis.com/")
//toHaveTitle =only exact title -->not partial title 
await expect(page,'page title is incorrect').toHaveTitle("Demo Web Shop",{timeout:2000})
let text =await page.getByRole("link",{name: "Register"}).textContent()
expect(text,'text is not matching').toBe("Register")

})