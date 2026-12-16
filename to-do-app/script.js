

// form and containers ---------------------------------------------------------------------
const taskForm = document.getElementById('task-form');
const listForm = document.getElementById('list-form');
const tasksContainer = document.getElementById('tasks-container');
const sidebar = document.querySelector('.menu-sidebar');
const listContainer = document.getElementById('list-container');
const listDashboard = document.getElementById('list-dashboard');
const dateStrip = document.getElementById('date-strip');
const todoApp = document.querySelector('.todo-app');
const createBtnDropdown = document.getElementById('button-dropdown');
const taskFormHome = document.getElementById('task-form-home');
const forms = document.querySelectorAll('.form');
const taskFormTitle = taskForm.querySelector('.form-title');
const taskParentField = document.getElementById('task-parent-field');

//buttons ---------------------------------------------------------------------
const addNewBtn = document.getElementById('add-new-btn');
const openTaskFormBtn = document.getElementById('open-task-form-btn');
const openListFormBtn = document.getElementById('open-list-form-btn');
const closeFormBtns = document.querySelectorAll('.close-form-btn');
const addOrUpdateTaskBtn = document.getElementById('add-or-update-task-btn');
const addOrUpdateListBtn = document.getElementById('add-or-update-list-btn');
const cancelBtn = document.getElementById('cancel-btn');
const editListBtn = document.getElementById('edit-list-btn');
const deleteListBtn = document.getElementById('delete-list-btn');
const search = document.getElementById('search');
const sortAlphaBtn = document.getElementById('sort-alpha');
const sortDueFirstBtn = document.getElementById('sort-due-first');
const mobileSortSelect = document.getElementById('mobile-sort');
const mobileHeaderIcons = document.querySelectorAll('.mobile-header-icon');
const sidebarAddListBtn = document.querySelector('#lists-header-sidebar .icon-btn');
const allTasksFilter = document.getElementById('all-tasks-filter');


//inputs and dialog ---------------------------------------------------------------------
const confirmCloseDialog = document.getElementById('confirm-close-dialog');
const discardBtn = document.getElementById('discard-btn');
const titleInput = document.getElementById('task-title-input');
const dateInput = document.getElementById('task-date-input');
const descriptionInput = document.getElementById('task-description-input');
const listInput = document.getElementById('task-list-input');
const parentInput = document.getElementById('task-parent-input');
const listFormTitle = document.getElementById('list-title-input');
const listFormDate = document.getElementById('list-date-input');
const listFormDescription = document.getElementById('list-description-input');

//data and storage ---------------------------------------------------------------------
const taskData = JSON.parse(localStorage.getItem('tasks')) || [];
const listData = JSON.parse(localStorage.getItem('lists')) || [];
let currentTask = {};
let currentList = {};
let activeListTitle = null;
let selectedDate = null;
let searchQuery = '';
const listColorPalette = [
    '#dbeafe',
    '#dcfce7',
    '#fef3c7',
    '#fce7f3',
    '#ede9fe',
    '#cffafe',
    '#ffedd5',
    '#e2e8f0',
];
const getRandomListColor = () =>
    listColorPalette[Math.floor(Math.random() * listColorPalette.length)];

let listColorsUpdated = false;
listData.forEach(list => {
    if (!list.color) {
        list.color = getRandomListColor();
        listColorsUpdated = true;
    }
});
if (listColorsUpdated) {
    localStorage.setItem('lists', JSON.stringify(listData));
}

//functions
// const removeSpecialChars = (str) => {
//     const cleanStr = str.replace(/[^a-zA-Z0-9 ]/g, '');
//     return cleanStr;
// }
let alphaSort = false;
let dueDateSort = false;


//GENERAL HELPERS ---------------------------------------------------------------------
const formSnapshots = new WeakMap();

const getFormValues = (form) =>
    Object.fromEntries(new FormData(form));

const snapshotForm = (form) =>
    formSnapshots.set(form, getFormValues(form));

const populateParentOptions = (selectedParentId = '') => {
    const options = [new Option('No parent task', '')];
    taskData
        .filter(task => !task.parentId && task.id !== currentTask.id)
        .forEach(task => options.push(new Option(task.title, task.id)));
    parentInput.replaceChildren(...options);
    parentInput.value = selectedParentId;
};

