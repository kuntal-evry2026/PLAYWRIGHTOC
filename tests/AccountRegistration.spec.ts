/**
 * Test Case: Account Registration
 * 
 * Tags: @master @sanity @regression
 * 
 * Steps:
 * 1) Navigate to application URL 
 * 2) Go to 'My Account' and click 'Register'
 * 3) Fill in registration details with random data
 * 4) Agree to Privacy Policy and submit the form
 * 5) Validate the confirmation message
 */

import {test,expect} from "@playwright/test"
import { RandomDataUtil } from "../utils/randomDataGenerator";
import { RegistrationPage } from "../pages/RegistrationPage";
import { HomePage } from "../pages/HomePage";
import { TestConfig } from "../test.config";


let homepage:HomePage;
let registrationpage:RegistrationPage;

test.beforeEach(async ({page})=>{
  const config = new TestConfig();
   await page.goto(config.appUrl) //Navigate to application URL 
     homepage = new HomePage(page);
    registrationpage = new RegistrationPage(page);

})
test ('E2E REGISTRATION PROCESS' , async()=>{

  

   await homepage.clickMyAccount();
   await homepage.clickRegister(); //Go to 'My Account' and click 'Register'

  

   await registrationpage.setFirstName(RandomDataUtil.getFirstName());
   await registrationpage.setLastName(RandomDataUtil.getlastName());
   await registrationpage.setEmail(RandomDataUtil.getEmail());
   await registrationpage.setPassword(RandomDataUtil.getPassword());
   await registrationpage.setPrivacyPolicy();
   await registrationpage.clickContinue();


   //Validate the confirmation message

   const confirmationMsg = await registrationpage.getConfirmationMsg();
     expect(confirmationMsg).toContain('Your Account Has Been Created!')


})

