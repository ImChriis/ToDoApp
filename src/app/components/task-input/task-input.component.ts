import { Component, inject } from '@angular/core';
import { TaskService } from '../../@core/services/task.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-input',
  imports: [CommonModule, FormsModule],
  templateUrl: './task-input.component.html',
  styleUrl: './task-input.component.css'
})
export class TaskInputComponent {
  private taskService = inject(TaskService);
  taskTitle = '';
  
  add(){
    if(this.taskTitle.trim()){
      this.taskService.addTask(this.taskTitle);
      this.taskTitle = '';
    }
  }
}
