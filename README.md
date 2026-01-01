# 3D CS-Style FPS Prototype

This is a browser-based 3D First Person Shooter prototype built with Three.js.

## Features
- First-Person Movement (WASD + Jump + Mouse Look)
- Shooting Mechanics (Raycasting, Ammo, Reload)
- Basic Map (Walls, Crates)
- Enemies (Targets that take damage and die)
- UI/HUD (Health, Ammo, Crosshair)

## How to Run

Due to browser security policies (CORS), you cannot simply open `index.html` as a file. You need to serve it via a local web server.

### Option 1: VS Code Live Server
If you use VS Code, install the "Live Server" extension, right-click `index.html`, and choose "Open with Live Server".

### Option 2: Python
If you have Python installed, run this command in the project folder:
```bash
# Python 3
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

### Option 3: Node.js (http-server)
```bash
npx http-server .
```
Then open the displayed URL.

## Controls
- **Mouse**: Look / Aim
- **WASD**: Move
- **Space**: Jump
- **Left Click**: Shoot
- **R**: Reload
- **Esc**: Unlock Cursor / Pause
