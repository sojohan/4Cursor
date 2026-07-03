# Lorenz Attractor Solver

An interactive web-based application for solving and visualizing the Lorenz equations in 3D.

## Overview

This application solves the Lorenz system of differential equations, which describes atmospheric convection and demonstrates chaotic behavior. The famous "butterfly effect" was first discovered in this system.

## The Lorenz Equations

The Lorenz system consists of three coupled ordinary differential equations:

- dx/dt = σ(y - x)
- dy/dt = x(ρ - z) - y
- dz/dt = xy - βz

Where:
- σ (sigma) is the Prandtl number
- ρ (rho) is the Rayleigh number
- β (beta) is a geometric factor

## Features

- **Interactive 3D Visualization**: Rotate, zoom, and pan the 3D view with mouse controls
- **Customizable Initial Conditions**: Set initial values for x₀, y₀, and z₀
- **Adjustable Parameters**: Modify σ, ρ, and β to explore different behaviors
- **Preset Configurations**: Quick access to interesting starting conditions
- **Color-Coded Trajectory**: Rainbow gradient shows the progression of the solution
- **Start/End Markers**: Green sphere indicates start, red sphere indicates end

## Usage

1. Open `index.html` in a modern web browser
2. Adjust the initial conditions (X₀, Y₀, Z₀)
3. Optionally modify the Lorenz parameters (σ, ρ, β)
4. Set the time step (dt) and number of steps
5. Click "Solve & Visualize" to see the solution

### Mouse Controls

- **Drag**: Rotate the 3D view
- **Scroll**: Zoom in/out
- **Reset View**: Click the "Reset View" button to return to default view

## Preset Configurations

- **Classic**: Standard starting point (1, 1, 1)
- **Offset**: Higher starting values (10, 10, 10)
- **Chaotic**: Near-origin start (0.1, 0, 0)
- **Symmetric**: Negative offset (-5, -5, 20)

## Technical Details

- **Numerical Method**: Forward Euler integration
- **Visualization**: Three.js WebGL renderer
- **No Backend Required**: Pure client-side JavaScript

## Default Parameters

- σ = 10
- ρ = 28
- β = 2.667
- dt = 0.01
- Steps = 5000

These are the classic parameters that produce the famous butterfly-shaped Lorenz attractor.

## Browser Compatibility

Works in all modern browsers with WebGL support:
- Chrome 9+
- Firefox 4+
- Safari 5.1+
- Edge (all versions)
