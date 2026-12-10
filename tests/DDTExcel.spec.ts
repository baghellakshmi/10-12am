import{test} from '@playwright/test'

test("Write data back to excel from application",async({page})=>{


    let book= new excel.Workbook()
    await book.xlsx.readFile(Path2D.join(__dirname,""))
    let sheet =book.getWorksheet("sheet2")
    if(!sheet)
    {
        sheet = book.addWorksheet("sheet2")
    }
    await page.goto("https://www.amazon.in/")
    await page.locator("").fill("")
    await page.locator("").first().waitFor()
    let data =await page.locator("").allTextContents()
    for(let i=0;i<=data.length;i++)
    {
        sheet!.getRow(i+1).getCell(1).value =data[i]
    }
    await book.xlsx.writeFile(path.join(__dirname,"../testdata/data.xlsx"))
})