const WAYPOINTS = "roygbv";

const walkWaypoints = (curWaypoints: string, color: string) => {
  let stepsTaken = 1;

  // chop the waypoint itself, even if it's on the correct color
  curWaypoints = curWaypoints.slice(1);
  if (curWaypoints == "") curWaypoints = WAYPOINTS;

  while (curWaypoints[0] != color) {
    curWaypoints = curWaypoints.slice(1);
    stepsTaken += 1;

    if (curWaypoints == "") curWaypoints = WAYPOINTS;
  }

  return {stepsTaken, curWaypoints};
}

const first = (input: string) => {
  const [program] = input.split("\n").filter(s => s != "");
  let waypointsLeft = WAYPOINTS;
  let steps = 0;

  program.split("").forEach((nextWp) => {
    const {stepsTaken, curWaypoints} =  walkWaypoints(waypointsLeft, nextWp);

    waypointsLeft = curWaypoints
    steps += stepsTaken
  })

  return steps
};

const expectedFirstSolution = 0;


const second = (input: string) => {
  const [program] = input.split("\n").filter(s => s != "");

  let waypointsLeft = WAYPOINTS;
  let steps = 0;
  let curProgram = program;

  while (curProgram != ""){
    const stepsNeeded : Map<string, number> = new Map();
    for (const wp of curProgram){
      const {stepsTaken, curWaypoints} =  walkWaypoints(waypointsLeft, wp);
      stepsNeeded.set(wp, stepsTaken)
    }

    const sorted = [...new Map([...stepsNeeded.entries()].sort((a, b) => {
      return b[1] - a[1];
    }))];

    const wpTaken = sorted[0][0];
    curProgram = curProgram.slice(0, curProgram.indexOf(wpTaken)) + curProgram.slice(curProgram.indexOf(wpTaken) + 1)

    const {stepsTaken, curWaypoints} =  walkWaypoints(waypointsLeft, wpTaken);

    waypointsLeft = curWaypoints
    steps += stepsTaken
  }
  return steps;

};

const expectedSecondSolution = 0;

export { first, expectedFirstSolution, second, expectedSecondSolution };
