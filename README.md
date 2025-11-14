# Weightlifting Tracker

A mobile-friendly web application for tracking 3x per week weightlifting workouts.

## Features

- **3-Day Split Program**: Lower Power, Upper Power, and Full Body workouts
- **Structured Workouts**:
  - 1 Primary lift (heavy, low rep - 4-5 sets x 5 reps)
  - 1 Secondary lift (moderate weight - 3-4 sets x 8-10 reps)
  - Multiple Accessories (light, high rep - 3-4 sets x 10-20 reps)
- **Track Progress**: Log weight and reps for each set
- **Week Progression**: Navigate through different training weeks
- **Local Storage**: All data saved locally in your browser
- **Mobile Optimized**: Responsive design works great on phones

## Usage

Simply open `index.html` in your web browser or serve it with any static file server.

For local development:
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve
```

Then visit `http://localhost:8000` in your browser.

## Workout Structure

### Day 1 - Lower Power
- Squat (Primary)
- Romanian Deadlift (Secondary)
- Leg Press, Leg Curls, Calf Raises (Accessories)

### Day 2 - Upper Power
- Bench Press (Primary)
- Barbell Row (Secondary)
- Overhead Press, Lat Pulldown, Face Pulls (Accessories)

### Day 3 - Full Body
- Deadlift (Primary)
- Front Squat (Secondary)
- Incline DB Press, Pull-ups, Planks (Accessories)

## Data Storage

All workout data is stored in your browser's localStorage, so your progress persists across sessions. No server or account required!