const getListByTitle = (title) =>
    listData.find(list => list.title.trim().toLowerCase() === title.trim().toLowerCase());

const reset = (type) => {
    if (type === 'task') {
        addOrUpdateTaskBtn.textContent = 'Add Task';
        taskFormTitle.textContent = 'Task details';
        titleInput.value = '';
        dateInput.value = '';
        listInput.value = '';
        parentInput.value = '';
        taskParentField.hidden = false;
        descriptionInput.value = '';
        currentTask = {};
        populateParentOptions();
        snapshotForm(taskForm);
    };

    if (type === 'list') {
        addOrUpdateListBtn.textContent = 'Create List';
        listFormTitle.value = '';
        listFormDate.value = '';
        listFormDescription.value = '';
        currentList = {};
        snapshotForm(listForm);
    };

    if (type === 'button') {
        addNewBtn.classList.toggle('selected');
        createBtnDropdown.classList.toggle('open');
    };

};

const formHasChanges = (form) => {
    const original = formSnapshots.get(form);
    if (!original) {
        throw new Error(`Missing initial form snapshot for ${form.id}`);
    }

    const current = getFormValues(form);
    return Object.keys({ ...original, ...current })
        .some(name => original[name] !== current[name]);
};

const hasChanges = (form) => {
    if (formHasChanges(form)) {
        confirmCloseDialog.showModal();
    } else {
        form.classList.add('hidden');
        reset(form.dataset.type);
    }
};

const closeVisibleFormBeforeSwitch = () => {
    const visibleForm = [...forms].find(form => !form.classList.contains('hidden'));
    if (!visibleForm) return false;
    if (formHasChanges(visibleForm)) {
        confirmCloseDialog.showModal();
        return true;
    }
    visibleForm.classList.add('hidden');
    reset(visibleForm.dataset.type);
    return false;
};

const toggleCollapsable = (el) => {
    const subtaskLists = Array.from(document.querySelectorAll('.subtask-container'));
    const subtaskList = subtaskLists.find(list => list.id === el.dataset.list);
    const isExpanded = subtaskList.classList.toggle('hidden') === false;
    el.setAttribute('aria-expanded', String(isExpanded));
}

const sortByAlpha = () => {
    alphaSort = !alphaSort;
    sortAlphaBtn.classList.toggle('active', alphaSort);
    updateMobileSortSelect();
    updateTaskContainer();
};

const sortByDueDate = () => {
    dueDateSort = !dueDateSort;
    sortDueFirstBtn.classList.toggle('active', dueDateSort);
    updateMobileSortSelect();
    updateTaskContainer();
};

const updateMobileSortSelect = () => {
    mobileSortSelect.value = dueDateSort ? 'due' : alphaSort ? 'alpha' : '';
};

const countSubtasks = (el) => {
    const count = el.childElementCount;
    if (!count) {
        return '';
    }
    return count;
}

const toDateKey = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

const getTodayDateKey = () => toDateKey(new Date());

const renderDateStrip = () => {
    const dateCount = window.matchMedia('(max-width: 760px)').matches ? 5 : 10;
    if (dateStrip.childElementCount === dateCount) return false;

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayKey = getTodayDateKey();
    const dateButtons = Array.from({ length: dateCount }, (_, offset) => {
        const date = new Date(today);
        date.setDate(today.getDate() + offset);
        const dateKey = toDateKey(date);
        const dayType = dateKey < todayKey ? 'past' : dateKey === todayKey ? 'today' : 'future';
        const button = document.createElement('button');
        button.type = 'button';
        button.className = `date-tile date-tile--${dayType}`;
        button.dataset.date = dateKey;
        button.setAttribute('aria-pressed', String(dateKey === selectedDate));

        const weekday = document.createElement('span');
        weekday.className = 'date-tile-weekday';
        weekday.textContent = date.toLocaleDateString(undefined, { weekday: 'short' });

        const day = document.createElement('span');
        day.className = 'date-tile-day';
        day.textContent = String(date.getDate()).padStart(2, '0');

        button.append(weekday, day);
        return button;
    });

    dateStrip.replaceChildren(...dateButtons);
    if (selectedDate && !dateButtons.some(button => button.dataset.date === selectedDate)) {
        selectedDate = null;
    }
    return true;
};

