import {test} from '@playwright/test'

test("test",()=>{
    console.log("test executed");   
})

test.skip("test2",()=>{
    console.log("test2 executed"); 
})

test("test3",()=>{
    console.log("test3 executed"); 
})

//test.only
test.only("test4",()=>{
    console.log("Only executed this testcase");
    
})

//test.fail
test.fail("Annotation Fail",async({page})=>{
    console.log("Wrong url");
    await page.goto("https://demowebshop.tricentis.com/")
    
})

//test.fixme
test.fixme("fixme",async({page})=>{
    console.log("wrong url")
    await page.goto("https://demowebshop.tricentis.com/")
    
})

//test.slow
test("slow",async({page})=>{
    test.slow()
    console.log(test.info().timeout)
    await page.goto("https://demowebshop.tricentis.com/")
    
})

//test.describe
test.describe("login",async({page})=>{
    test("valid login feature",async({page})=>{
        console.log("valid login");
        
    })
    test("invalid login feature ",async({page})=>{
        console.log("invalid login");
        
    })
})

//test setTimeout 
test("slow",async({page})=>{
    test.setTimeout(60000);
    await page.goto("https://demowebshop.tricentis.com/")
})