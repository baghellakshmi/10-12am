import {expect,test} from '@playwright/test'

test("iframes",async({page})=>{
await page.goto("https://ui.vision/demo/webtest/frames/")

//page.frame
//let frame1 =page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1'})
//await frame1.locator("[name='mytext1']").fill("Lakshmi")

//page.framelocator
//let frame1=page.frameLocator("//frame[@src='frame_1.html']")
//await frame1.locator("[name='mytext1']").fill("Lakshmi")

//contentframe
let frame1=page.locator("//frame[@src='frame_1.html']").contentFrame()
await frame1.locator("[name='mytext1']").fill("Lakshmi")


})

//multiple frames
test("multipleFrames",async({page})=>{
await page.goto("https://ui.vision/demo/webtest/frames/")
let frame1=page.locator("//frame[@src='frame_1.html']").contentFrame()
await frame1.locator("[name='mytext1']").fill("Lakshmi")
let frame2=page.locator("//frame[@src='frame_2.html']").contentFrame()
await frame2.locator("//input[@name='mytext2']").fill("Baghel")
let frame3=page.locator("//frame[@src='frame_3.html']").contentFrame()
await frame3.locator("//input[@name='mytext3']").fill("Good")
let frame4=page.locator("//frame[@src='frame_4.html']").contentFrame()
await frame4.locator("//input[@name='mytext4']").fill("Morning")
})

//nested form
test.only("nestedframes",async({page})=>{
await page.goto("https://ui.vision/demo/webtest/frames/")
let parentframe = page.frameLocator("//frame[@src='frame_3.html']")
let childframe=parentframe.frameLocator("//iframe")
let radiobutton=childframe.locator
("//span[text()='I am a human']/../../..//div[@class='AB7Lab Id5V1']")
await radiobutton.check()
await expect(radiobutton).toBeChecked()

})