const matchesList = (task, listTitle) => task.list?.trim().toLowerCase() === listTitle.trim().toLowerCase();

const getVisibleTasks = () => {
    let visibleTasks = taskData.filter(task => {
        if (task.parentId) return false;
        if (activeListTitle && !matchesList(task, activeListTitle)) return false;
        if (selectedDate && task.date !== selectedDate) return false;
        if (searchQuery) {
            const searchableText = `${task.title} ${task.description ?? ''} ${task.list ?? ''} ${task.date ?? ''}`.toLowerCase();
            if (!searchableText.includes(searchQuery)) return false;
        }
        return true;
    });

    if (alphaSort) {
        visibleTasks = visibleTasks.sort((a, b) => a.title.localeCompare(b.title));
    }
    if (dueDateSort) {
        visibleTasks = visibleTasks.sort((a, b) => (a.date ?? '').localeCompare(b.date ?? ''));
    }
    return visibleTasks;
};

const createEmptyState = () => {
    const message = document.createElement('p');
    message.className = 'empty-state';
    message.textContent = 'No tasks yet. Click + to create a task or list.';
    return message;
};


//TASKS ---------------------------------------------------------------------
const addOrUpdateTask = () => {
    if (!titleInput.value.trim()) {
        alert('Please provide a title. Tasks without names cannot be accomplished.');
        return;
    }
    const dataArrIndex = taskData.findIndex(item => item.id === currentTask.id);
    const parentId = parentInput.value || null;
    const parentTask = parentId ? taskData.find(task => task.id === parentId) : null;
    if (parentId && (!parentTask || parentTask.parentId || parentTask.id === currentTask.id)) {
        alert('Choose a valid top-level parent task.');
        return;
    }
    if (currentTask.id && !currentTask.parentId && parentId &&
        taskData.some(task => task.parentId === currentTask.id)) {
        alert('A task with subtasks must remain a top-level task.');
        return;
    }
    const listTitle = listInput.value.trim();
    const listExists = listData.some(list => list.title.trim().toLowerCase() === listTitle.toLowerCase());
    const taskObj = {
        id: currentTask.id || crypto.randomUUID(),
        timestamp: Date.now(),
        title: titleInput.value,
        date: dateInput.value,
        list: listTitle || null,
        parentId,
        description: descriptionInput.value,
        completed: currentTask.completed ?? false,
    };

    //not a current parent or child task, no parent task assigned - new primary task
    if (listTitle && !listExists) {
        createList();
    }
    if (dataArrIndex === -1) {
        taskData.unshift(taskObj);
    } else {
        taskData[dataArrIndex] = taskObj;
    }

    localStorage.setItem('tasks', JSON.stringify(taskData));
    updateTaskContainer();
    updateListContainer();
    reset('task');
};

const deleteTask = (buttonEl) => {
    const taskCard = buttonEl.closest('.subtask, .task');
    if (!taskCard) {
        console.error('Cannot find task card to delete.');
        return;
    }
    const dataArrIndex = taskData.findIndex(item => item.id === taskCard.id);
    if (dataArrIndex === -1) {
        console.error('cannot find task');
        return;
    };

    const [deletedTask] = taskData.splice(dataArrIndex, 1);
    if (!deletedTask.parentId) {
        taskData.forEach(task => {
            if (task.parentId === deletedTask.id) {
                task.parentId = null;
            }
        });
    }
    taskCard.remove();
    localStorage.setItem('tasks', JSON.stringify(taskData));
    updateListContainer();
    updateTaskContainer();
};

