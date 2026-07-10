import {test} from "@playwright/test";
import LoginPage from "../pages/LoginPage";

test("Login Test", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    console.log(`Logging in with username: ${process.env.USERNAME}`);
    console.log(`Logging in with password: ${process.env.PASSWORD}`);
    const homePage = await loginPage.login(`${process.env.USERNAME}`, `${process.env.PASSWORD}`);
    await homePage.verifyHomePage();
    // Add assertions to verify successful login, e.g., check for a specific element on the home page
});

// test ("Login Test with Environment Variables", async ({ page }) => {
//     //const loginPage = new LoginPage(page);
//   //  await loginPage.navigateToLoginPage();
//     console.log("node ENV is: ", process.env.NODE_ENV); 
//     console.log(`Logging in with username: ${process.env.USERNAME}`);
//     console.log(`Logging in with password: ${process.env.PASSWORD}`);

// //    const homePage = await loginPage.login(process.env.USERNAME!, (process.env.PASSWORD!));
//     // Add assertions to verify successful login, e.g., check for a specific element on the home page
// });