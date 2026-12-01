export function matchesQuery(item, query) {
  const text = query.trim().toLowerCase();
  if (text === "") return true;
  return String(item.id) === text || item.title.toLowerCase().includes(text);
}

export function matchesStatus(todo, status) {
  if (status === "done") return todo.completed;
  if (status === "open") return !todo.completed;
  return true;
}

export function sortTodos(todos, sortBy) {
  const sorted = [...todos];
  if (sortBy === "title") sorted.sort((a, b) => a.title.localeCompare(b.title));
  else if (sortBy === "completed") sorted.sort((a, b) => Number(a.completed) - Number(b.completed) || a.id - b.id);
  else sorted.sort((a, b) => a.id - b.id);
  return sorted;
}
