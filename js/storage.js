function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function loadData(key) {
  const json = localStorage.getItem(key);
  return json ? JSON.parse(json) : null;
}

function clearData(key) {
  localStorage.removeItem(key);
}
