# SiviQuantLabs-Challenge
# 2D Dieline to 3D Box

A browser-based application that converts an uploaded 2D packaging dieline into an interactive 3D box.

## Features

- Upload and preview a dieline image
- Generate a flat 3D box net
- Map sections of the uploaded dieline onto individual box panels
- Animate the flat net into a folded 3D box
- Rotate and inspect the model using mouse controls
- Reset the model to its initial state

## Tech Stack

- JavaScript
- Three.js
- HTML
- CSS
- Vite

## How to Run

1. Clone the repository:
   git clone https://github.com/SravyaVadapalli/SiviQuantLabs-Challenge.git

2. Open the project folder:
   cd SiviQuantLabs-Challenge

3. Install dependencies:
   npm install

4. Start the development server:
   npm run dev
   
5. Open the local URL shown in the terminal.

## How to Use

1. Click Choose File and upload the sample dieline image.
2. Click Generate Box to generate the flat box net.
3. Click Fold Box to animate it into a 3D box.
4. Use the mouse to rotate and inspect the model.
5. Click Reset to return to the initial state.

## Project Structure

src/parser.js – handles dieline parsing
src/panelModel.js – defines the box panel structure
src/boxBuilder.js – creates the box geometry and applies textures
src/foldAnimation.js – handles the folding animation
src/scene.js – manages the Three.js scene
src/upload.js – handles image uploads
src/ui.js – manages user interface interactions

## Notes

The current implementation is calibrated for the provided sample dieline layout. The uploaded image is mapped to the corresponding box panels and preserved during the folding animation.
