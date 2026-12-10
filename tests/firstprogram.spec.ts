import {test,expect} from '@playwright/test'

test('Verify the titleOf Page',({page})=>{
    page.goto("https://www.instagram.com/")
    expect(page).toHaveTitle("Instagram")
    page.waitForTimeout(3000)
})