import {test} from '@playwright/test'

test("KeyboardAction",async({page})=>{

await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
await page.locator("#name").click()
await page.keyboard.type("amruta")
await page.keyboard.insertText("amruta")

//press
await page.keyboard.press("Control+A")
await page.keyboard.press("Control+C")
await page.keyboard.press("Tab")
await page.keyboard.press("Control+V")

//down
await page.keyboard.down("Tab")
await page.keyboard.up("Tab")
await page.keyboard.insertText("amruta@123")
await page.waitForTimeout(2000)

})


test.only("ShortcutKeys",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
await page.locator("#name").click()
await page.keyboard.down("Shift+l")
await page.keyboard.up("Shift+l")
await page.keyboard.down("Shift+a")
await page.keyboard.up("Shift+a")
await page.keyboard.down("Shift+k")
await page.keyboard.up("Shift+k")
await page.keyboard.down("Shift+s")
await page.keyboard.up("Shift+s")
await page.keyboard.down("Shift+h")
await page.keyboard.up("Shift+h")
await page.keyboard.down("Shift+m")
await page.keyboard.up("Shift+m")
await page.keyboard.down("Shift+i")
await page.keyboard.up("Shift+i")
await page.waitForTimeout(2000)


// await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
// await page.locator("#name").click()
// await page.keyboard.press("Caps lock")
// await page.keyboard.down("l")
// await page.keyboard.up("l")

})