# The Project

Every few years I build a new personal website. The goals are:
- to give an overview of my skills via concrete experiences
- to engineer outside of my current comfort zone
- to have the website itself show off my skills
- to infuse some whimsy into the experience

The biggest challenge is deciding how to convey my varied skills and experiences in one place. This includes asking myself the question: **should** it all go in one place?

Being multidisciplinary is a double-edged sword: it's seen as a boon to some and a fault to others. I've decided to lean in anyway!

# The Design

## Visual Themes
Not only did I decide to include all the disciplines in the website, this variety is its core visual theme.

Each discipline is given its own color, resulting in the website's colour scheme. People may visit my website for different reasons -- ideally, the colors will lead them to the information that they're searching for. Follow pink for programming! Follow blue for game dev! Etc. etc.

I realized later on that the 5 disciplines can correspond to the 5 letters of my name, resulting in my logo:

![The website logo: the name "vicky" in lowercase, with each letter surrounded by a circle of a different colour.](/media/logo.png)

It's me: I'm made up of all these things!

# The Implementation

I mocked up the initial designs in Figma, and returned to Figma when I found that certain pages weren't looking as I'd hoped after being populated with different project data.

![Figma screenshot displaying various design alternatives of the website.](/media/personal-site/figma2.png) *Some ideation mock-ups from my Figma board. Nothing crazy, since it's only me working on this project.*

The final site I built in React and Typescript, pulling static data from JSON and Markdown files. The background animations were created using Paper.js, a drawing library built upon HTML5 Canvas.

I decided to work from scratch rather than relying on AI-generated code, as one of my goals was to brush-up on my web development skills. Updating the site a year later, I used copilot to prototype different ways to display images on the Art page, and to implement the final ArtGallery component.

# Additional Work

If I keep tinkering here, these are the next things I would do:
- Add interactivity to the floating background bubbles, and additional visualization options.
- Improve the algorithm for spacing the floating bubbles. I currently use a straight-forward, square-based grid, but I could try something more sophisticated like Poisson-Disk sampling or Voronoi partitioning.