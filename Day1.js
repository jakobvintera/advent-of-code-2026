import fs from 'node:fs';
const aocInput = fs.readFileSync("src/Day1.txt", "utf8");

function parseInput(input){
  return input.split("\n");
}

const containerIDs = parseInput(aocInput);


function createCounterObject(array){
  const counterObject = {};
  for (let ID of array) {
    if (counterObject[ID] === undefined){
      counterObject[ID] = 1;
    } else counterObject[ID] = ++counterObject[ID];
  }
  return counterObject;
}

function testCounter(object){
  let counterVar = 0;
  for (let property in object){
    counterVar += object[property];
  }
  console.log(counterVar === containerIDs.length);
}

// testCounter(createCounterObject(containerIDs));

function getTopProp(){
  const newCounterObject = createCounterObject(containerIDs);
  for (let i = 2; Object.keys(newCounterObject).length > 3; i++) {
    for (let property in newCounterObject) {
      if (i > newCounterObject[property]) {
        delete newCounterObject[property];
      }
    }
  }
  return newCounterObject;
}

function getLowestProp() {
  const newCounterObject = createCounterObject(containerIDs);
  for (let i = 8; Object.keys(newCounterObject).length > 3; i--) {
    for (let property in newCounterObject) {
      if (i < newCounterObject[property]) {
        delete newCounterObject[property];
      }
    }
  }
  console.log(newCounterObject);
  return newCounterObject;
}



function multiply (object) {
  const remainingObject = object;
  let product = 1;
  for (let property in remainingObject){
    product *= property;
  }
  console.log(product);
}

multiply(getTopProp());
multiply(getLowestProp());