const editTask = (buttonEl) => {
    const taskCard = buttonEl.closest('.task, .subtask');
    if (!taskCard) return;
    const dataArrIndex = taskData.findIndex(item => item.id === taskCard.id);
    if (dataArrIndex === -1) {
        return console.error('cannot find task.');
    };
    if (closeVisibleFormBeforeSwitch()) return;
    currentTask = taskData[dataArrIndex];
    populateParentOptions(currentTask.parentId ?? '');
    taskParentField.hidden = false;
    taskFormTitle.textContent = currentTask.parentId ? 'Subtask details' : 'Task details';
    titleInput.value = currentTask.title;
    dateInput.value = currentTask.date;
    listInput.value = currentTask.list;
    descriptionInput.value = currentTask.description;
    addOrUpdateTaskBtn.textContent = currentTask.parentId ? 'Update Subtask' : 'Update Task';
    setForm();
    snapshotForm(taskForm);
};

const openNewTaskForm = ({ parentTask = null, listTitle = '' } = {}) => {
    if (closeVisibleFormBeforeSwitch()) return;
    reset('task');
    populateParentOptions(parentTask?.id ?? '');
    parentInput.value = parentTask?.id ?? '';
    taskParentField.hidden = Boolean(parentTask);
    taskFormTitle.textContent = parentTask ? 'New subtask' : 'Task details';
    addOrUpdateTaskBtn.textContent = parentTask ? 'Add Subtask' : 'Add Task';
    listInput.value = listTitle;
    setForm();
    snapshotForm(taskForm);
};

const updateTaskContainer = () => {
    const visibleTasks = getVisibleTasks();
    const visibleList = listData.find(list => list.title === activeListTitle);

    if (activeListTitle && visibleList) {
        tasksContainer.replaceChildren();
        const controls = listDashboard.querySelector('.form-btn-div');
        listDashboard.replaceChildren(controls, createListElement(visibleList, visibleTasks));
        listDashboard.dataset.list = visibleList.id;
        listDashboard.style.backgroundColor = visibleList.color;
        listDashboard.style.display = 'flex';
    } else {
        activeListTitle = null;
        listDashboard.style.display = 'none';
        listDashboard.style.backgroundColor = '';
        listDashboard.removeAttribute('data-list');
        tasksContainer.replaceChildren(
            ...(visibleTasks.length
                ? visibleTasks.map(task => createTaskElement(task))
                : [createEmptyState()])
        );
    }

    const isAllTasksActive = !activeListTitle && !selectedDate;
    allTasksFilter.classList.toggle('selected', isAllTasksActive);
    allTasksFilter.setAttribute('aria-pressed', String(isAllTasksActive));
    dateStrip.querySelectorAll('.date-tile').forEach(button => {
        const isSelected = button.dataset.date === selectedDate;
        button.classList.toggle('selected', isSelected);
        button.setAttribute('aria-pressed', String(isSelected));
    });
    updateSubtaskContainer();
    feather.replace();
};

    //check taskData for which dates are present
    //for each unique date render the date and divider div
    //render tasks with matching date under that div



const updateSubtaskContainer = () => {
    document.querySelectorAll('.subtask-container').forEach(container => {
        const parentTask = container.closest('.task');
        const subtasks = taskData.filter(task => task.parentId === parentTask.id);
        container.replaceChildren(...subtasks.map(task => createTaskElement(task)));
        const countDisplay = parentTask.querySelector('.subtask-count');
        const count = countSubtasks(container);
        countDisplay.textContent = count ? `(${count})` : '';
    })

    feather.replace();
};

