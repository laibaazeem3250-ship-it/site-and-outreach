---
title: "What I Learned Building a Java Paint App"
date: "2026-12-26"
draft: false
---

# What I Learned Building a Java Paint App

One problem I had to think through while building my Java Paint application was the difference between clearing the drawing and simply refreshing what appears on screen. The Clear button needed to remove the stored drawing data, not just repaint the canvas. I built the desktop application with Java Swing and Graphics2D to practise object-oriented programming and understand how graphical interfaces respond to user actions.

Before building this application, I was more familiar with writing programs that accept input and display text. A graphical application introduced a different challenge: users interact with buttons, sliders and a drawing area instead of following a fixed sequence of instructions.

## Building the drawing area

The main feature of my application is a canvas where users can draw. I used Java's Graphics2D functionality to display strokes and shapes. This helped me understand that drawing on a screen involves more than simply displaying an image. The application must respond to user actions and update the canvas accordingly.

I added freehand drawing so users could move the mouse and create lines. I also included line and shape tools to make the application more useful than a basic drawing area.

## Adding tools and controls

I implemented an eraser, a colour picker and a brush-size slider. Each feature gave me another opportunity to practise handling user input.

For example, changing the brush size should affect the next stroke rather than requiring the user to restart the application. This helped me think about how an interface should respond immediately to changes.

I also added a clear-canvas feature and the ability to save drawings as image files. Saving was especially useful because it allowed users to keep their work outside the application.

## A real example from my application

In my `PaintApp.java` file, the Clear button is connected to the canvas clearing method with an action listener:

```java
clear.addActionListener(e -> canvas.clear());
```

The `clear()` method changes the canvas and refreshes its display:

```java
public void clear() {
    g2.setPaint(Color.WHITE);
    g2.fillRect(0, 0, getWidth(), getHeight());
    g2.setPaint(currentColor);
    repaint();
}
```

The method first selects white, then fills the canvas area with that colour. It restores the current drawing colour afterward and calls `repaint()` so the display is refreshed. This helped me understand that repainting alone does not erase a drawing: the canvas must first be changed. The example also shows how a button action connects the interface to the drawing logic.


## What I learned from the project

One important lesson was event handling. A button does not perform an action just because it appears on the screen. The program needs to listen for the user's interaction and execute the appropriate code.

I also gained practical experience with Java Swing components and Graphics2D. Combining these features helped me understand how different parts of a program work together.

Building the application helped me connect event handling, graphics and user controls in one working interface. Instead of treating these topics as separate concepts, I could see how they combine to support a user's drawing actions.

Building this Paint app improved my confidence with Java and encouraged me to explore more desktop applications. I would like to improve it further as I learn more about software development.

## Screenshot of the Java Paint application

This screenshot shows the Java Paint desktop application from my project. It provides a visual example of the interface and drawing tools discussed above.

![Screenshot of my Java Paint application](/images/java-paint-app.png)
