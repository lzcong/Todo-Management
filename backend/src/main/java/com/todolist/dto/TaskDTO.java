package com.todolist.dto;

import com.todolist.model.Task;
import lombok.Data;
import java.time.LocalDate;

@Data
public class TaskDTO {

    private Long id;
    private String title;
    private String description;
    private Task.Priority priority;
    private LocalDate dueDate;
    private Task.Tag tag;
    private boolean completed;

    // 从Task实体转换为TaskDTO的静态方法
    public static TaskDTO fromEntity(Task task) {
        TaskDTO dto = new TaskDTO();
        dto.setId(task.getId());
        dto.setTitle(task.getTitle());
        dto.setDescription(task.getDescription());
        dto.setPriority(task.getPriority());
        dto.setDueDate(task.getDueDate());
        dto.setTag(task.getTag());
        dto.setCompleted(task.isCompleted());
        return dto;
    }

}