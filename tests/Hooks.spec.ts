import {expect,test} from '@playwright/test'

test("swaglabendtoend",async({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.locator("#user-name").fill("standard_user")
await page.locator("#password").fill("secret_sauce")
await page.locator("#login-button").click()
//verify the homepage
await page.getByText("/inventory").check()
//add any 1 product to cart
await page.locator("#add-to-cart-sauce-labs-backpack").click()
//click on cart icon
await page.locator(".shopping_cart_badge").click()
await page.getByText("/cart").check()

//click on checkout
await page.locator("#checkout").click()
//enter first ,last name,zipcode
await page.locator("#first-name").fill("abc")
await page.locator("#last-name").fill("abc123")
await page.locator("#postal-code").fill("12345")

//click on continue
await page.locator("#continue").click()
//click on finish
await page.locator("//button[text()='Finish']").click()
//verify the message "Thank for your order"
await page.locator("//h2[text()='Thank you for your order!']").textContent()

})
