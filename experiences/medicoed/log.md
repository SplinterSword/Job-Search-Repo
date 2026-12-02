# Medicoed and Prasha

Day 1

- Create the github repo for the frontend
- Change the landing page logo
- Backend setup
- Run the backend first and hit the signup api, then add the id from the payload to the cookies and the signup to the frontend should work.
- The overview should be removed and replaced it with dashboard picture
- change “about” to “Pricing”
- Use the white label code to run the medicode frontend and redirect all buttons to the landing page
- Add “Base_URL” to the frontend
- Run the basic features as soon as possible and then work on whatever i want

Day 2

- Fixed the file architeture of the frontend and refactored almost all of the code to make the file structure more scalable
- Integrated the pricing page from the white label and change its css to match the theme of the website
- Integrated all of the dashboard and its subpages from the white label

Day 3

- Fixed the css of all of the dashboard pages to match the theme of the website and made sure it is responsive.
- Implemented the sidebar functionality and make fixed it’s css as well.
- Fixed a bug relating to theme change in the header file

Day 4

- Created the login and signup modal for the frontend
- made it so that it automatically opens when we go to the dashboard without login or signup
- read the backend and connected the necessary endpoints to make the login work
- Made sure that the login and signup is working with data being automatically stored in appropriate place so that it can be accessed easily

Day 5

- Made sure to fix the Notes generator css to make it responsive and to so we can actually close it
- made the side bar responsive so that it hides when viewport is less and implemented buttons to open it with animations
- read the backend properly to figure out why dashboard showed to login even after login
- made the necessary changes all the apis give response and dashboard can see whether I have logged in or not.
- Implemented stripe api to the pricing page.

Day 6

- change the logo in footer
- all titles in dashboard page will have font weight 500 and font size not more than 2 rem
- include the case studies and community pages also and do not change anything there except the colours
- remove the cards UI for pricing for the first 2 card and only keep the stripe embedding
- in the dashboard page, remove the get started button when the user is logged in and instead show a profile icon (for now do not add any action there)
- in home page in final cta section, for now comment out the view demo button and instead of start free make it start now and actions same as the header start now button
- in the footer comment out the about us and contact and also the social buttons
- for the notes tab (that opens from sidebar tab switch), use full screen width reduce horizontal padding

Day 7

- Changed the title font
- Implemented Logout Button
- Found the major flow in the login backend api which totally depends on what we pass during during api call which is fetched from the local storage.
- Temporary fixed the major flaw i found by making every user active.
- Improved the css of community page
- Added terms of conditions and privacy policy pages
- Checked there is no mention of cognitive sprints
- Fixed the scroll animation in the HomePage.js for different viewports

Day 8

- Mostly consisted of fixing css irregularities throughout the whole website like small changes to spacing and all and making the design consistent
- changed the whole layout of case study page to also have a response window.

Day 9

- Website hosted
- make the font size in the dashboard page consistent and take the first “welcome to the dashboard as a reference” (font-weight = 500, size = 2rem)
- reduce the size of the heading of case study page (font-weight = 500, size = 2rem)
- disable the animations of the 4 buttons in homepage
- increase the padding top of response window in case study page and make the headings smaller and font-weight consistent
- keep 2x2 in intial preparation
- modify the chat window page to be more like chatgpt with collapsable history tab on the left
- give the score in the quiz generator for the questions
- all of the dashboard pages should have a topic text input(optional)
- the popup in flashcard generator should be in the middle of the screen for every dimension
- instead of “select document” make it to “search and select” in the dashboard where necessary
- made the dashboard api endpoints more robust.
- Fix the css of community page background during light theme.
- Enabled Live updates in Community page when a post is posted with toast instead of alerts.
- Made AIChat responsive

Day 10

- Created a whole architectural diagram and designed a whole new feature which is chat history functionality.
- figured out how it will flow from frontend to backend for this feature
- designed the api endpoints need for this feature
- Created mongodb schemas and relations for both chat session and chat messages and what cardinality relations they have with each other for this feature to work.
- Figured Out how do I achieve the best performance possible by not creating large documents but splitting chat messages into seperate documents.

Day 11

- Implemented the diagram completely

Day 12

