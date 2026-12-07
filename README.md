# A5
## Authors
Names: Leah O'Neil

Emails: oneilcj@uci.edu

Note: the README template uses the word "app" to mean the "website" OR "mobile app" you build for this project.

## Project Basics
1. What framework(s) did you use?

Angular.



2. How can we run your app? Let us know any packages that need to be installed, what folder to start in, and either what file to open or what command(s) to run.

Run the angular server in the a5-project folder using "ng serve". The app requires the CDK package to run.



3. How long, in hours, did it take you to complete this assignment?

About 10 hours.



4. What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.

I consulted two angular blogs while making this app, one for how to create a drag-and-drop component and another for how to upload files. In addition, Google Gemini was used to help write two functions for a signal of type <string[][]>. Specifically, these two functions were "addNewTier()" and deleteTier()" inside of the app.ts script.

https://angular.dev/guide/drag-drop

https://blog.angular-university.io/angular-file-upload/



5. What classmates or other individuals did you consult as part of this assignment? What did you discuss?

No classmates or individuals were consulted.



## Requirements
### Overall
6. How many assignment points do you believe you completed (replace the *'s with your numbers)?

10/10
- 1/1 Styling
- 1/1 Re-used Component
- 0/1 Multiple pages
- 2/2 Interactivity
- 3/3 Advanced feature
- 2/2 Use of design/ accessibility principle (1 base + 1 bonus)
- 1/2 Overall compelling submission (1 base + 1 bonus)

### Part 1: Styling
7. In a couple of sentences, describe what **styling** you applied to your app to differentiate it from your framework's default components. Make sure to point out your colors, font, and other CSS property.

**Colors:** My app uses a white, gray, and purple color scheme. White is used to outline the entire tier list, gray is used for containers, and purple is used for clickable buttons and text boxes.

**Font:** My app uses the font "Montserrat" for all buttons and text boxes.

**Other CSS property:** My app uses font weight to embolden text, border radius to cut squares into rounder shapes, and cursor specifications to change the user's cursor (such as showing the move symbol when hovering over a tier list image).



### Part 2: Basic features
In a couple of sentences each, describe your app's ...

8. re-usable components.

The two re-used components were "tier-image" and "tier-header". The tier image component is the square image that appears whenever the user uploads a file, and contains a string that represents the image the user uploaded. The tier header component is the purple box that appears at the start of every tier, and contains a string that the user can click and type into to create a title for that tier (such as "A" or "C" tier).



9. pages.

There is only one page for this app. The page contains a title, the tier list, and two buttons, one for uploading files and another for adding new rows. Every tier also has an 'X' button next to it to delete the tier and its content.



10. interactive feature(s).

The user is able to click and drag uploaded images to place them into tiers of their choosing. In addition, the user is also able to click the headers of each tier to type their own title for them.



### Part 3: Advanced feature
11. What advanced feature did your app implement? In **about a paragraph**, describe the feature, making sure to justify how it meaningfully impacts the user experience.

I used a native device resource, specifically the ability for the user to upload images off of their own device. I wanted this tier list maker to be completely customizable instead of being reserved for one specific game or media, so in order to make it as general as possible, the user can upload their own images to make a tier list of whatever they choose. This also allows the user to make their tier list as big as they would like, as there is no limit to how many images a user can upload.



### Part 4: Design & accessibility
12. In about a paragraph, describe the design or accessibility principle that your app demonstrates, making sure to justify both **WHY that principle mattered** to prioritize for your app specifically, and HOW that principle is demonstrated in your app's functionality.

My app is designed to be responsive. If the user shrinks the window down, every tier will perfectly wrap to fit the newly shrunken space instead of being cut off screen. In addition, all buttons on the screen will fit inside the page and stack on top of each other if necessary. Having a responsive design for this app was important to me as it was necessary to allow the user to upload as many images as they wanted. Even with an extremely large monitor, there is only so much space a single tier contains, and if a user wanted to create a tierlist with over 100 images, they would eventually go off screen at some point.



