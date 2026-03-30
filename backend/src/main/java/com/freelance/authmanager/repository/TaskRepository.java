package com.freelance.authmanager.repository;

import com.freelance.authmanager.model.TaskItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TaskRepository extends JpaRepository<TaskItem, Long> {
    List<TaskItem> findByAssigneeId(Long assigneeId);
    List<TaskItem> findByAssigneeIdOrProjectOwnerId(Long assigneeId, Long ownerId);
    void deleteByProjectId(Long projectId);
}
