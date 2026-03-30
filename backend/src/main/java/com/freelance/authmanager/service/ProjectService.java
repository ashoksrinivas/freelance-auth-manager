package com.freelance.authmanager.service;

import com.freelance.authmanager.dto.ProjectRequest;
import com.freelance.authmanager.dto.ProjectResponse;
import com.freelance.authmanager.model.AppUser;
import com.freelance.authmanager.model.Project;
import com.freelance.authmanager.repository.ProjectRepository;
import com.freelance.authmanager.repository.TaskRepository;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Service
public class ProjectService {

    private final ProjectRepository projectRepository;
    private final TaskRepository taskRepository;
    private final UserService userService;
    private final UserMapper userMapper;

    public ProjectService(ProjectRepository projectRepository,
                          TaskRepository taskRepository,
                          UserService userService,
                          UserMapper userMapper) {
        this.projectRepository = projectRepository;
        this.taskRepository = taskRepository;
        this.userService = userService;
        this.userMapper = userMapper;
    }

    public List<ProjectResponse> getProjects(Authentication authentication) {
        List<Project> projects;
        if (userService.isAdmin(authentication)) {
            projects = projectRepository.findAll();
        } else {
            projects = projectRepository.findByOwnerId(userService.findByEmail(authentication.getName()).getId());
        }
        List<ProjectResponse> responses = new ArrayList<ProjectResponse>();
        projects.forEach(project -> responses.add(toResponse(project)));
        return responses;
    }

    public ProjectResponse createProject(ProjectRequest request, Authentication authentication) {
        AppUser owner = userService.findByEmail(authentication.getName());

        Project project = new Project();
        project.setName(request.getName());
        project.setDescription(request.getDescription());
        project.setStatus(request.getStatus());
        project.setOwner(owner);

        return toResponse(projectRepository.save(project));
    }

    public ProjectResponse updateProject(Long id, ProjectRequest request, Authentication authentication) {
        Project project = getAuthorizedProject(id, authentication);
        project.setName(request.getName());
        project.setDescription(request.getDescription());
        project.setStatus(request.getStatus());
        return toResponse(projectRepository.save(project));
    }

    @Transactional
    public void deleteProject(Long id, Authentication authentication) {
        Project project = getAuthorizedProject(id, authentication);
        taskRepository.deleteByProjectId(project.getId());
        projectRepository.delete(project);
    }

    public Project getAuthorizedProject(Long id, Authentication authentication) {
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Project not found"));
        if (!userService.isAdmin(authentication)
                && !project.getOwner().getEmail().equals(authentication.getName())) {
            throw new IllegalArgumentException("You do not have access to this project");
        }
        return project;
    }

    private ProjectResponse toResponse(Project project) {
        ProjectResponse response = new ProjectResponse();
        response.setId(project.getId());
        response.setName(project.getName());
        response.setDescription(project.getDescription());
        response.setStatus(project.getStatus());
        response.setOwner(userMapper.toResponse(project.getOwner()));
        return response;
    }
}
