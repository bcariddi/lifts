// Workout Program Data
const workoutProgram = {
    week1: [
        {
            day: 1,
            name: "Lower Power",
            exercises: [
                {
                    name: "Squat",
                    type: "primary",
                    sets: 5,
                    reps: 5,
                    notes: "Heavy weight, focus on form"
                },
                {
                    name: "Romanian Deadlift",
                    type: "secondary",
                    sets: 3,
                    reps: 8,
                    notes: "Moderate weight, control the eccentric"
                },
                {
                    name: "Leg Press",
                    type: "accessory",
                    sets: 3,
                    reps: 12,
                    notes: "Light to moderate weight"
                },
                {
                    name: "Leg Curls",
                    type: "accessory",
                    sets: 3,
                    reps: 15,
                    notes: "Squeeze at the top"
                },
                {
                    name: "Calf Raises",
                    type: "accessory",
                    sets: 4,
                    reps: 20,
                    notes: "Full range of motion"
                }
            ]
        },
        {
            day: 2,
            name: "Upper Power",
            exercises: [
                {
                    name: "Bench Press",
                    type: "primary",
                    sets: 5,
                    reps: 5,
                    notes: "Heavy weight, explosive concentric"
                },
                {
                    name: "Barbell Row",
                    type: "secondary",
                    sets: 4,
                    reps: 8,
                    notes: "Pull to lower chest"
                },
                {
                    name: "Overhead Press",
                    type: "accessory",
                    sets: 3,
                    reps: 10,
                    notes: "Strict form"
                },
                {
                    name: "Lat Pulldown",
                    type: "accessory",
                    sets: 3,
                    reps: 12,
                    notes: "Wide grip"
                },
                {
                    name: "Face Pulls",
                    type: "accessory",
                    sets: 3,
                    reps: 15,
                    notes: "Light weight, high reps"
                }
            ]
        },
        {
            day: 3,
            name: "Full Body",
            exercises: [
                {
                    name: "Deadlift",
                    type: "primary",
                    sets: 4,
                    reps: 5,
                    notes: "Heavy weight, explosive pull"
                },
                {
                    name: "Front Squat",
                    type: "secondary",
                    sets: 3,
                    reps: 8,
                    notes: "Upright torso, elbows high"
                },
                {
                    name: "Incline Dumbbell Press",
                    type: "accessory",
                    sets: 3,
                    reps: 10,
                    notes: "45 degree angle"
                },
                {
                    name: "Pull-ups",
                    type: "accessory",
                    sets: 3,
                    reps: 10,
                    notes: "Use assistance if needed"
                },
                {
                    name: "Planks",
                    type: "accessory",
                    sets: 3,
                    reps: 60,
                    notes: "60 second holds"
                }
            ]
        }
    ]
};

// State Management
let currentWeek = 1;
let currentDay = 0;
let workoutData = {};

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    loadWorkoutData();
    setupEventListeners();
    renderWorkout();
});

// Load workout data from localStorage
function loadWorkoutData() {
    const saved = localStorage.getItem('workoutData');
    if (saved) {
        workoutData = JSON.parse(saved);
    } else {
        // Initialize empty workout data structure
        workoutData = {
            week1: [{}, {}, {}]
        };
    }
}

// Save workout data to localStorage
function saveWorkoutData() {
    localStorage.setItem('workoutData', JSON.stringify(workoutData));
}

// Setup Event Listeners
function setupEventListeners() {
    // Day tabs
    document.querySelectorAll('.day-tab').forEach(tab => {
        tab.addEventListener('click', (e) => {
            currentDay = parseInt(e.target.dataset.day);
            updateDayTabs();
            renderWorkout();
        });
    });

    // Week navigation
    document.getElementById('prevWeek').addEventListener('click', () => {
        if (currentWeek > 1) {
            currentWeek--;
            updateWeekDisplay();
            renderWorkout();
        }
    });

    document.getElementById('nextWeek').addEventListener('click', () => {
        currentWeek++;
        if (!workoutData[`week${currentWeek}`]) {
            workoutData[`week${currentWeek}`] = [{}, {}, {}];
        }
        updateWeekDisplay();
        renderWorkout();
    });

    // Action buttons
    document.getElementById('resetDay').addEventListener('click', resetCurrentDay);
    document.getElementById('completeWorkout').addEventListener('click', completeWorkout);
}

// Update day tabs
function updateDayTabs() {
    document.querySelectorAll('.day-tab').forEach((tab, index) => {
        tab.classList.remove('active');
        if (index === currentDay) {
            tab.classList.add('active');
        }

        // Check if day is completed
        const weekKey = `week${currentWeek}`;
        const dayData = workoutData[weekKey]?.[index];
        if (dayData?.completed) {
            tab.classList.add('completed');
        } else {
            tab.classList.remove('completed');
        }
    });
}

// Update week display
function updateWeekDisplay() {
    document.getElementById('weekDisplay').textContent = `Week ${currentWeek}`;
    updateDayTabs();
}

