import TodoItem from "./TodoItem";
import QuickAddForm from "../../components/Form/QuickAddForm";
import SearchBar from "../../components/SearchBar/SearchBar";
import DataState from "../../components/Feedback/DataState";
import useResource from "../../hooks/useResource";
import useQueryParam from "../../hooks/useQueryParam";
import { useAuth } from "../../context/AuthContext";
import { matchesQuery, matchesStatus, sortTodos } from "../../utils/filters";
import "./TodosPage.css";

export default function TodosPage() {
  const { user } = useAuth();
  const { items: todos, loading, error, retry, add, update, remove } = useResource("todos", { userId: user.id }, "Todo");

  const [query, setQuery] = useQueryParam("q", "");
  const [status, setStatus] = useQueryParam("show", "all");
  const [sortBy, setSortBy] = useQueryParam("sort", "id");

  const visibleTodos = sortTodos(
    todos.filter((todo) => matchesQuery(todo, query) && matchesStatus(todo, status)),
    sortBy
  );
  const doneCount = todos.filter((todo) => todo.completed).length;

  return (
    <section>
      <div className="page-head">
        <h1>Todos</h1>
        {todos.length > 0 && (
          <p className="progress">
            <span className="progress-bar">
              <span style={{ width: `${(doneCount / todos.length) * 100}%` }} />
            </span>
            {doneCount} of {todos.length} done
          </p>
        )}
      </div>

      <QuickAddForm
        label="New todo"
        placeholder="What needs doing?"
        buttonText="Add todo"
        onAdd={(title) => add({ userId: user.id, title, completed: false })}
      />

      <div className="toolbar">
        <SearchBar value={query} onChange={setQuery} />
        <label className="toolbar-field">
          <span>Show</span>
          <select value={status} onChange={(event) => setStatus(event.target.value)}>
            <option value="all">All</option>
            <option value="open">Not done</option>
            <option value="done">Done</option>
          </select>
        </label>
        <label className="toolbar-field">
          <span>Sort by</span>
          <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
            <option value="id">Id</option>
            <option value="title">Title</option>
            <option value="completed">Done last</option>
          </select>
        </label>
      </div>

      <DataState
        loading={loading}
        error={error}
        onRetry={retry}
        isEmpty={todos.length === 0}
        emptyTitle="Your list is clear"
        emptyHint="Add your first todo above."
      >
        {visibleTodos.length === 0 ? (
          <p className="no-match">No todos match. Clear the search or change the filter.</p>
        ) : (
          <ul className="todo-list">
            {visibleTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={(item) => update(item.id, { completed: !item.completed }, true)}
                onSaveTitle={(item, title) => update(item.id, { title })}
                onDelete={(item) => remove(item.id)}
              />
            ))}
          </ul>
        )}
      </DataState>
    </section>
  );
}
