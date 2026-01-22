import { effect, Injectable, signal } from '@angular/core';
import { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  tasks = signal<Task[]>(this.loadFromStorage());

  private storageEffect = effect(() => {
    localStorage.setItem('tasks', JSON.stringify(this.tasks()))
  })

  addTask(title: string){
    const newTask: Task = {id: Date.now(), title, completed: false};
    this.tasks.update(tasks => [...tasks, newTask])
  }

  deleteTask(id: number){
    this.tasks.update(task => task.filter(task => task.id !== id));
  }

  toggleTask(id: number){
    this.tasks.update(tasks => tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task))
  }

  private loadFromStorage(){
    const data = localStorage.getItem('tasks');
    return data ? JSON.parse(data) : [];
  }
}
