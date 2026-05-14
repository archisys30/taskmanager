import { useId, useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'

type Task = {
  id: number
  title: string
  completed: boolean
}

const initialTasks: Task[] = [
  { id: 1, title: 'Draft the launch checklist', completed: true },
  { id: 2, title: 'Refine the responsive layout', completed: false },
  { id: 3, title: 'Review accessibility copy', completed: false },
]

function App() {
  const fieldId = useId()
  const [tasks, setTasks] = useState(initialTasks)
  const [taskTitle, setTaskTitle] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  const completedCount = tasks.filter((task) => task.completed).length
  const pendingCount = tasks.length - completedCount

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const trimmedTitle = taskTitle.trim()

    if (!trimmedTitle) {
      setErrorMessage('Enter a task before adding it to the list.')
      return
    }

    setTasks((currentTasks) => [
      {
        id: Date.now(),
        title: trimmedTitle,
        completed: false,
      },
      ...currentTasks,
    ])
    setTaskTitle('')
    setErrorMessage('')
  }

  function handleToggleTask(taskId: number) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? { ...task, completed: !task.completed }
          : task,
      ),
    )
  }

  function handleDeleteTask(taskId: number) {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId),
    )
  }

  return (
    <main className="app-shell">
      <section className="hero-panel" aria-labelledby="task-manager-title">
        <p className="eyebrow">Task Manager</p>
        <h1 id="task-manager-title">Plan the day, then clear the board.</h1>
        <p className="hero-copy">
          Add tasks, mark work complete, and trim the list as priorities shift.
        </p>

        <dl className="stats-grid" aria-label="Task summary">
          <div>
            <dt>Total tasks</dt>
            <dd>{tasks.length}</dd>
          </div>
          <div>
            <dt>Pending</dt>
            <dd>{pendingCount}</dd>
          </div>
          <div>
            <dt>Completed</dt>
            <dd>{completedCount}</dd>
          </div>
        </dl>
      </section>

      <section className="board-panel" aria-labelledby="board-title">
        <div className="panel-header">
          <div>
            <p className="section-label">Today&apos;s board</p>
            <h2 id="board-title">Keep work visible</h2>
          </div>
        </div>

        <form className="task-form" onSubmit={handleSubmit}>
          <label className="task-label" htmlFor={fieldId}>
            New task
          </label>
          <div className="task-input-row">
            <input
              id={fieldId}
              name="task"
              type="text"
              value={taskTitle}
              onChange={(event) => {
                setTaskTitle(event.target.value)
                if (errorMessage) {
                  setErrorMessage('')
                }
              }}
              placeholder="Write the next task"
              aria-describedby={errorMessage ? `${fieldId}-error` : undefined}
            />
            <button type="submit">Add task</button>
          </div>
          {errorMessage ? (
            <p className="form-error" id={`${fieldId}-error`} role="alert">
              {errorMessage}
            </p>
          ) : null}
        </form>

        <ul className="task-list" aria-label="Task list">
          {tasks.map((task) => (
            <li className="task-card" key={task.id}>
              <label className="task-main">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggleTask(task.id)}
                />
                <span>
                  <strong>{task.title}</strong>
                  <small>
                    {task.completed ? 'Completed task' : 'Pending task'}
                  </small>
                </span>
              </label>
              <button
                type="button"
                className="ghost-button"
                onClick={() => handleDeleteTask(task.id)}
                aria-label={`Delete ${task.title}`}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}

export default App
