// ES5 version. Task: refactor this into ES6+ (see script.js for one way to do it).
// If your portal gave you its own ES5 script, refactor that one instead.
var topics = [
  { name: 'HTML5 semantics', category: 'frontend', hours: 1 },
  { name: 'Flexbox', category: 'frontend', hours: 1 },
  { name: 'Git workflow', category: 'tools', hours: 2 },
  { name: 'Node.js setup', category: 'backend', hours: 1 }
];

function describeTopic(topic) {
  return topic.name + ' (' + topic.category + ', ' + topic.hours + ' h)';
}

function filterByCategory(list, category) {
  var result = [];
  for (var i = 0; i < list.length; i++) {
    if (list[i].category === category) {
      result.push(list[i]);
    }
  }
  return result;
}

function getTotalHours(list) {
  var total = 0;
  for (var i = 0; i < list.length; i++) {
    total = total + list[i].hours;
  }
  return total;
}

function getDescriptions(list) {
  var descriptions = [];
  for (var i = 0; i < list.length; i++) {
    descriptions.push(describeTopic(list[i]));
  }
  return descriptions;
}
