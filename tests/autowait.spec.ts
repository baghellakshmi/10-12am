import {test} from '@playwright/test'
test.use({actionTimeout:20000})

test("autowait",async({page})=>{
    page.setDefaultTimeout(20000)
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.locator("//input[@name='username']").fill("Admin")
    await page.locator("//input[@name='password']").fill("admin123")
    await page.locator("//button[@type='submit']").click({timeout:1000})
})