function makeTask(id, title, categoryId) {
  return {
    id: id,
    title: title,
    completed: false,
    categoryId: categoryId,
  };
}

function countDone(tasks) {
  return tasks.filter(function (task) {
    return task.completed === true;
  }).length;
}

function countByCategory(tasks, categoryId) {
  return tasks.filter(function (task) {
    return task.categoryId === categoryId;
  }).length;
}

module.exports = { makeTask, countDone, countByCategory };