const createTaskElement = (task, { showListChip = true } = {}) => {
    const card = document.createElement('div');

    //for subtasks
    if (task.parentId) {
        card.className = 'subtask';
        card.id = task.id;
        card.classList.toggle('completed', Boolean(task.completed));

        const checkboxTitleContainer = document.createElement('div');
        checkboxTitleContainer.className = 'task-checkbox';

        const checkbox = document.createElement('input');
        checkbox.id = task.id
        checkbox.type = 'checkbox';
        checkbox.name = 'status';
        checkbox.value = 'status';
        checkbox.checked = Boolean(task.completed);

        const title = document.createElement('label');
        title.className = 'subtask-title';
        title.htmlFor = task.id;
        title.textContent = task.title;

        checkboxTitleContainer.append(checkbox, title);

        const actions = document.createElement('div');
        actions.className = 'form-btn-div';

        const editButton = document.createElement('button');
        editButton.type = 'button';
        editButton.className = 'icon-btn task-action-btn';
        editButton.setAttribute('aria-label', `Edit ${task.title}`);
        const editIcon = document.createElement('i');
        editIcon.dataset.feather = 'edit-2';
        editIcon.setAttribute('aria-hidden', 'true');
        editButton.append(editIcon);
        editButton.addEventListener('click', () => editTask(editButton));

        const deleteButton = document.createElement('button');
        deleteButton.type = 'button';
        deleteButton.className = 'icon-btn task-action-btn delete-task-btn';
        deleteButton.setAttribute('aria-label', `Delete ${task.title}`);
        const deleteIcon = document.createElement('i');
        deleteIcon.dataset.feather = 'trash-2';
        deleteIcon.setAttribute('aria-hidden', 'true');
        deleteButton.append(deleteIcon);
        deleteButton.addEventListener('click', () => deleteTask(deleteButton));

        actions.append(editButton, deleteButton);

        card.append(checkboxTitleContainer, actions);

    } else { //for parent tasks
        card.className = 'task';
        card.id = task.id;
        card.classList.toggle('completed', Boolean(task.completed));

        const header = document.createElement('div');
        header.className = 'task-header';

        const checkboxContainer = document.createElement('div');
        checkboxContainer.className = 'task-checkbox';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.name = 'status';
        checkbox.value = 'status';
        checkbox.checked = Boolean(task.completed);

        const title = document.createElement('p');
        title.className = 'task-title';
        title.textContent = task.title;

        const titleDetails = document.createElement('div');
        titleDetails.className = 'task-title-details';
        titleDetails.append(title);
        if (task.date) {
            const dueDate = document.createElement('time');
            dueDate.className = 'task-due-date';
            dueDate.dateTime = task.date;
            dueDate.setAttribute('aria-label', `Due ${task.date.split('-').reverse().join('/')}`);

            const calendarIcon = document.createElement('i');
            calendarIcon.dataset.feather = 'calendar';
            calendarIcon.setAttribute('aria-hidden', 'true');

            const dateText = document.createElement('span');
            dateText.textContent = task.date.split('-').reverse().join('/');
            dueDate.append(calendarIcon, dateText);
            titleDetails.append(dueDate);
        }
        checkboxContainer.append(checkbox, titleDetails);

        const actions = document.createElement('div');
        actions.className = 'form-btn-div';

        const editButton = document.createElement('button');
        editButton.type = 'button';
        editButton.className = 'icon-btn task-action-btn';
        editButton.setAttribute('aria-label', `Edit ${task.title}`);
        const editIcon = document.createElement('i');
        editIcon.dataset.feather = 'edit-2';
        editIcon.setAttribute('aria-hidden', 'true');
        editButton.append(editIcon);
        editButton.addEventListener('click', () => editTask(editButton));

        const deleteButton = document.createElement('button');
        deleteButton.type = 'button';
        deleteButton.className = 'icon-btn task-action-btn delete-task-btn';
        deleteButton.setAttribute('aria-label', `Delete ${task.title}`);
        const deleteIcon = document.createElement('i');
        deleteIcon.dataset.feather = 'trash-2';
        deleteIcon.setAttribute('aria-hidden', 'true');
        deleteButton.append(deleteIcon);
        deleteButton.addEventListener('click', () => deleteTask(deleteButton));

        actions.append(editButton, deleteButton);
        header.append(checkboxContainer, actions);

        const body = document.createElement('div');
        body.className = 'task-body';

        const content = document.createElement('div');
        content.className = 'task-content';

        if (showListChip && task.list) {
            const list = document.createElement('span');
            list.className = 'task-list-chip';
            list.textContent = task.list;
            const listRecord = getListByTitle(task.list);
            if (listRecord) {
                list.style.backgroundColor = listRecord.color;
            }
            content.append(list);
        }

        if (content.childElementCount) {
            body.append(content);
        }

        if (task.description) {
            const descriptionContainer = document.createElement('div');
            descriptionContainer.className = 'task-content-2';

            const description = document.createElement('p');
            description.className = 'task-description';
            description.textContent = task.description;
            descriptionContainer.append(description);
            body.append(descriptionContainer);
        }

        const subtasks = document.createElement('div');
        subtasks.className = 'subtasks';


        const subtasksHeader = document.createElement('div');
        subtasksHeader.className = 'subtasks-header';

        const hasSubtasks = taskData.some(item => item.parentId === task.id);
        const subtaskContainerId = `subtasks-${task.id}`;
        if (hasSubtasks) {
            const collapseBtn = document.createElement('button');
            collapseBtn.className = 'icon-btn';
            collapseBtn.dataset.list = subtaskContainerId;
            collapseBtn.setAttribute('aria-expanded', 'false');
            collapseBtn.setAttribute('aria-controls', subtaskContainerId);
            collapseBtn.addEventListener('click', () => toggleCollapsable(collapseBtn));

            const icon = document.createElement('i');
            icon.dataset.feather = 'chevron-down';

            collapseBtn.append(icon);
            subtasksHeader.append(collapseBtn);
        };


        const subtasksTitle = document.createElement('p');
        subtasksTitle.className = 'subtasks-title';
        subtasksTitle.textContent = 'subtasks';

        const subtasksCount = document.createElement('span');
        subtasksCount.className = 'subtask-count';

        const addSubtasksBtn = document.createElement('button');
        addSubtasksBtn.type = 'button';
        addSubtasksBtn.className = 'btn';
        addSubtasksBtn.textContent = '+ add';
        addSubtasksBtn.setAttribute('aria-label', `Add subtask to ${task.title}`);
        addSubtasksBtn.addEventListener('click', () => openNewTaskForm({ parentTask: task }));

        subtasksHeader.append(subtasksTitle, subtasksCount, addSubtasksBtn);

        const subtaskContainer = document.createElement('div');
        subtaskContainer.className = 'subtask-container';
        subtaskContainer.id = subtaskContainerId;
        subtaskContainer.classList.toggle('hidden', hasSubtasks);

        subtasks.append(subtasksHeader, subtaskContainer);

        card.append(header, body, subtasks);

    };

    return card;
};


