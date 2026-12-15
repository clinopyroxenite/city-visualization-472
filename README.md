# Visualizing the city – Charlotte, NC

Files: `city-of-charlotte.html`, `city-of-charlotte.js`

## What I make

In this assignment I make a simple proportional symbol map of Charlotte, North Carolina with p5.js. Charlotte is the city that we want to live in one day, so we choose it. The city boundary is very generalized, only 7 sides, because the assignment say five sides is already fine and I want it still look a little bit like Charlotte shape.

## Method

1. First I look at Charlotte on the map (Google Maps and OpenStreetMap) to see the general shape of the city. Then I pick 7 corner point and write them as x and y in the canvas coordinate. In the canvas, (0,0) is on top-left and y is going down, so I need to be careful when I put the point for the north part of city (smaller y).
2. I draw the city polygon with `beginShape()`, `vertex()` and `endShape(CLOSE)`. The fill is light orange and the stroke is brown.
3. For the two proportional symbol, I use two values: Uptown = 200 and University City = 100. So one is two times the other. I put them inside the boundary, Uptown in the middle (because it is downtown) and University City in the north-east (because in real life it is there).
4. The symbol color is red, different from the city color, like the assignment ask.
5. For the size, I not just make the diameter two times bigger. I search online and find that for proportional circle, the **area** should follow the value, not the diameter, because people see the area of circle. So I use `diameter = k * sqrt(value)`. Because of that, the 200 circle is about 1.41 times wider than the 100 circle, but the area is two times.
6. Challenge part: all the point of the city are written as offset from two variable `cityX` and `cityY`. So if I change only these two variable, the whole city and the symbols move together. I also put incremental assignment inside `draw()` (`cityX += speed` etc.) so when you hold the arrow keys the city is moving on the canvas.
7. Last I add a small legend box that say what the red circle mean and how to move the city.

## Findings

- Using canvas coordinate is a bit confusing at first because y is upside down compare to a normal map (north is smaller y).
- Writing every point as an offset from one centre point is very useful, because the map can move just by changing one or two variable. This is similar to how real web map do panning.
- From what I read online (for example the Axis Maps cartography guide on proportional symbols), scaling the area by the square root is the common way, because if we scale the diameter directly the big circle will look much more than 2 times bigger.

## Sources I used

- p5.js reference for `beginShape`, `vertex`, `circle`, `keyIsDown`: https://p5js.org/reference/
- Axis Maps, Cartography Guide – proportional symbols: https://www.axismaps.com/guide/proportional-symbols
- OpenStreetMap to look the shape of Charlotte: https://www.openstreetmap.org
