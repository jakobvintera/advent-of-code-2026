import fs from 'node:fs';
const aocInput = fs.readFileSync('src/Day2.txt', 'utf8');


// Part 1

const chartOrder = ['r', 'o', 'y', 'g', 'b', 'v'];
const robotRoute = aocInput.split("");

function calculateDistance (chart, route){
    let distance = 0;
    for (let waypoint of route) {
        for (let position = 0; position < chart.length; position++) {
            if (chart[position] === waypoint && position === 0){
                distance += 6;
                break;
            } else if (chart[position] === waypoint) {
                distance += position;
                for (let i = 0; i < position; i++) {
                    chart.push(chart.shift());
                } break;
          }
        }
    } return distance;
}

console.log(`The initial route takes ${calculateDistance([...chartOrder], robotRoute)} steps.`);


// Part 2
const optimalChartOrder = ['r', 'v', 'b', 'g', 'y', 'o'];
const optimalRobotRoute = robotRoute.toSorted((a, b) => {
        if (optimalChartOrder.indexOf(a) < optimalChartOrder.indexOf(b)) {
            return -1;
        } else return 1;
    }
)

console.log(
  `The optimized route takes ${calculateDistance([...chartOrder], optimalRobotRoute)} steps.`,
);
