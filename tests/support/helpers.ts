import { APIRequestContext, expect } from '@playwright/test';
import { TaskModel } from '../fixture/task.model';
require('dotenv').config();

export async function deleteTaskByHelper(request: APIRequestContext, taskName: string) {
    await request.delete(`${process.env.API_BASE_URL}/helper/tasks/${taskName}`);
}

export async function createTask(request: APIRequestContext, task: TaskModel) {
    const newTask = await request.post(`${process.env.API_BASE_URL}/tasks`, { data: task });
    await expect(newTask.ok()).toBeTruthy();
}