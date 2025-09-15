package com.todolist.service;

import com.todolist.model.Task;
import com.todolist.model.User;
import com.todolist.repository.TaskRepository;
import com.todolist.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@SpringBootTest
public class TaskServiceTest {

    @Mock
    private TaskRepository taskRepository;

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private TaskService taskService;

    private User testUser;
    private Task testTask;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);

        // 创建测试用户
        testUser = new User();
        testUser.setId(1L);
        testUser.setUsername("testuser");
        testUser.setEmail("test@example.com");

        // 创建测试任务
        testTask = new Task();
        testTask.setId(1L);
        testTask.setTitle("Test Task");
        testTask.setDescription("This is a test task");
        testTask.setUser(testUser);
        testTask.setCompleted(false);
        testTask.setPriority(Task.Priority.MEDIUM);
        testTask.setDueDate(LocalDate.now().plusDays(7));

        // 模拟SecurityContextHolder
        SecurityContextHolder.getContext().setAuthentication(new org.springframework.security.authentication.UsernamePasswordAuthenticationToken(
                "testuser", "password"));

        // 模拟用户仓库行为
        when(userRepository.findByUsername("testuser")).thenReturn(Optional.of(testUser));
    }

    @Test
    void testGetAllTasks() {
        // 准备数据
        List<Task> tasks = new ArrayList<>();
        tasks.add(testTask);

        // 模拟仓库行为
        when(taskRepository.findByUserId(1L)).thenReturn(tasks);

        // 执行方法
        var result = taskService.getAllTasks();

        // 验证结果
        assertEquals(1, result.size());
        assertEquals("Test Task", result.get(0).getTitle());
        verify(taskRepository, times(1)).findByUserId(1L);
    }

    @Test
    void testCreateTask() {
        // 准备数据
        Task newTask = new Task();
        newTask.setTitle("New Task");
        newTask.setDescription("This is a new task");

        // 模拟仓库行为
        when(taskRepository.save(any(Task.class))).thenReturn(newTask);

        // 执行方法
        var result = taskService.createTask(newTask);

        // 验证结果
        assertEquals(200, result.getStatusCodeValue());
        verify(taskRepository, times(1)).save(any(Task.class));
    }

    @Test
    void testUpdateTask() {
        // 准备数据
        Task updatedTask = new Task();
        updatedTask.setTitle("Updated Task");
        updatedTask.setDescription("This is an updated task");

        // 模拟仓库行为
        when(taskRepository.findByIdAndUserId(1L, 1L)).thenReturn(Optional.of(testTask));
        when(taskRepository.save(any(Task.class))).thenReturn(updatedTask);

        // 执行方法
        var result = taskService.updateTask(1L, updatedTask);

        // 验证结果
        assertEquals(200, result.getStatusCodeValue());
        verify(taskRepository, times(1)).findByIdAndUserId(1L, 1L);
        verify(taskRepository, times(1)).save(any(Task.class));
    }

    @Test
    void testDeleteTask() {
        // 模拟仓库行为
        when(taskRepository.findByIdAndUserId(1L, 1L)).thenReturn(Optional.of(testTask));
        doNothing().when(taskRepository).deleteById(1L);

        // 执行方法
        var result = taskService.deleteTask(1L);

        // 验证结果
        assertEquals(200, result.getStatusCodeValue());
        verify(taskRepository, times(1)).findByIdAndUserId(1L, 1L);
        verify(taskRepository, times(1)).deleteById(1L);
    }

    @Test
    void testToggleTaskCompletion() {
        // 模拟仓库行为
        when(taskRepository.findByIdAndUserId(1L, 1L)).thenReturn(Optional.of(testTask));
        when(taskRepository.save(any(Task.class))).thenReturn(testTask);

        // 执行方法
        var result = taskService.toggleTaskCompletion(1L, true);

        // 验证结果
        assertEquals(200, result.getStatusCodeValue());
        assertEquals(true, testTask.isCompleted());
        verify(taskRepository, times(1)).findByIdAndUserId(1L, 1L);
        verify(taskRepository, times(1)).save(any(Task.class));
    }

    @Test
    void testGetTaskStatistics() {
        // 模拟仓库行为
        when(taskRepository.countByUserIdAndCompleted(1L, true)).thenReturn(5L);
        when(taskRepository.countByUserIdAndCompleted(1L, false)).thenReturn(3L);

        // 执行方法
        var result = taskService.getTaskStatistics();

        // 验证结果
        assertEquals(200, result.getStatusCodeValue());
        verify(taskRepository, times(1)).countByUserIdAndCompleted(1L, true);
        verify(taskRepository, times(1)).countByUserIdAndCompleted(1L, false);
    }

}