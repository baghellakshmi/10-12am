import {expect,test} from '@playwright/test'
import LoginPage from '../page/loginPage'
//import data from "../testdata/data.json"

test("login+pom",async({page})=>{
let lp=new LoginPage(page)
await  page.goto("https://www.saucedemo.com/")
await lp.username.fill("standard_user")
await lp.password.fill("secret_sauce")
await lp.loginbutton.click()

})
/*
test("login+pom+ddt",async({page})=>{
let lp=new LoginPage(page)
await page.goto()
await lp.username.fill()
await lp.password.fill()
await lp.loginbutton.click()



})
*/