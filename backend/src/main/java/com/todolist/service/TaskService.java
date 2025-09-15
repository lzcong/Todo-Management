package com.todolist.service;

import com.todolist.dto.TaskDTO;
import com.todolist.dto.TaskStatisticsDTO;
import com.todolist.model.Task;
import com.todolist.model.User;
import com.todolist.repository.TaskRepository;
import com.todolist.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class TaskService {

    @Autowired
    TaskRepository taskRepository;

    @Autowired
    UserRepository userRepository;

    // 获取当前登录的用户
    private User getCurrentUser() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found: " + username));
    }

    // 获取用户的所有任务
    public List<TaskDTO> getAllTasks() {
        User user = getCurrentUser();
        List<Task> tasks = taskRepository.findByUserId(user.getId());
        return tasks.stream().map(TaskDTO::fromEntity).collect(Collectors.toList());
    }

    // 创建新任务
    public ResponseEntity<?> createTask(Task task) {
        User user = getCurrentUser();
        task.setUser(user);
        Task savedTask = taskRepository.save(task);
        return ResponseEntity.ok(TaskDTO.fromEntity(savedTask));
    }

    // 更新任务
    public ResponseEntity<?> updateTask(Long taskId, Task updatedTask) {
        User user = getCurrentUser();
        Optional<Task> taskOptional = taskRepository.findByIdAndUserId(taskId, user.getId());

        if (taskOptional.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Task not found");
        }

        Task task = taskOptional.get();
        task.setTitle(updatedTask.getTitle());
        task.setDescription(updatedTask.getDescription());
        task.setPriority(updatedTask.getPriority());
        task.setDueDate(updatedTask.getDueDate());
        task.setTag(updatedTask.getTag());
        task.setCompleted(updatedTask.isCompleted());

        Task savedTask = taskRepository.save(task);
        return ResponseEntity.ok(TaskDTO.fromEntity(savedTask));
    }

    // 删除任务
    public ResponseEntity<?> deleteTask(Long taskId) {
        User user = getCurrentUser();
        Optional<Task> taskOptional = taskRepository.findByIdAndUserId(taskId, user.getId());

        if (taskOptional.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Task not found");
        }

        taskRepository.deleteById(taskId);
        return ResponseEntity.ok("Task deleted successfully");
    }

    // 切换任务完成状态
    public ResponseEntity<?> toggleTaskCompletion(Long taskId, boolean completed) {
        User user = getCurrentUser();
        Optional<Task> taskOptional = taskRepository.findByIdAndUserId(taskId, user.getId());

        if (taskOptional.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Task not found");
        }

        Task task = taskOptional.get();
        task.setCompleted(completed);
        taskRepository.save(task);
        return ResponseEntity.ok(TaskDTO.fromEntity(task));
    }

    // 获取任务统计信息
    public ResponseEntity<?> getTaskStatistics() {
        User user = getCurrentUser();
        long completedTasks = taskRepository.countByUserIdAndCompleted(user.getId(), true);
        long pendingTasks = taskRepository.countByUserIdAndCompleted(user.getId(), false);
        return ResponseEntity.ok(new TaskStatisticsDTO(completedTasks, pendingTasks));
    }

}