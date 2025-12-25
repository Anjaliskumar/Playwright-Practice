import { type Locator, type Page, expect} from "@playwright/test";

export class Homepage{
    readonly page:Page;
    readonly title: RegExp;
//await page.getByRole('link', { name: 'Get started' }).click();
      readonly getStartedButton: Locator;
    constructor (page:Page){
        this.page = page;
        this.getStartedButton = page.getByRole('link', { name: 'Get started' });
        this.title = /Playwright/;
    }

    async clickGetStartedButton(){
        await this.getStartedButton.click();
    }

    async assertPageTitle(){
        await expect(this.page).toHaveTitle(this.title);
    }

}

export default Homepage;