function taskValidation(title) {
  if (title === undefined) {
    return "Task name must be provided!";
  }

  if (!isNaN(title)) {
    return "Task name must be a string!";
  }

  return null;
}

module.exports = taskValidation;
