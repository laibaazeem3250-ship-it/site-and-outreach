---
title: "What I Learned Building a Java Paint App"
date: "2026-12-26"
draft: false
---

# What I Learned Building a Java Paint App

I developed a desktop Paint application using Java Swing and Graphics2D to practise object-oriented programming and understand how graphical user interfaces work.

Before building this application, I was more familiar with writing programs that accept input and display text. A graphical application introduced a different challenge: users interact with buttons, sliders and a drawing area instead of following a fixed sequence of instructions.

## Building the drawing area

The main feature of my application is a canvas where users can draw. I used Java's Graphics2D functionality to display strokes and shapes. This helped me understand that drawing on a screen involves more than simply displaying an image. The application must respond to user actions and update the canvas accordingly.

I added freehand drawing so users could move the mouse and create lines. I also included line and shape tools to make the application more useful than a basic drawing area.

## Adding tools and controls

I implemented an eraser, a colour picker and a brush-size slider. Each feature gave me another opportunity to practise handling user input.

For example, changing the brush size should affect the next stroke rather than requiring the user to restart the application. This helped me think about how an interface should respond immediately to changes.

I also added a clear-canvas feature and the ability to save drawings as image files. Saving was especially useful because it allowed users to keep their work outside the application.

## A small Java example

One important part of a graphical application is responding to button clicks. In Java Swing, an action listener can handle a user's interaction.

```java
JButton clearButton = new JButton("Clear");

clearButton.addActionListener(e -> {
    canvas.repaint();
});
```

In this example, the button is created with the label Clear. When a user clicks it, the action listener requests the canvas to repaint. In a complete drawing application, the clear operation would also remove the stored drawing data before repainting. This distinction helped me understand the difference between refreshing a component and changing the data it displays. It also showed me why the interface and the underlying drawing data must work together.

This example helped me understand how interface actions connect to program behaviour.

## What I learned from the project

One important lesson was event handling. A button does not perform an action just because it appears on the screen. The program needs to listen for the user's interaction and execute the appropriate code.

I also gained practical experience with Java Swing components and Graphics2D. Combining these features helped me understand how different parts of a program work together.

The project was not just about making a drawing application. It was an opportunity to turn programming concepts into something interactive.

Building this Paint app improved my confidence with Java and encouraged me to explore more desktop applications. I would like to improve it further as I learn more about software development.