//LISTS ---------------------------------------------------------------------
const addOrUpdateList = () => {
    if (!listFormTitle.value.trim() && !listDashboard.querySelector('.dashboard-title').textContent.trim()) {
        alert('Please give your list a name; otherwise, it cannot materialize.');
        return;
    };
    const dataArrIndex = listData.findIndex(list => list.id === currentList.id);
    const previousTitle = dataArrIndex === -1 ? null : listData[dataArrIndex].title;
    const listObj = {
        id: currentList.id || `list-${crypto.randomUUID()}`,
        date: listFormDate.value || dateInput.value,
        title: listFormTitle.value.trim() || listInput.value.trim(),
        description: listFormDescription.value || null,
        color: currentList.color || getRandomListColor(),
    };

    if (dataArrIndex === -1) {
        listData.unshift(listObj);

    } else {
        listData[dataArrIndex] = listObj;
    }
    if (previousTitle && previousTitle !== listObj.title) {
        taskData.forEach(task => {
            if (matchesList(task, previousTitle)) {
                task.list = listObj.title;
            }
        });
        localStorage.setItem('tasks', JSON.stringify(taskData));
    }
    localStorage.setItem('lists', JSON.stringify(listData));
    activeListTitle = listObj.title;
    updateListContainer();
    listForm.classList.add('hidden');
    reset('list');
    updateTaskContainer();
};

const createList = () => {
    const listObj = {
        id: `list-${crypto.randomUUID()}`,
        date: dateInput.value,
        title: listInput.value.trim(),
        description: '',
        color: getRandomListColor(),
    }
    listData.unshift(listObj);
    localStorage.setItem('lists', JSON.stringify(listData));
};

