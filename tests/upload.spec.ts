import {expect,test} from '@playwright/test'

test("fileupload",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    //single file upload
    await page.locator("#singleFileInput").setInputFiles("C:/Users/Admin/Downloads/xpathByAxes.pdf")
    await page.locator("//button[text()='Upload Single File']").click()
    await expect(page.locator("#singleFileStatus")).toContainText("xpathByAxes.pdf")

    //multiple file upload
    await page.locator("#multipleFilesInput").setInputFiles(["C:/Users/Admin/Downloads/xpath.pdf",
        "C:/Users/Admin/Downloads/CssLocator(1).pdf"])
    await page.locator("//button[text()='Upload Multiple Files']").click()
    await expect(page.locator("#multipleFilesStatus")).toHaveText(/xpath\.pdf[\s\S]*CssLocator(1)\.pdf/)

})