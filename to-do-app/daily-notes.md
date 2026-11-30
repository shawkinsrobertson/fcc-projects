# Daily Build Notes and JTBD

## JTBD (end date: 11/06/2026)
- [x] Write rules for data handling and behavior (see ?s to build toward)
- [x] Write through logic/behavior for project create/edit/delete, list create/edit/delete, leftover task destinations
- [ ] Test behavior functions
- [x] Render everything to UI or log to console to see each step and what breaks
- [ ] Write errors, dialogues, and empty states
- [x] UI: architecture, affordances, validation, layout, animations, responsiveness
- [x] Sort, Filter, and Search functions
- [x] Task, Project, and List forms should mimic their rendered components (task card, project and list dashboards)
- [x] PR once dashboard and reset/discard bugs are fixed

----------------------------------------------------------------------------------------------
### 11/30/2026
- final UI updates: colors, spacing, reorganizing task card elements, color affordances
- removed sidebar calendar and added date scroll with filtering by due date/today/all
- cleaned up subtask logic for delete (was deleting parent task instead of current subtask), promoting subtasks to parent tasks when current parent task is deleted
- deleted projects from UI and application flow. 
- wired up event listener to `+add` in subtask header

#### Still to-do
- testing, errors, warnings
- empty states
- final responsiveness checks
- README.md
- seed with test data for review


### 11/19/2026
preliminary restructuring of UI: 
- moved logo, search and sort to header
- Moved sidbar to main and expanded header across viewport
- creating depth and bordered containers to dashboards



### 11/17/2026
- ~~Keep meaning to fix innerHTML/textContent: project/list/dashboard rendering still interpolates raw titles into innerHTML.~~



- Bugs (from audit):
  - ⁠Duplicate IDs in the DOM - a task card and its subtask container both get the same id, and subtask checkboxes too.
  - The discard dialog fires even when you change nothing while editing. `hasChanges` is diffing against empty values instead of the current task.
  - Following up on comment: "should we use project and list id instead of title?" - yes. Duplicate titles or punctuation will break lookups.
  - ⁠Small: you shadow `projectTitle` with a local inside `addOrUpdateTask`.



### 11/16/2026
- Observations
  - Primary task in a project, when assigned a parent task, takes on subtask styling and stays inside project dashboard. 
  - ~~Edit task modal does not close after selecting 'discard'.~~

