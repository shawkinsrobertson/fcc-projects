# Doing.

A responsive task manager for organizing work, personal tasks, and health goals with lists, due dates, search, sorting, subtasks, and completion tracking. The screenshots use sample tasks and lists to show the desktop and mobile layouts.


![Doing. desktop view with sample tasks](./screenshots/desktop.png)


[View source](https://github.com/shawkinsrobertson/fcc-projects/tree/main/to-do-app)

## Features

- Create, edit, and delete tasks and lists
- Organize tasks with due dates, lists, descriptions, and subtasks
- Filter tasks by list or due date
- Search and sort tasks by title or due date
- Mark tasks complete and persist changes in browser local storage
- Responsive layout for desktop and mobile screens

## Tech stack

HTML, CSS, vanilla JavaScript

## Run locally

```bash
cd to-do-app
python3 -m http.server 4173
```

Open `http://localhost:4173` in your browser.

## Notes

Data is stored in browser local storage, so it remains on the current browser and does not sync across devices or browsers.
