# Jenary Charles — Personal Portfolio Website

A responsive three-page personal website introducing me, my Information Technology studies, my interests, and the areas of technology I would like to explore.

## Pages
- `index.html` — homepage, introduction, time-based greeting, and live clock.
- `about.html` — background, strengths, career interests, and expandable information.
- `hobbies.html` — interests with a live search/filter.

## JavaScript enhancements
The website now includes five JavaScript features:
1. **Dark/light mode toggle:** changes the website theme when the visitor presses the button. The selected theme is saved in the browser with `localStorage`.
2. **Time-based greeting:** checks the visitor's local hour and displays a morning, afternoon, or evening greeting.
3. **Live digital clock:** displays the visitor's local time and updates every second.
4. **Hobby search:** checks the text in the search field and hides hobby cards that do not match. It also updates the number of visible results.
5. **Show more section:** expands or collapses extra information on the About page when the visitor clicks the button.

The JavaScript is stored in the external file `js/script.js` and is linked to each page using a script element with the `defer` attribute.

## Technologies
- HTML5
- CSS3
- JavaScript
- Git and GitHub

## Folder structure
```text
jenary_personal_website/
├── index.html
├── about.html
├── hobbies.html
├── style.css
├── README.md
├── js/
│   └── script.js
└── assets/
    └── images/
        └── jenary-profile.webp
```

## Run the website
Open `index.html` in a browser, or open the project folder in Visual Studio Code and use the Live Server extension. The theme toggle, greeting, clock, hobby search, and About-page expand button run in the browser. The hobby photographs are hosted externally, so they require an internet connection.

## GitHub workflow for this assignment
Use the existing repository from the previous assignment. Before making changes, switch to the latest `main` branch and create a new branch named `feature/javascript-enhancements`. Complete and commit the JavaScript work on that branch, then push it to GitHub. Create a Pull Request with `main` as the base branch, review the changes, and merge it only after testing. Do not claim the branch or Pull Request is complete until those actions have been carried out in GitHub.

Example commands (run from the project folder after connecting the existing repository):
```bash
git switch main
git pull origin main
git switch -c feature/javascript-enhancements
git add .
git commit -m "feat: add theme toggle and time greeting"
git add .
git commit -m "feat: add hobby search and expandable about section"
git push -u origin feature/javascript-enhancements
```

## Reflection (150–250 words)
For this assignment, I added five JavaScript features to improve the way visitors can interact with my personal website. The first feature is a dark and light mode button, which changes the page colours and saves the visitor's choice in the browser. I also added a greeting that changes depending on the time of day and a digital clock that updates every second. On the Hobbies page, visitors can search for an interest, and JavaScript filters the cards to show matching results. The About page has a Show More button that reveals extra information when it is clicked.

One challenge was making sure the JavaScript only runs on pages that contain the related elements. I used element checks before adding event listeners so that the shared script can be linked to all three pages. I learned how JavaScript can select HTML elements, respond to events, change text, and update element visibility. I also practised using browser local storage to keep the theme choice. The assignment helped me understand why a separate JavaScript file makes a project easier to organise. I still need to complete the branch, commits, Pull Request, and final screenshots in my GitHub repository as part of the submission process.