- Created
  - `sortByAlpha()`, `sortByDueDate()` helpers and added event listeners to `sortAlphaBtn` and `sortDueFirstBtn`.
  - Created search event listener and logic. (haven't moved logic to helper function yet)
  - State styling for sort buttons
  
  - Fixed
    - Discard button not closing form when clicked.


### 11/14/2026
- Created subtasks creation condition in `createTaskElement()`, styled the rendering, add button (not wired yet) and chevron button that collapses/expands subtask list
- Added feather icon set to project
- Added search input and sorting chips (not wired yet)
- Added icon buttons to create new project/list in sidebar. Will eventually replace combo button in header (will return to task creation only)

- Bugs
  - ~~When I mark a subtask complete, the subtask does not get a completed class added to it, but the parent task does~~
  - ~~Edit/Delete buttons on subtasks do not edit subtasks but the main task.~~
  - Human readable date on task cards is DD/MM/YYYY. Should be able to change date format to user's preference.
  - ~~When tasks render inside a project, their subtasks do not render.~~
  - No way to get back 'home' once inside a project or list. 


### 11/12/2026
- Logic for moving the form location into/out of project and list dashboards based on dashboard visibility state
- Fixed task container visibility when inside dashboard
- Fixed some syntax errors breaking the `deleteProject()` and `deleteList()` functions (lists/projects were not being removed from tasks. Now they are!)
- Fixed issue where all forms could be visible at once from create buttons in header (toggling visibility now)
- Changed create project/list logic so that user is navigated straight to that dashboard after creating.

- Lingering tasks:
  - Logic for autofilling project/list inputs on task form when called inside a project or list
  - Fix formatting for description paragrph inside task card (p:last-of-type changes based on whether or not a `descriptionInput.value` is present)



### 11/11/2026
- Created
  - toggling for `.menu-sidebar` with responsive header
  - Added checkboxes to task cards to mark them complete
  - Logic for changing appearance of task cards once marked complete (saved state in new key `completed` with boolean from checked status on input, used saved state for re-rendering)
  - Started collapsable multi-purpose add button with expanding button menu for different creation types (task, project, list)
  - Refactored task creation into helper function for multiple task rendering endpoints
  - Light styling adjustments to task cards, app header, fonts

- Troubleshooting
  - storing completed status on tasks and re-rendering after DOM reload
  - some CSS selectors working against each other causing very narrow task container in the UI


- STILL TO DO
  - ~~`reset()` on the `discardBtn` does not reset by type. Causing UI issues.~~
  - ~~After editing a task inside a project the task-container is visible under the filtered task list.~~
  - ~~'create project' and 'create list' buttons.~~
  - ~~Create ability to add a task inside a project or list~~
  - ~~Refactor repeating rendering for tasks~~

### 11/10/2026
- Created
  - `editList()`, `deleteList()`, `updateDashboard(type)`, and updated `reset()` function to take type 'project' or 'list'. 
  - Close form buttons for project and list forms w/ event listeners.
  - Logic in `deleteList()` and `deleteProject()` that goes through `taskData` and removes project or list from tasks that match one being deleted.
  - Organized script.js code for easier navigation and readability. 

- Fixed
  - `editProject()`, `editList()` edit the project and list data and update the UI.
  - Updated `renderProject()` and `renderList()` to include the description line when rendering, and changed the description textarea to a paragraph element for rendering.

- Bugs
  - `reset()` on the `discardBtn` does not reset by type. Causing UI issues.
  - After editing a task inside a project the task-container is visible under the filtered task list.

- Needs testing
  - ~~Does the task filter/remove project and list logic actually work and do tasks return to the primary task container?~~
  - Write out each primary user flow and observe what happens in logic and rendering. 

- Additional notes
  - ~~I keep wanting a 'create project' and 'create list' button. Perhaps a combined '+' button at the top can serve this purpose. Right now there is no way to create a list or project outside of task creation. Alternatively, there is no way to add a task inside a project or list. Both things should be present before shipping.~~ completed 11/11/2026


### 11/09/2026
- Created
  - `renderProject()`, `renderList()`, `editProject()`
  - DOM elements for project and list dashboards that render filtered lists of tasks based on project or list association. Dashboards have `edit` and `delete` buttons (edit is wired for projects)
  - event listeners for project and list entries in the sidebar
  - event listeners for add or update project/list buttons (empty functions for now)

- Fixed
  - duplication issues with projects and lists by placing randomUUID creation inside of `addOrUpdateTask()`, `createProject()`, and `createList()`  instead of global variable, as that was rendering one ID per browser session and attaching same ID to all things. Also added normalization to project and list titles and inputs so searching by title would render proper matches. 
  - Still working on empty string and null values creating list and project entries.
  - `formattedDate` removed from global variables and storage logic as it was causing date to not render properly when entry was edited. Used now only in rendering steps. 
  - Fussed a very long time with getting task and project card buttons to behave as desired after putting them in their own div. Used `.closest()` to target nearest project div and added a `data-project` attribute on the project dashboard to link elements and actions.

- Didn't get to
  - ~~Can edit a project but it doesn't update the project entry~~
  - ~~project description does not render when project dashboard renders (currently a textarea entry - need to update to paragraph line)~~
  - ~~Need to repeat logic sequence and wiring for lists~~
  - ~~Need task updates when their projects and lists are deleted (return to null and rendered in general task list)~~


### 11/06/2026
- Created 
    - `createProject()`, `deleteProject()`,  `updateProjectContainer()` 
    - `createList()`, `deleteList()`, `updateListContainer()`
    - Debugging buttons: `#delete-projects-btn` and `#delete-lists-btn`
    - `formattedDate` global variable for `dateInput.value` formatting before storing in tasks, projects, lists


- Tested
    Success:
     - Does a project get created with a truthy `projectInput.value`? - Y
     - Does a list get created with a truthy `listInput.value`?  - Y
     - Does `updateProjectContainer()` add new projects to the project container after adding a task with a truthy `projectInput.value`? - Y
     - Does `updateListtContainer()` add new lists to the list container after adding a task with a truthy `listtInput.value`? - Y

    Failure:
    - Does a project get created with a null value - Y
    - Does a list get created with a null value - Y


- Questions to Build Toward
    - Is the current schema (separate DBs for tasks, projects, lists) the right level of complexity for this data?
    - What happens to associated tasks when their projects and/or lists are deleted?
    - How to properly handle null for task inputs? Do I need default values for list and/or project? Should I let the user change those defaults later in a settings menu?
    - What are all the edge cases for task, project, list creation, editing, deletion, and the relationships between these three things inside these actions? How should things fail, what gets communicated (and when), and what are the rules for how the data is handled (first rule: tasks should never be deleted/lost unless user deliberately deletes them)?