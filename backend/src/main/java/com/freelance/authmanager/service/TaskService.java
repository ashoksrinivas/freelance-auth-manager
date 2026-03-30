package com.freelance.authmanager.service;

import com.freelance.authmanager.dto.ProjectResponse;
import com.freelance.authmanager.dto.TaskRequest;
import com.freelance.authmanager.dto.TaskResponse;
import com.freelance.authmanager.model.AppUser;
import com.freelance.authmanager.model.Project;
import com.freelance.authmanager.model.TaskItem;
import com.freelance.authmanager.repository.TaskRepository;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class TaskService {

    private final TaskRepository taskRepository;
    private final ProjectService projectService;
    private final UserService userService;
    private final UserMapper userMapper;

    public TaskService(TaskRepository taskRepository,
                       ProjectService projectService,
                       UserService userService,
                       UserMapper userMapper) {
        this.taskRepository = taskRepository;
        this.projectService = projectService;
        this.userService = userService;
        this.userMapper = userMapper;
    }

    public List<TaskResponse> getTasks(Authentication authentication) {
        List<TaskItem> tasks;
        if (userService.isAdmin(authentication)) {
            tasks = taskRepository.findAll();
        } else {
            Long userId = userService.findByEmail(authentication.getName()).getId();
            tasks = taskRepository.findByAssigneeIdOrProjectOwnerId(userId, userId);
        }
        List<TaskResponse> responses = new ArrayList<TaskResponse>();
        tasks.forEach(task -> responses.add(toResponse(task)));
        return responses;
    }

    public TaskResponse createTask(TaskRequest request, Authentication authentication) {
        Project project = projectService.getAuthorizedProject(request.getProjectId(), authentication);
        AppUser assignee = userService.findById(request.getAssigneeId());
        validateAssignee(authentication, assignee, project);

        TaskItem task = new TaskItem();
        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        task.setPriority(request.getPriority());
        task.setStatus(request.getStatus());
        task.setDueDate(request.getDueDate());
        task.setProject(project);
        task.setAssignee(assignee);
        return toResponse(taskRepository.save(task));
    }

    public TaskResponse updateTask(Long id, TaskRequest request, Authentication authentication) {
        TaskItem task = getAuthorizedTask(id, authentication);
        Project project = projectService.getAuthorizedProject(request.getProjectId(), authentication);
        AppUser assignee = userService.findById(request.getAssigneeId());
        validateAssignee(authentication, assignee, project);

        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        task.setPriority(request.getPriority());
        task.setStatus(request.getStatus());
        task.setDueDate(request.getDueDate());
        task.setProject(project);
        task.setAssignee(assignee);
        return toResponse(taskRepository.save(task));
    }

    public void deleteTask(Long id, Authentication authentication) {
        taskRepository.delete(getAuthorizedTask(id, authentication));
    }

    private TaskItem getAuthorizedTask(Long id, Authentication authentication) {
        TaskItem task = taskRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Task not found"));

        if (userService.isAdmin(authentication)) {
            return task;
        }

        String currentUserEmail = authentication.getName();
        if (!task.getProject().getOwner().getEmail().equals(currentUserEmail)
                && !task.getAssignee().getEmail().equals(currentUserEmail)) {
            throw new IllegalArgumentException("You do not have access to this task");
        }
        return task;
    }

    private void validateAssignee(Authentication authentication, AppUser assignee, Project project) {
        if (userService.isAdmin(authentication)) {
            return;
        }

        String currentUserEmail = authentication.getName();
        if (!assignee.getEmail().equals(currentUserEmail)
                && !project.getOwner().getEmail().equals(currentUserEmail)) {
            throw new IllegalArgumentException("Assignee is not available for this request");
        }
    }

    private TaskResponse toResponse(TaskItem task) {
        TaskResponse response = new TaskResponse();
        response.setId(task.getId());
        response.setTitle(task.getTitle());
        response.setDescription(task.getDescription());
        response.setPriority(task.getPriority());
        response.setStatus(task.getStatus());
        response.setDueDate(task.getDueDate());

        ProjectResponse projectResponse = new ProjectResponse();
        projectResponse.setId(task.getProject().getId());
        projectResponse.setName(task.getProject().getName());
        projectResponse.setDescription(task.getProject().getDescription());
        projectResponse.setStatus(task.getProject().getStatus());
        projectResponse.setOwner(userMapper.toResponse(task.getProject().getOwner()));
        response.setProject(projectResponse);
        response.setAssignee(userMapper.toResponse(task.getAssignee()));
        return response;
    }
}
