import {expect,test} from '@playwright/test'
import Register from "../page/RegisterPage"
import data from "../testdata/data.json"

test("Registers",async({page})=>{
    let RP=new Register(page)
    await RP.launchUrl(data.url)
    await RP.enterdetails(data.firstname,data.lastname,data.email)
    await RP.selectGender(data.gender)
    await RP.enterPhoneNumber(data.phonenumber)
    await RP.selectDate(data.year,data.month)
    await RP.selectSubject(data.subject)
    await RP.selectHobbies(data.hobbies)
    await RP.file(data.file)
    await RP.enterCurrentAddress(data.currentaddress)
    await RP.selectStateAndCity(data.state,data.city)
    await RP.submitForm()

})