- Got shifted to a new project called PRASHA which is a platform similar to coursera for now
- Mentor not being able to see the applied students after it was verified by prasha admins
- Check if mentors are able to accept the students and the students are only enrolled if both the payment and mentor conditions are met.
- after you fix the mentor issue test the research room functionality and see if it works and if it doesn’t make sure it is created if the number of slots for the research paper is filled or the mentor manually creates it, update the ui for the student to show the enter room button after room is created. (done)
- Fix the small ui changes in /internal/prasha and all the issues related to it earlier.
- change the title logo to prasha logo

Day 13

- when Course is completed the completed status is not reflected in the database or anywhere else (certifcate page, continue button, etc)
- Made a whole new certificate feature
- once the course completion issue is done go through the certificate page to check and fix ui issues
- In medicoed (previous project) found and try to fix “service unavailable issue” (I was told to leave this issue)

Day 14

- Started working on the research room chat feature
- Realised that there is no way for students to enter the chat room
- Made it so that if the student is fully accepted in the chat room then he can enter the chat room from the research page
- after I made sure that the students can enter the chat room, I tried to patch the existing chat feature and file sharing feature to make it work but still wasn’t able to enable realtime updates
- finally gave up and decided to revamp the whole chat system and file sharing system
- first I deleted the only chat backend implementation and then reimplemented it to make it work.
- after I saw that it worked I decided to reimplement the file sharing system and make it work
- I also enabled users to view, download and search the uploaded file in the frontend
- after I tested every thing to make sure it worked
- after I made sure that everything worked perfectly then I decided to revamp the whole frontend UI to this to make it more user friendly. :-

![image.png](Medicoed%20and%20Prasha/image.png)

![image.png](Medicoed%20and%20Prasha/image%201.png)

Day 15

- Just completed the video chat feature and screen share in the research chat room using live kit
- completed and enhanced the UI of that video chat feature room
- found a bug in chrome where camera is not being shared.
- Fixed that bug

Day 16

- Got access to the gcp account of the organisation.
- Created optimised docker files for both prasha backend and prasha frontend (24mbs)
- Deployed both on GCP.
- Fixed the Medicoed “service unavailable” bug in medicoed.

Day 17

- Created a feature document of the soft skills we can extract from the case study/investigation, medical OPD, and Emergencies case pages in medicoed.
- Changed all occurences of the name "PRASHA" to "PRASHA CoRe" in the frontend
- ⁠checked if the logo is different.
- Created an algorithm to generate OTPs during signup, made sure that the OTP expires after 10 mins.
- Saved the OTP records in a new collection and made sure to delete the document in the collection after sending it to user to avoid duplicate OTPs
- Set up an SMTP server to allow email sending by the backend
- Set up an email sending function to send OTPs to the user and also to send other email messages in the future.
- changed contact details and added company address

Day 18

- Found out the the medicoed deployment was not working properly again
- Decided to change the whole infrastructure of the deployment
- Implemented Lazy Loading for Sentence Transformer Model to avoid server overload and failed request
- Fixed many Frontend bugs in Medicoed
- Deployed frontend and backend seperately
- Made some UI changes in the mobile view of Medicoed.
- Removed all the Neuro-Anatomy white label files from the Medicoed
- Deployed the of Medicoed again with the changes
- Deployed Prasha Frontend and Backend again with the new changes

Day 19

- Made one small change in the Prasha UI
- Implemented a whole new waitlist feature which allows orgs to control when the course is published, upload any additional documents and showing it in the prasha dashboard allowing students and users to waitlist for it.
- Fixed many bugs relating which was caused by implementing this feature by reading the codebase thoroughly.
- Made it so that when the course is finally published emails are sent to the users who waitlisted for the course telling them to enroll.
- Suggested making a new CI/CD workflow for Continous Integration and Continous Deployment
- Got Approved from my manager

Day 20

- Started implementing the CI/CD workflow.
- created the GCP service account and GCP sercrets with minimal permission for security for prasha
- created the GCP service account and GCP sercrets with minimal permission for security for medicoed
- A priority task came so have to switch on changing the UI of the certificate template with new design given to me and fixed many bugs related to it.
- Allow the universities to add their logo and id which are also shown in the certificate
- Switch back to the github CI/CD workflow work

Day 21

- Completed the github workflows for the frontend and the backend for both of the projects
- Got introduced to a new employee which now I have guide and assign work accordingly, we got to know each other
- made changes to the main repo so that now moving forward it will be easier for both of us to work together, by cleaning up the code and making the main directory of both the projects the single source of truth.

Day 22

