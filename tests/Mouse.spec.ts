import {expect,test} from '@playwright/test'

test("click",async({page})=>{
    await page.goto(("https://demoapps.qspiders.com/ui/dragDrop?sublist=0"))
    await page.locator("//button[@id='btn']").click()
    await expect(page.locator(".text-green-600")).toContainText("You selected")

    await page.goto("https://demoapps.qspiders.com/ui/button/buttonRight?sublist=1")
    await page.locator("#btn_a").click({button:'right',clickCount:2,delay:1000})
    await page.locator("//div[text()='Yes']").click()
    await expect(page.locator(".text-green-600")).toContainText("You selected")

    let box=await page.locator("btn_a").boundingBox()
    await page.mouse.click(box!.x+box!.width/2,box!.y+box!.height/2,{button:"right"})
    await page.locator("//div[text()='Yes']").click()
    await expect(page.locator(".text-green-600")).toContainText("You selected")
})


test("click1",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/button/buttonDouble?sublist=2")
    //locator based
    await page.locator("#btn_a").click({clickCount:2})

    //mouse action
    let box=await page.locator("#btn_a").boundingBox()
    //await page.mouse.click(box!.x+box!.width/2,box!.y+box!.height/2,{clickCount:2})
    await page.mouse.dblclick(box!.x+box!.width/2,box!.y+box!.height/2)
})
test("click and hold",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dragDrop?sublist=0")
    //await page.locator("#circle").hover()
    let circle=await page.locator("#circle").boundingBox()
    await page.mouse.move(circle!.x+circle!.width/2,circle!.y+circle!.height/2)
    await page.mouse.down()
    await page.waitForTimeout(2000)
    await page.mouse.up()
})

test("drag and drop",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dragDrop?sublist=0")
    //let source=page.locator("//div[text()='Mobile Charger']")
    //let target=page.locator("//div[text()='Mobile Accessories']/parent::div")
    //await source.dragTo(target)
    //await page.waitForTimeout(2000)

    //mouse action
    let box=await page.locator("//div[text()='Mobile Charger']").boundingBox()
    await page.mouse.move(box!.x+box!.width/2,box!.y+box!.height/2)
    await page.mouse.down()
    let target=await page.locator("//div[text()='Mobile Accessories']/parent::div").boundingBox()
    await page.mouse.move(target!.x+target!.width/2,target!.y+target!.height/2)
    await page.mouse.up()
    await page.waitForTimeout(2000)

    //hover,up down
    await page.locator("//div[text()='Mobile Charger']").hover()
    await page.mouse.down()
    await page.locator("//div[text()='Mobile Accessories']/parent::div").hover()
    await page.mouse.up()
    await page.waitForTimeout(2000)

})


test("scrolling",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/scroll/newTabVertical")
    //wheel
    await page.mouse.wheel(0,1000)
    await page.waitForTimeout(2000)
    await page.mouse.wheel(0,-500)

    await page.goto("https://doodles.google/")
    await page.locator("#monthDropdown").scrollIntoViewIfNeeded()
    await page.waitForTimeout(2000)
})

test("slide bar",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/slider?sublist=0")
    let box=await page.locator("//input[@value='0']").boundingBox()
    await page.mouse.move(box!.x+box!.width/2,box!.y+box!.height/2)
    await page.mouse.down()
    let target=await page.locator("//input[@value='4500']").boundingBox()
    await page.mouse.move(target!.x+target!.width/2,target!.y+target!.height/2)
    await page.waitForTimeout(2000)

})
test.only('slide bar',async({page})=>{
     await page.goto('https://demoapps.qspiders.com/ui/slider?sublist=0'); 
     const slider = await page.locator('#slide').boundingBox(); 
     await page.mouse.move(slider!.x+slider!.width/2,slider!.y+slider!.height/2);
      await page.mouse.down(); 
      await page.waitForTimeout(2000); 
      await page.mouse.up();
    
})
