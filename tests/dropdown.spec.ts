import {test} from '@playwright/test'

test("dropdown",async({page})=>{

    await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0")
    let country=page.locator("#select3")
    await country.selectOption({value:'India'})

    // let state =page.locator("#select5")
    //  await state.selectOption({value:''})

    let city=page.locator("//label[text()='City']/..")
    await city.selectOption({index:1})

    let alloption = await country.allTextContents()
    console.log(alloption)

    let selectOption =await country.inputValue()
    console.log(selectOption)

    let anyoption =await page.locator("#select3 option[value='Germany']").textContent()
    console.log(anyoption)
    
    
    
})