- Researched about payment options to allow both indian and international payments
- went through the opd pdf (part of the new case study overhaul) and the wireframe and start implementing the frontend till history taking
- Tested medicoed before changing the file structure of the main medicoed repo

Day 23

- committed to file structure overhaul in medicoed as everything checked out
- now since I have someone who will be working with me I had to setup the main repos in such a way that we don’t affect the main production branch while working on the new overhaul case study, all the while able to sync changes easily with each other.
- Now I finally started working on the OPD frontend.
- Created the main page of the case study showing three labs OPD, Investigations, and Emergencies

Day 24

- created the frontend of main page of OPD lab where we choose department and mode
- then created the second page for the OPD realtime simulation since we don’t we will implement other things later, this page shows cases to choose from.
- Since now I have someone who I have to teach, I gave him the opportunity on the frontend of the last page with details and a simple response window
- after a while I reviewed his work but he made some mistakes and I guided him to correct it
- taught him about git possibilites and how he can easily revert his changes and start again
- I was also asked to find ways to create a mobile app for prasha
- created a doc which list out every approach and gave pros and cons and then handed it to my supervisor
- she choose capacitor

Day 25

- Started working on capacitor mobile port
- Couldn’t test on IOS because didn’t have a mac and couldn’t test on android cause the android studio kept crashing
- figured out that the display I have for mobile viewport in the web will be shown as it is in mobile
- so started searching for frontend bugs if the website was ran in that viewport
- found the bugs in dashboard and research chat room
- fixed those bugs
- Now also made the last screen of the Medicoed OPD LAB with response window, collapsables, etc as the person under me couldn’t do that and I had to me a deadline

Day 26

- optimised the frontend code for android build
- build the android apk and tested it with proper name and icons
- started working on the history taking page of medicoed
- it have two sections, first is the main window and second is the response window of the history taking section (different from the sidebar response window)
- main window have a search bar and a list of questions for the user(pregenerated) and change the list of questions based on what user is typing (closest match)
- it should have an avatar (sticky on bottom right) representing the patient and it tells new information about the disease in a random time (not done-will implement later)

Day 27

- Started working on the IOS version of prasha
- attended a meet to see the initial draft of ios in action
- mostly good but found out that there is a notch in iphones which overlap the header
- found a reponsive design edge case in ipads landscape breaking the research chat room UI

Day 28

- Made a mistake and broke production while mistakenly pushing the changes of a colleague into the main branch
- Fixed that mistake before anyone noticed using git version control
- Started working on the investigation labs part of the case study
- Created a new backend endpoint to generate the report like the cbc report
- Changed the frontend to show that generated cbc report
- For imaging of each category, found the relavant dataset for our use

Day 29

- Made a plan as to how I will design the rest of the OPD sections
- I made it so that every user action is stored with a meta tag which store the time take, type of action, sequence number, etc as I planned to use these data to calculate signals and rate the performance later.
- implemented Physical Examination and Laboratory test page in the site
- Find open source datasets for ECG lab, compile a list
- Find open source datasets for investigations (imaging), compile a list

Day 30

- Got access to a new wordpress website
- fix the access issue after the free trial runs out
- make it so that users can’t download pdfs
- see if we can convert this website to an app
- in the checkout page make sure the text is in the center

Day 31

- Made final and diffential diagonosis screen where there are two sections final and differential diagonis each diesease should have there types and user should give justification for both primary and differential diagnosis, in differential diagonsis give the user to add more diagnosis and name that option “Add” and a summary page with animation
- Made prescriptions screen where there are two categories pharmacological and non-pharmacological with custom prescription and summary page with animation
- made a way to allow the user to switch to different steps from a ui component at the top with arrows

Day 32

- Made the handover and followup page completely
- changed the placement of the both the side bars to a new positions
- made a local storage tracking the step status (whether the step is pending or completed)
- use the step status to dynamically display a “generate report” button when all the steps are completed
- Made a country page at the start of the opd flow allowing users to select which countries guideline do they want to follow and how they will be judged
- Started working on the medicoed backend

Day 33

- Made many optimizations to frontend and fixed many bugs including state updates, real time sidebar updates, etc.
- created a baseline structure of when and how the attempt will be stored in the mongodb database, this included all the necessary fields needed to store the attempt information, how the steps will be stored, all the meta data, how the sidebar user input will be stored, etc.
- Created a scalable scaffolding code which takes care of storing the meta data, attempt information, update that information, in a consistent and scalable way, so that the main scoring system can be easily built on top of it.

