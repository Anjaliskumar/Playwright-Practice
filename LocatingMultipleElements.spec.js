const {test ,expect} = require('@playwright/test')

test('LocateMultipleElemet',async ({page})=>{
   
    await page.goto("https://demoblaze.com/")

 /*  const Links = await page.$$('a');

   for(const link of Links){

  const LinkText =  await link.textContent();
  console.log(LinkText);
   }
*/
 await page.waitForSelector("//div[@id='tbodyid']//h4/a")

const products = await page.$$("//div[@id='tbodyid']//h4/a")

for (const pdt of products){
    const ProductText = await pdt.textContent();
    console.log(ProductText);
}
})