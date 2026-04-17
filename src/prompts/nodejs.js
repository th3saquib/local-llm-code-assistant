module.exports = {
  codeReview: (code) =>
    `Review this Node.js code for bugs, security issues, and best practices:\n\n${code}`,

  apiEndpoint: (description) =>
    `Write a clean Express.js REST API endpoint that: ${description}. Include error handling.`,

  refactor: (code) =>
    `Refactor this Node.js code to be cleaner, more readable, and follow best practices:\n\n${code}`,

  writeTests: (code) =>
    `Write Jest unit tests for this Node.js code:\n\n${code}`
};