const editList = (buttonEl) => {
    const listCard = buttonEl.closest('[data-list]');
    const lookupTitle = listCard.querySelector('.dashboard-title').textContent;
    const dataArrIndex = listData.findIndex(list => list.title === lookupTitle);
    if (dataArrIndex === -1) {
        return console.error('cannot find list');
    }
    if (closeVisibleFormBeforeSwitch()) return;
    currentList = listData[dataArrIndex];
    listFormTitle.value = currentList.title;
    listFormDate.value = currentList.date;
    listFormDescription.value = currentList.description;
    showForm(listForm);
    snapshotForm(listForm);
    addOrUpdateListBtn.textContent = 'Update List';
}

const deleteList = (buttonEl) => {
    const listCard = buttonEl.closest('[data-list]');
    const lookupTitle = listCard.querySelector('.dashboard-title').textContent;
    console.log(lookupTitle)
    const dataArrIndex = listData.findIndex(list => list.title === lookupTitle);
    const listToClear = listData[dataArrIndex];
    if (dataArrIndex === -1) {
        alert(`This list doesn't exist. Are you looking for a different list?`);
        return;
    } else {
        listData.splice(dataArrIndex, 1);
        taskData.forEach((task) => {
            if (matchesList(task, listToClear.title)) {
                task.list = null;
            }
        });
    };
    localStorage.setItem('lists', JSON.stringify(listData));
    localStorage.setItem('tasks', JSON.stringify(taskData));
    updateListContainer();
    updateTaskContainer();
    clearDashboard('list');
};

const updateListContainer = () => {
    const listElements = listData.map(list => {
        const listCard = document.createElement('div');
        listCard.className = 'list';
        listCard.dataset.listId = list.id;
        listCard.style.backgroundColor = list.color;
        const listTitle = document.createElement('p');
        listTitle.className = 'list-title';
        listTitle.textContent = list.title;
        const taskNumber = document.createElement('span');
        const taskCount = taskData.filter(task => matchesList(task, list.title)).length;
        taskNumber.className = 'task-count';
        taskNumber.textContent = taskCount > 0 ? `(${taskCount})` : '';
        listCard.append(listTitle, taskNumber);
        return listCard;
    });
    listContainer.replaceChildren(...listElements);
};


//UI RENDERING, ALL TYPES ---------------------------------------------------------------------
const createDashboardContent = (title, description, tasks) => {
    const content = document.createDocumentFragment();
    const header = document.createElement('div');
    header.className = 'dashboard-header';

    const titleAndAdd = document.createElement('div');
    titleAndAdd.className = 'title-and-add';

    const dashboardTitle = document.createElement('h3');
    dashboardTitle.className = 'dashboard-title';
    dashboardTitle.textContent = title;

    const addTaskButton = document.createElement('button');
    addTaskButton.className = 'add-task-inline-btn btn';
    addTaskButton.textContent = '+ add task';
    titleAndAdd.append(dashboardTitle, addTaskButton);

    const dashboardDescription = document.createElement('p');
    dashboardDescription.className = 'dashboard-description';
    dashboardDescription.textContent = description || '';
    header.append(titleAndAdd, dashboardDescription);

    const taskList = document.createElement('div');
    taskList.className = 'filtered-task-list';
    taskList.replaceChildren(
        ...(tasks.length
            ? tasks.map(task => createTaskElement(task, { showListChip: false }))
            : [createEmptyState()])
    );

    content.append(header, taskList);
    return content;
};

const createListElement = (list, tasks) => {
    return createDashboardContent(list.title, list.description, tasks);
};

const renderList = (e) => {
    const listElement = e.target.closest('.list');
    const listToRender = listData.find(list => list.id === listElement.dataset.listId);
    if (!listToRender) return;
    activeListTitle = listToRender.title;
    updateTaskContainer();
};

const clearDashboard = (type) => {
    if (type === 'list') {
        activeListTitle = null;
        listDashboard.style.display = 'none';
    };
}

const showForm = (form) => {
    forms.forEach(form => form.classList.add('hidden'));
    form.classList.remove('hidden');
};

const setForm = () => {
    taskFormHome.after(taskForm);
    showForm(taskForm);
};

const openNewListForm = () => {
    if (closeVisibleFormBeforeSwitch()) return;
    reset('list');
    showForm(listForm);
}

renderDateStrip();
updateTaskContainer();
window.addEventListener('resize', () => {
    if (renderDateStrip()) updateTaskContainer();
});
if (listData.length) {
    updateListContainer();
}


