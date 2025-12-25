const {test,expect} = require('@playwright/test');

test('Locators',async({page})=>{
    
    await page.goto("https://demoblaze.com/")

    await page.locator('id=login2').click()

    await page.fill('#loginusername','pavanol')

    await page.fill("input[id='loginpassword']",'test@123')

    await page.click('//*[@id="logInModal"]/div/div/div[3]/button[2]')


   const logout = await page.locator('//*[@id="logout2"]')
   await expect(logout).toBeVisible();

   await page.close();


})