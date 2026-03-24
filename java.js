
function showOriginal(statement) {
  document.getElementById("originalStatementText").innerText = statement;
}

function showResult(result) {
  document.getElementById("outputText").innerText = result;
}

function alertName() {
  const name = "Shiraz Khan";
  alert("My Name is: " + name);
  showOriginal('const name = "Shiraz Khan"; \nalert("My Name is: " + name);');
  showResult(name);
}


function alertNumber() {
  const number = 100;
  alert("My Lucky Number is: " + number);
  showOriginal('const number = 100; \nalert("My Lucky Number is: " + number);');
  showResult(number);
}

function showVariableNames() {
  const variableNames = "let firstName, let lastName, const PI";
  showOriginal("let firstName, let lastName, const PI");
  showResult(variableNames);
}

function showCamelCaseExamples() {
  const examples = "firstName, lastName, getUserId, calculateTotalAmount";
  showOriginal("firstName, lastName, getUserId, calculateTotalAmount");
  showResult(examples);
}


function sum2Numbers() {
  const num1 = 10;
  const num2 = 5;
  const sum = num1 + num2;
  showOriginal(`const num1 = ${num1}; \nconst num2 = ${num2}; \nconst sum = num1 + num2;`);
  showResult(`${num1} + ${num2} = ${sum}`);
}


function subtract2Numbers() {
  const num1 = 10;
  const num2 = 5;
  const difference = num1 - num2;
  showOriginal(`const num1 = ${num1}; \nconst num2 = ${num2}; \nconst difference = num1 - num2;`);
  showResult(`${num1} - ${num2} = ${difference}`);
}


function multiply2Numbers() {
  const num1 = 10;
  const num2 = 5;
  const product = num1 * num2;
  showOriginal(`const num1 = ${num1}; \nconst num2 = ${num2}; \nconst product = num1 * num2;`);
  showResult(`${num1} * ${num2} = ${product}`);
}


function divide2Numbers() {
  const num1 = 10;
  const num2 = 5;
  const quotient = num1 / num2;
  showOriginal(`const num1 = ${num1}; \nconst num2 = ${num2}; \nconst quotient = num1 / num2;`);
  showResult(`${num1} / ${num2} = ${quotient}`);
}


function calculateSomeNumbers() {
  const result = (10 + 5) * 2 - 3; 
  showOriginal("(10 + 5) * 2 - 3");
  showResult(result);
}

function clearStatement() {
  document.getElementById("originalStatementText").innerText = "";
}


function clearOutput() {
  document.getElementById("outputText").innerText = "";
}