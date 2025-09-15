package com.todolist.controller;

import com.todolist.dto.TaskDTO;
import com.todolist.model.Task;
import com.todolist.service.TaskService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:3000", maxAge = 3600)
@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    @Autowired
    TaskService taskService;

    // 获取所有任务
    @GetMapping
    public List<TaskDTO> getAllTasks() {
        return taskService.getAllTasks();
    }

    // 创建新任务
    @PostMapping
    public ResponseEntity<?> createTask(@RequestBody Task task) {
        return taskService.createTask(task);
    }

    // 更新任务
    @PutMapping("/{id}")
    public ResponseEntity<?> updateTask(@PathVariable("id") Long id, @RequestBody Task task) {
        return taskService.updateTask(id, task);
    }

    // 删除任务
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteTask(@PathVariable("id") Long id) {
        return taskService.deleteTask(id);
    }

    // 切换任务完成状态 - 使用对象包装以便前端正确序列化
    @PutMapping("/{id}/toggle")
    public ResponseEntity<?> toggleTaskCompletion(@PathVariable("id") Long id, @RequestBody ToggleRequest toggleRequest) {
        return taskService.toggleTaskCompletion(id, toggleRequest.isCompleted());
    }
    
    // 用于接收任务完成状态切换请求的内部类
    public static class ToggleRequest {
        private boolean completed;
        
        public boolean isCompleted() {
            return completed;
        }
        
        public void setCompleted(boolean completed) {
            this.completed = completed;
        }
    }

    // 获取任务统计信息
    @GetMapping("/statistics")
    public ResponseEntity<?> getTaskStatistics() {
        return taskService.getTaskStatistics();
    }

}