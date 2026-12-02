const first = (input: string) => {
  const [waypoints, program] = input.split("\n").filter(s => s != "");
  // console.log(waypoints, program)
  let waypointsLeft = waypoints;
  let steps = 0;
  program.split("").forEach((nextWp) => {
    steps += 1;
    // chop the waypoint itself, even if it's on the correct color
    waypointsLeft = waypointsLeft.slice(1, waypointsLeft.length);
    if (waypointsLeft == "") waypointsLeft = waypoints;

    while (waypointsLeft[0] != nextWp) {
      waypointsLeft = waypointsLeft.slice(1, waypointsLeft.length);
      steps += 1;

      if (waypointsLeft == "") waypointsLeft = waypoints;
    }
    // console.log({nextWp, waypoints, waypointsLeft}, waypoints.length - waypointsLeft.length)
  })

  return steps;
};

const expectedFirstSolution = 0;

const second = (input: string) => {
  return 0;
};

const expectedSecondSolution = 0;

export { first, expectedFirstSolution, second, expectedSecondSolution };