Day 34

- First I had to figure out the exact specification of what we need from the scoring system, and all the required formulae needed to update the scores.
- Made an architectural diagram for the flow of things and at what points the score is updated, and when the scores after each step are changed
- Seperated the single attempt scoring from the global scoring so that if a user with a long history of excellent performance, able to see that this one attempt is bad but his global score remains fairly judged.
- Created a report feature doc for all of this to show it to my supervisor

Day 35

- I added a resume feature to the opd flow in case the user wasn’t able to complete his attempt, I came up with the idea as I thought it was something the application needed.

Day 36

- Finally completed the backend of the report with where the report is generated by combining the scores, steps, meta data of the opd case flow and after that some of it is passed through and llm to generate text, advice, summaries, etc.
- Enhanced the json object of from the proposed docs to have a more indepth and comprehensive report and stored it in the mongodb database so it can be used later.
- Made the whole report frontend to display said json object in a beautiful manner with clear readiable report
- Made it so that the whereever a response is generated a loading animation is shown in the chat window leading to better UI experience (UX).
- Deployed the backend and the frontend for testing in the test links so my supervisors can easily test it without setting it up.

Day 37

- Made the backend to form the comprehensive json object for the frontend

Day 38

- Made the fully functionally user profile page

Day 39

- Made it so that now user can see their previous attempts by making the appropriate endpoints and fetching the data
- Now there is a loader instead of text everywhere there is an api call
- changed the css of the dropdown menu in diagnosis
- Removed the + sign from + Add Advice in prescription page, change “Switch tab” to “Switch Prescription Tag”
- If there are no drug prescription then show a button to transistion it to that slide of the prescription page, “finalize” change to “Submit Prescription”
- in going back instead of “Switch Category” change it to “Switch Laboratory Category”
- instead “save” change “save and review” and instead of “finalize” say “submit diagnosis”
- after submission instead of the first page redirect it to the next page which is prescription
- added prev and next at the bottom of the screen in opd flow
- Reduced font weights slightly for headings in cases folder and opd

Day 40

- Provide the way to generate report or review in handover and followup page
- made the persist step async to avoid race conditons
- made fixes to the report css and many other places
- provided the json objects of all the opd data to the supervisor

Day 41

- Made the whole opd flow responsive for tablet, phone and laptop views
- Made the profile page also responsive

Day 42

- found that nobody is able to score more than 45/100 if the diagnosis is wrong as I choose a heuristic based approach of keyword matching and they didn’t match I capped the score at 45
- changed the heuristics based approach to a semantic based approach and also used llms for evaluation of final diagnosis
- In the report.js also show the correct final diagnosis and the user’s differential diagnosis and user’s final diagnosis

Day 43

- Created a view recent cases page in the opd flow and made it responsive.

Day  44

- Revamped the whole pricing page
- made and revamped the terms and conditions, refund policy and privacy policy page
- used the old case study as the light version
- tried to push all of the changes in main branch
- resulted in a lot of merge conflicts which i fixed
- push it into main
- push the whole overhaul case study page into the main production url
- disabled the investigations lab in the main link

Day 45

- made the checkout page and the payment page for medicoed to make sure that we meet all the requirements for the payU verification process
- moved every change in production and made sure that every link is working
- made sure that the refund policy, tos and privacy policy is intact for verfication
- now I am waiting for the verification to be completed

Day 46

- Removed the stripe payment from the website and the implemented the full payU payment gateway end to end

Day 47

- started working on backend refactor to remove all the spagetti code and it is taking time
- First I made a new file structure and plan.
- after migrating each part I tested if it was working by both manual and automated test I wrote.

Day 48

- Finally completed the migration just have to test it
- it didn’t work so I dropped it and revert the changes
- production break because of cors I don’t know why but fixed it by hard coding the cors urls
- deployed the payment functionality
- worked and completed for signup the otp verification just have to test ti

Day 49

- Tested the otp verification flow and found out that it works
- Used the current email sending flow to send success payment and failure payment mail on success or failure of the payment
- Found out that the payment mails are going in the spam because the Domain Keys Identified Mail (DKIM) wasn’t setup.
- Learned about DKIM and told my supervisor why the payment mails are going into spam (gmail usually considers all finance related mail spams, if there is no DKIM), and how to make a DKIM mail to avoid spam emails and why it works. Basically DKIM gives our mail a authentication key and layer so no one can impersonate us.

