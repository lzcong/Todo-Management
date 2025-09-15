package com.todolist.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class TaskStatisticsDTO {

    private long completed;
    private long pending;

}