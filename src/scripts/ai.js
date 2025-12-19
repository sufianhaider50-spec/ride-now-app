
// This script simulates an AI-powered job assignment system.

// A list of available drivers
const availableDrivers = [
  { name: "John Doe", distance: 2.5 },
  { name: "Jane Smith", distance: 1.8 },
  { name: "Mike Johnson", distance: 3.2 },
  { name: "Emily Brown", distance: 0.7 },
];

/**
 * Finds the nearest available driver and assigns them the job.
 */
function assignJobToNearestDriver() {
  if (availableDrivers.length === 0) {
    console.log("No drivers available at the moment.");
    return;
  }

  // Find the driver with the shortest distance
  const nearestDriver = availableDrivers.reduce((prev, curr) => {
    return prev.distance < curr.distance ? prev : curr;
  });

  // Assign the job to the nearest driver
  console.log(`Assigning job to ${nearestDriver.name} (${nearestDriver.distance} miles away).`);
}

// Automatically assign a job when the script is loaded
assignJobToNearestDriver();
