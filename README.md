# React Todo App

A todo list app built with React and Vite. This was one of my first React projects, put together to get comfortable with component state, props, and the render cycle after coming from more backend-heavy work.

Live at [xenofongk.github.io/React-Projects](https://xenofongk.github.io/React-Projects/), deployed automatically on every push to `main` via GitHub Actions.

## What it does

- Add, complete, and delete tasks.
- Filter by All / Open / Completed, with a live count on each tab.
- Tasks persist in `localStorage`, so your list survives a page reload.

## Running it locally

```bash
npm install
npm run dev
```

To check the production build:

```bash
npm run build
npm run preview
```

## Structure

```
src/
  main.jsx             # entry point
  App.jsx              # state and the todo CRUD logic
  index.css            # layout and app-specific styles
  fanta.css            # vendored base styles (see Credits)
  components/
    Header.jsx         # "You have N open tasks" banner
    Tabs.jsx            # All / Open / Completed filter
    TodoInput.jsx       # add-task input
    TodoList.jsx        # filters todos for the active tab
    TodoCard.jsx        # single todo row (done/delete buttons)
```

State lives in `App.jsx` and is passed down as props — there's no state management library here, on purpose, since the app doesn't need one.

## Credits

`src/fanta.css` is [Fanta.css](https://github.com/jamezmca/fantacss) by jamezmca (MIT), used as-is for base styling. `src/index.css` is my own, on top of it.

## Notes

This is a learning project, not a production app — there's no test suite.