Day 50

- In “choose your mode” page removed all other options or the whole page and take it to the realtime simulation directly
- make the tooltip more prominent in handover and follow-up
- changed the background of the tooltip and make it so that it makes everything else dark and non iterectable till the person has not interacted with component of the flow that the tooltip is talking about.
- made tooltips for different directions to show different components in the tutorial.
- used different localstorage variable to see what tutorials are seen by the user and not showing those again.
- Using all of this made a complete professional interactive tutorial for the opd flow.

Day 51

- Pushed all of the changes to main production branch all of these changes live.

Day 52

- Worked on the plan to implement DBMCI (largest neet study platform of India) Intelligent Revision Engine by Medicoed which is a DBMCI-note-tuned AI layer that finds what students don’t know, detects what they are forgetting, and uses the right study tool to fix it. This is not a PDF-tool demo. DBMCI core ask is student preparation gaps + targeted recommendations, not just content generation.
- Researched about the new strageties about how implement ai into this feature to get better results as the team in the DBMCI is not able to implement it.
- Researched about how we can divide a task into small specialized modals and code instead of solely relying on the llms do it. This approach makes the process faster and more accurate and most importantly cheaper.
- The first step was to store the pdf as vector embeddings as they wanted no deviation from there notes so I created a simple rag pipeline which also divided the whole pdfs into specific fields using a model before embeddings.
- found that the pdfs are 100 pages long soo normal division of such a large content would be impossible without errors and hallucinations.

Day 53

- To fix the context problem I decided to implement semantic chunking to the pdf after parsing it to markdown and then converting each chunk into different types and fields and the storing the content with the appropriate meta data.
- Completed the rest of the plan and send that for review. It took a lot of time.

Day 54

- Fixed bug in production which was affecting email sending
- Added new field during Signup Org code with end to end implementation
- Attended a meeting to get the requirments of all the small changes required in the website and made a plan to implement them.

Day 55

- Made a plan for the frontend of the dashboard page for the organisation
- made sure that on logout all the opd flow status is removed from the localstorage and they are redirected to the home page. (My own enhancement)
- Changed the text of the login button to “Get Started for Free”
- made it so that main homepage hero section text in 2 lines
- removed rotating icons in home page
- In pricing page removed extra css for most popular plan
- Interchanged the position of Case lab section and AI-powered learning space section
- added the same cta as login below the description in hero section
- in elite plan changed the case study line into something more catchy with different glow css

Day 56

- Made sure that only the org role users can see and access the org dashboard by hiding and limiting the access to the page
- made the overview part for the dashboard page

Day 57

- completed the other 3 dashboard pages with are students , student details and finally the reports page

Day 58

- Completed the backend part of the all the pages in the organisation dashboard and for now made it so that all users belong to one organisation for testing
- used the existing backend data to make all the data for organisation dashboard and which where not available changed the backend to generate those for all users and ran a migration script as well to generate these data.

Day 59

- Was asked to totally revamp the learning dashboard page of medicoed and was asked to implement the plan I created for the DBMCI in medicoed as well.
- First I created a plan for the layout of the main dashboard
- showed it to the supervisor and she approved it

Day 60

- Removed the old implementation completely from the codebase and made sure that nothing is being broken in the process

Day 61

- Started creating the frontend pages for with mock data, created main dashboard page, pdf upload page, flashcard page for the frontend.
- Created the AI chat frontend component as well for the learning dashboard

Day 62

- Created some more frontend pages for the mindmaps

Day 63

- Developed a encrypted coupon system on top of a payment system and added expiries for plans
- made a script to add coupon codes easily
- checked the deployed the whole system and added two 20 percent discount coupon codes in the website
- Made it so that only a certain content is available with certain plans and enforce it with api protection in the backend and the also through the frontend
- wrote a script for company utilites which allows them to give access of everything basically the elite plan for 30 days to any user of there choice.

Day 64

- I recieved a comprehensive list of options for diagonsis, test, physical examination, etc soo I updated all the options shown to the user regarding this.
- I noticed that the cases generated with the help of ai were very similar to each other soo now I had to find out why that is the case and how can I generate varied cases
- I found out because I was solely relaying on the ai to generate cases it was always just preferring the most comman cases from the web and then generating them
- Since I had no database to work with so I can give insipration to ai models as my company didn’t have it I decided to make use of the different types of diagonsis from all the options available by giving a random slice of diseases and asking ai to generate cases based on that disease.
- During deployment I found out that the deployment was failing cause the microsoft medical modal I was using was now restricted so I had to make changes to the model used in the backend to make sure that the deployment doesn’t face issues. I am still in search for a better model.

