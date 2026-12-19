# Guess my Number - MrDEV
Play it at: https://misterdesigner77.github.io/guess_my_number_msdev7/

<img width="1920" height="947" alt="guess_my_number" src="https://github.com/user-attachments/assets/bb7361cc-3a9c-4b8f-a503-11a952187efd" />

## The game

The Guess My Number game is a very exciting project to me, since it is my first project using **JavaScript with logic purposes**. It was proposed by Jonas Schmedtmann in his JS course. In his example he used a retro like design to the game, I decided to start from scratch in html (since it is also a point of study for me) and introduced the **Japan Style** to the game.

## My decisions

I used another approach for the HTML and CSS structure, I left the **Modern CSS Display** in the side and used a more manually approach with position and translate. It had the downside of not being as responsive as it could be but, in this case where I created the design in the HTML and there are elements piled on each other, I dont think that it was a bad idea. In the end, it was a nice experience!

### JavaScript decisions
- I used a Debug flag to help me switch between modes. It added a few lines of code but it was totally worth it, in large scale its a must
- I tried as much as I could not to repeat myself in logic, making use of functions to write code once, like the **setup** function that brings the game to its start value
- The **preventDefault** was something I had to look up in documentation, it was used to prevent browser reloading, since the game is happening in the frontend, the reload was always reseting it
- It's my first JS project and I felt that it gets messy fast, with that much of variable declaration to assign the html's elements. I fastly felt the necessity of separating it in blocks divided by comments that helped me to go across the code. In the end it fixed a bug, the score variable was being declared out of setup function and it was easy for me to spot in the middle of the code.

## The future of the project

I'm happy with my organization and with the level I could reach in the time I took to finish it, I could feel that I was really **'speaking frontend'**. For the future I expect diving deeper in **reponsive design**, taking strategies to code as eficiently as possible thinking about **all the situations** my  code has to work in. I'm also looking forward to master CSS animations, since its a game, it will be nice to have some reactions for user's actions.

## How to run it
```bash git clone git@github.com:misterdesigner77/guess_my_number_msdev77 ```
Then open `index.html` in your browser

I hope you enjoyed it! MisterDEV
