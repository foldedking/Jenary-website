# Jenary Charles — Personal Portfolio Website

A responsive three-page personal website built with HTML5 and CSS3.

## Pages
- `index.html` — homepage and introduction.
- `about.html` — background, studies, personal strengths, and career interests.
- `hobbies.html` — open-world games, first-person shooters, puzzles, chess, and manga.

## Folder structure
```text
jenary_personal_website/
├── index.html
├── about.html
├── hobbies.html
├── style.css
├── README.md
└── assets/
    └── images/
        └── jenary-profile.webp
```

## Run the website
Open `index.html` in a browser, or open the folder in Visual Studio Code and use the Live Server extension.

## Images
- `assets/images/jenary-profile.webp` is the portrait supplied for this website.
- The hobbies page uses externally hosted illustrative photographs from Unsplash. An internet connection is required to load those images.

## Design and accessibility
The design is intentionally simple and suitable for a college student learning web design. It uses a small colour palette, plain system fonts, straightforward cards, and minimal decoration. The pages use semantic HTML landmarks (`header`, `nav`, `main`, `section`, `article`, and `footer`), descriptive page titles, and image alternative text. A shared stylesheet keeps the pages consistent. CSS media queries adjust the navigation, cards, and page layouts for desktop, tablet, and mobile screens.

## Suggested Git workflow for the assignment
The ZIP contains the website files, not a preconfigured Git remote. In VS Code, open the project folder and run:

```bash
git init
git add .
git commit -m "Add responsive personal portfolio"
git branch redesign
git switch redesign
# Make and commit any further redesign changes on this branch.
git add .
git commit -m "Refine portfolio content and responsive layout"
```

Then publish the branch to your GitHub repository, open a Pull Request from `redesign` into `main`, and merge it after checking the preview. Use meaningful commits as you work rather than making one large final commit.

## Reflection (150–250 words)
Redesigning this website gave me an opportunity to present more than a basic introduction. I organised the content into three connected pages so visitors can move from the homepage to my background and then to my interests. The About page explains that I study Information Technology at T.A. Marryshow Community College and that I am interested in cybersecurity and web design. It also highlights qualities I try to apply when learning, including independence, analytical thinking, and problem-solving.

I used semantic HTML elements to organise the content and one shared CSS file to style all three pages. I kept the design simple by using a limited colour palette, regular fonts, basic layouts, and only a small amount of decoration. I used CSS grids and media queries to make the pages adjust to desktop, tablet, and mobile screens. My portrait is stored locally in the project folder, while the hobbies page uses external photographs for examples. This project gave me practice with organising website files, using image alternative text, and adding comments to explain parts of my CSS. I still need to test the pages at different screen sizes, check that all links work, and complete the Git branch and Pull Request process. Making the changes helped me understand how small design choices can make a website easier to read without making it look overly complicated.
