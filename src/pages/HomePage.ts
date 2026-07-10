import{Page,expect}from"@playwright/test";
export default class HomePage
{
    constructor(private page:Page){}
async verifyHomePage()
{
    await expect(this.page).toHaveURL(/.*home/);}
}