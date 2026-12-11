import { Page, Locator, expect } from '@playwright/test';
import { TaskModel } from '../fixture/task.model';

export class TasksPage {

    constructor(private readonly page: Page) { }

    // Elementos estáticos (getters)
    get inputNewTask() {
        return this.page.locator('input[class*=InputNewTask]');
    }

    get createButton() {
        return this.page.locator('css=button >> text=Create');
    }

    get completedTaskItem() {
        return this.page.locator('xpath=//p[contains(@class,"Selected")]')
    }

    // Elementos dinâmicos (métodos)
    createdTask(taskName: string) {
        return this.page.locator(`css=div[class*="listItem"] p >> text=${taskName}`);
    }

    modalMessage(text: string) {
        return this.page.locator(`css=div[class*='modal'] div >> text='${text}'`);
    }

    finishTaskToogle(taskName: string) {
        return this.page.locator(`xpath=//p[text()="${taskName}"]/../button[contains(@class,"listItemToggle")]`);
    }

    deleteTaskButton(taskName: string) {
        return this.page.locator(`xpath=//p[text()="${taskName}"]/../button[contains(@class,"listItemDeleteButton")]`);
    }

    taskItem(taskName: string) {
        return this.page.locator(`xpath=//p[text()="${taskName}"]`);
    }

    //actions
    async goto() {
        await this.page.goto('/');
    }

    async create(task: TaskModel) {
        await this.inputNewTask.fill(task.name);
        await this.createButton.click()
    }

    async finishTask(taskName: string) {
        await this.finishTaskToogle(taskName).click();
    }

    async deleteTask(taskName: string) {
        await this.deleteTaskButton(taskName).click();
    }

    //assertions
    async validateRequiredField(fieldLocator: Locator, expectedMessage: string) {
        await expect(fieldLocator).toBeFocused();

        const validationMessage = await fieldLocator.evaluate(
            (element: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) => {
                return element.validationMessage;
            }
        );

        expect(validationMessage).toBe(expectedMessage);
    }

    async validateIfTaskIsCompleted(taskName: string) {
        const taskItem = this.taskItem(taskName);
        await expect(taskItem).toHaveClass(/Selected/);
        await expect(taskItem).toHaveCSS('text-decoration-line', 'line-through');
    }

    async validateIfTaskWasDeleted(taskName: string) {
        const taskItem = this.taskItem(taskName);
        await expect(taskItem).toHaveCount(0);
        await expect(taskItem).not.toBeVisible();
    }
}