Day 65

- Implemented the parallelization for faster processing of ocr data

Day 66

- [**feat: generate AI-powered headings and gap descriptions from weakness scan results**](https://github.com/100mya/medicoed-2.0/commit/fddb028c1fcabfdc8133e0ab56284c102cad09b0)
- [**feat: add weakness scan report view, cumulative gap accuracy, and prefilled study actions**](https://github.com/100mya/medicoed-2.0/commit/e4a786fab046e033eec727ccc39c65017e33eb15)
- [**fix(backend): retry unhealthy Neon pooled connections in db_vector**](https://github.com/100mya/medicoed-2.0/commit/ab4d545bb692e0908f128b68ed39058a68b02692)
- [**feat(frontend): SEO/GEO overhaul of public pages and homepage rebuild**](https://github.com/100mya/medicoed-2.0/commit/e6336e163037fd59191a8545536d68dbb32742e0)

Day 67

- [**feat(frontend): add build-time prerendering of public routes for SEO**](https://github.com/100mya/medicoed-2.0/commit/39f0476d870dff9a27f9d7117c6d96753546131c)
- [**feat(frontend): add security headers and sitemap for SEO crawlability**](https://github.com/100mya/medicoed-2.0/commit/89b80afc7b9a5c5c72782d857eea89d1007e2c52)
- [**feat(frontend): add show/hide password toggle to login modal**](https://github.com/100mya/medicoed-2.0/commit/ab2d1d783bc02c0ba8b5cf12e775c5c513088b4e)
- [**fix(frontend): wire 'Upload Your First Document' button to upload page**](https://github.com/100mya/medicoed-2.0/commit/f161b2a9c56a4daea39d67ca30a080d5961069bb)
- [**chore(frontend): replace em dashes with commas in homepage headings**](https://github.com/100mya/medicoed-2.0/commit/6eec7b559732bbf5597e747527f3c7683b932368)

Day 68

- Implemented the ai chat end to end with support for chat sessions and storing and tool calling, LLM reranking, Rag pipeline and everything in between, I also included that it cite sources of the documents.
- Implemented a system where I hash the content to make sure that if the same content appears again by the same user the upload is denied
- Implemented domparsing and markdown parsing as saveguards

Day 69

- Implemented Google OAuth Signin waiting for credentials

Day 70

- cleaned up the google cloud artifact registry to help reduce the bill
- Now created pipelines so that both the test env and the real prod env can cleanly be seperated

Day 71

- created a full technical document for the web app to present it to the team

Day 72

- Added parallel uploads so that the user isn’t blocked at all while the files are being uploaded
- removed the test deployment for now
- opd case sitmulation remove sbar and in non pharmacological make it multi select and add button is visible always and move the user to added advice and check the flow and back flow of opd
- sort google login
- add save option in flashcards and mindmaps
- investigation bug with 0 scoring done
- view report back button should redirect to report list is done

Day 73

- Added an admin panel where you can make coupons and attach influceners to the coupons allowing influncer collaboration

Day 74

- Added another admin panel where you can invite organisations and then they can invite there own participants with many to many relationship, using invite links and email sending
- repurpose the organisation page for this and showing organisations.
- Worked on the enabling the oauth signin using google and made it working
- added the ability to delete the cohorts/ctt programs

Day 75

- History of the steps in the reports (done)
- reports downloadable (done)
- references in the reports
- fix responsiveness and make mobile app using capacitor (done)
- naming for weakness scan and change the negative titles to something positive (done)
- seperation of diagonsis (done)

Day 76

- Attended the meeting and provided Ideas as to how to grow the startup
- Saw the whitelabel document and checked if we could add anything more to make the product better
- helped in deciding the pricing for the upcoming white label deal

Day 77

- Worked on the frontend of a new emergency lab feature where users have limited time in tense situations to save the patients and every action they take can save patient or make their conditions worse
- after completing the frontend I send it for review
- Took part in another meeting with a potential client and I suggest the client a platform which can combine medicoed and prasha and then taylor the platform according to there needs which they like very much and we might be moving forward with the deal.