//EVENT LISTENERS ---------------------------------------------------------------------
addNewBtn.addEventListener('click', () => {
    addNewBtn.ariaExpanded = addNewBtn.ariaExpanded !== 'true' ? 'true' : 'false';
    reset('button');
});
openTaskFormBtn.addEventListener('click', (e) => {
    openNewTaskForm();
    reset('button');
});
openListFormBtn.addEventListener('click', openNewListForm);

closeFormBtns.forEach(button => button.addEventListener('click', (e) => {
    const form = e.currentTarget.form;
    hasChanges(form);
}))

cancelBtn.addEventListener('click', () => { confirmCloseDialog.close() });

discardBtn.addEventListener('click', () => {
    confirmCloseDialog.close()
    const currentForm = [taskForm, listForm]
        .find(form => getComputedStyle(form).display !== 'none');
    reset(currentForm.dataset.type);
    currentForm.classList.toggle('hidden');
});

taskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    addOrUpdateTask(e);
});

listForm.addEventListener('submit', (e) => {
    e.preventDefault();
    addOrUpdateList();
});

editListBtn.addEventListener('click', (e) => editList(e.currentTarget));

deleteListBtn.addEventListener('click', (e) => deleteList(e.currentTarget));

listContainer.addEventListener('click', (e) => {
    if (e.target.closest('.list')) {
        renderList(e);
    }
});

mobileHeaderIcons.forEach(button => {
    button.addEventListener('click', () => {
        const container = document.getElementById(button.getAttribute('aria-controls'));
        const isExpanded = button.getAttribute('aria-expanded') !== 'true';
        container.classList.toggle('mobile-open', isExpanded);
        button.setAttribute('aria-expanded', String(isExpanded));
    });
});

sidebar.addEventListener('click', (event) => {
    if (event.target.closest('button, .list')) return;

    const isCollapsed = sidebar.classList.toggle('collapsed');
    const listIconBtn = document.querySelector('#lists-header-sidebar .icon-btn');
    const listIcon = document.createElement('i');
    listIcon.dataset.feather = isCollapsed ? 'file' : 'file-plus';
    listIconBtn.replaceChildren(listIcon);
    const isMinimized = allTasksFilter.classList.toggle('minimized');
    allTasksFilter.innerText = isMinimized? '✓' : 'All Tasks';
    feather.replace();
});

todoApp.addEventListener('change', (event) => {
    if (!event.target.matches('.task input[type="checkbox"], .subtask input[type="checkbox"]')) return;

    const taskElement = event.target.closest('.task, .subtask');
    const taskToUpdate = taskData.find(task => task.id === taskElement.id);
    if (!taskToUpdate) return;

    taskToUpdate.completed = event.target.checked;
    taskElement.classList.toggle('completed', taskToUpdate.completed);
    localStorage.setItem('tasks', JSON.stringify(taskData));
});

listDashboard.addEventListener('click', (event) => {
    if (event.target.closest('.add-task-inline-btn')) {
        openNewTaskForm({ listTitle: activeListTitle ?? '' });
    }
});

allTasksFilter.addEventListener('click', () => {
    activeListTitle = null;
    selectedDate = null;
    updateTaskContainer();
});

dateStrip.addEventListener('click', (event) => {
    const dateButton = event.target.closest('.date-tile');
    if (!dateButton) return;
    selectedDate = dateButton.dataset.date;
    updateTaskContainer();
});

search.addEventListener('input', (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    updateTaskContainer();
});


sortAlphaBtn.addEventListener('click', () => sortByAlpha());

sortDueFirstBtn.addEventListener('click', () => sortByDueDate());

mobileSortSelect.addEventListener('change', () => {
    alphaSort = mobileSortSelect.value === 'alpha';
    dueDateSort = mobileSortSelect.value === 'due';
    sortAlphaBtn.classList.toggle('active', alphaSort);
    sortDueFirstBtn.classList.toggle('active', dueDateSort);
    updateTaskContainer();
});


sidebarAddListBtn.addEventListener('click', openNewListForm);