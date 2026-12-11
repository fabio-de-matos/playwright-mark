import { test, expect } from '@playwright/test';
import { TaskModel } from './fixture/task.model';
import { createTask, deleteTaskByHelper } from './support/helpers';
import { TasksPage } from './pages/tasks.page';
import data from './fixture/tasks.json';

let tasksPage: TasksPage;

test.beforeEach(async ({ page }) => {
    tasksPage = new TasksPage(page);
});

test.describe('Gestor de tarefas', () => {

    test('Deve poder cadastrar uma nova tarefa', async ({ request }) => {
        const task = data.success as TaskModel;

        await deleteTaskByHelper(request, task.name);

        await tasksPage.goto();
        await tasksPage.create(task);

        await expect(tasksPage.createdTask(task.name)).toBeVisible();

    })

    test('Não deve poder cadastrar uma tarefa duplicada', async ({ request }) => {
        const task = data.duplicate as TaskModel;

        await deleteTaskByHelper(request, task.name);
        await createTask(request, task);

        await tasksPage.goto();
        await tasksPage.create(task);
        await expect(tasksPage.modalMessage('Task already exists!')).toBeVisible();
    })

    test('Deve validar campo obrigatório', async () => {
        const task = data.required as TaskModel;

        await tasksPage.goto();
        await tasksPage.create(task);
        await tasksPage.validateRequiredField(tasksPage.inputNewTask, 'This is a required field');
    })

    test('Deve poder concluir uma tarefa', async ({ request }) => {
        const task = data.update as TaskModel;

        await deleteTaskByHelper(request, task.name);
        await createTask(request, task);

        await tasksPage.goto();
        await tasksPage.finishTask(task.name);
        await tasksPage.validateIfTaskIsCompleted(task.name);

    })

    test('Deve poder excluir uma tarefa', async ({ request }) => {
        const task = data.delete as TaskModel;

        await deleteTaskByHelper(request, task.name);
        await createTask(request, task);

        await tasksPage.goto();
        await tasksPage.deleteTask(task.name);
        await tasksPage.validateIfTaskWasDeleted(task.name);
    })

})