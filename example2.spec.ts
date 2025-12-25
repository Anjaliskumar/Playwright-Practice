import { test, expect , type Page} from '@playwright/test';
import {Homepage} from '../tests/Pages/home-page';

const URL = 'https://playwright.dev/';
let homePage : Homepage;

test.beforeEach(async ({page}) => {
    await page.goto(URL);
        homePage = new Homepage(page);
});

async function clickGetStarted(page:Page) {
   // await page.getByRole('link', { name: 'Get started' }).click();
  await homePage.clickGetStartedButton();
    
}

test.describe('Playwright Website',() => {

test('has title', async ({ page }) => {
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
        clickGetStarted(page);
  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

test('Java page',async({page}) => {


     clickGetStarted(page);

     await page.getByRole('button', {name: 'Node.js'}).hover(

     );

     await page.getByText('Java', {exact: true}).click();

     await expect(page).toHaveURL('https://playwright.dev/java/docs/intro');

     await expect(page.getByText('Installing Playwright',{exact: true})).not.toBeVisible();

     const javaDescription = `Playwright is distributed as a set of Maven modules. The easiest way to use it is to add one dependency to your project's pom.xml as described below. If you're not familiar with Maven please refer to its documentation.`;

     await expect(page.getByText(javaDescription)).toBeVisible();
    })
});