// Render workout
function renderWorkout() {
    const container = document.getElementById('workoutContainer');
    const workout = workoutProgram.week1[currentDay]; // Using week1 template for all weeks
    const weekKey = `week${currentWeek}`;
    const savedData = workoutData[weekKey]?.[currentDay] || {};

    let html = '';

    // Check if workout is completed
    if (savedData.completed) {
        html += `
            <div class="completion-message">
                ✓ Workout Completed! Great job!
            </div>
        `;
    }

    html += `<h2 style="margin-bottom: 1rem; font-size: 1.5rem;">${workout.name}</h2>`;

    workout.exercises.forEach((exercise, exerciseIndex) => {
        const exerciseData = savedData[exerciseIndex] || {};

        html += `
            <div class="workout-section ${exercise.type}">
                <div class="section-header">
                    <span class="section-title">${exercise.type.toUpperCase()}</span>
                </div>
                <div class="exercise-name">${exercise.name}</div>
                <div class="exercise-info">${exercise.sets} sets × ${exercise.reps} reps - ${exercise.notes}</div>
                <div class="sets-container">
        `;

        for (let setNum = 0; setNum < exercise.sets; setNum++) {
            const setData = exerciseData[setNum] || { weight: '', reps: '', completed: false };
            const completedClass = setData.completed ? 'completed' : '';

            html += `
                <div class="set-row ${completedClass}">
                    <span class="set-number">${setNum + 1}</span>
                    <input
                        type="number"
                        class="set-input"
                        placeholder="Weight"
                        data-exercise="${exerciseIndex}"
                        data-set="${setNum}"
                        data-field="weight"
                        value="${setData.weight}"
                        inputmode="decimal"
                    >
                    <input
                        type="number"
                        class="set-input"
                        placeholder="Reps"
                        data-exercise="${exerciseIndex}"
                        data-set="${setNum}"
                        data-field="reps"
                        value="${setData.reps}"
                        inputmode="numeric"
                    >
                    <input
                        type="checkbox"
                        class="set-checkbox"
                        data-exercise="${exerciseIndex}"
                        data-set="${setNum}"
                        ${setData.completed ? 'checked' : ''}
                    >
                </div>
            `;
        }

        html += `
                </div>
            </div>
        `;
    });

    container.innerHTML = html;

    // Add event listeners to inputs
    container.querySelectorAll('.set-input').forEach(input => {
        input.addEventListener('input', handleInputChange);
    });

    container.querySelectorAll('.set-checkbox').forEach(checkbox => {
        checkbox.addEventListener('change', handleCheckboxChange);
    });
}

// Handle input changes
function handleInputChange(e) {
    const exerciseIndex = parseInt(e.target.dataset.exercise);
    const setNum = parseInt(e.target.dataset.set);
    const field = e.target.dataset.field;
    const value = e.target.value;

    const weekKey = `week${currentWeek}`;
    if (!workoutData[weekKey]) {
        workoutData[weekKey] = [{}, {}, {}];
    }
    if (!workoutData[weekKey][currentDay]) {
        workoutData[weekKey][currentDay] = {};
    }
    if (!workoutData[weekKey][currentDay][exerciseIndex]) {
        workoutData[weekKey][currentDay][exerciseIndex] = {};
    }
    if (!workoutData[weekKey][currentDay][exerciseIndex][setNum]) {
        workoutData[weekKey][currentDay][exerciseIndex][setNum] = {};
    }

    workoutData[weekKey][currentDay][exerciseIndex][setNum][field] = value;
    saveWorkoutData();
}

// Handle checkbox changes
function handleCheckboxChange(e) {
    const exerciseIndex = parseInt(e.target.dataset.exercise);
    const setNum = parseInt(e.target.dataset.set);
    const checked = e.target.checked;

    const weekKey = `week${currentWeek}`;
    if (!workoutData[weekKey]) {
        workoutData[weekKey] = [{}, {}, {}];
    }
    if (!workoutData[weekKey][currentDay]) {
        workoutData[weekKey][currentDay] = {};
    }
    if (!workoutData[weekKey][currentDay][exerciseIndex]) {
        workoutData[weekKey][currentDay][exerciseIndex] = {};
    }
    if (!workoutData[weekKey][currentDay][exerciseIndex][setNum]) {
        workoutData[weekKey][currentDay][exerciseIndex][setNum] = {};
    }

    workoutData[weekKey][currentDay][exerciseIndex][setNum].completed = checked;
    saveWorkoutData();

    // Update UI
    const setRow = e.target.closest('.set-row');
    if (checked) {
        setRow.classList.add('completed');
    } else {
        setRow.classList.remove('completed');
    }
}

// Reset current day
function resetCurrentDay() {
    if (confirm('Are you sure you want to reset this workout? All data will be lost.')) {
        const weekKey = `week${currentWeek}`;
        if (workoutData[weekKey]) {
            workoutData[weekKey][currentDay] = {};
        }
        saveWorkoutData();
        renderWorkout();
        updateDayTabs();
    }
}

// Complete workout
function completeWorkout() {
    const weekKey = `week${currentWeek}`;
    if (!workoutData[weekKey]) {
        workoutData[weekKey] = [{}, {}, {}];
    }
    if (!workoutData[weekKey][currentDay]) {
        workoutData[weekKey][currentDay] = {};
    }

    workoutData[weekKey][currentDay].completed = true;
    workoutData[weekKey][currentDay].completedDate = new Date().toISOString();
    saveWorkoutData();
    renderWorkout();
    updateDayTabs();

    // Haptic feedback if supported
    if (navigator.vibrate) {
        navigator.vibrate(200);
    }
}
