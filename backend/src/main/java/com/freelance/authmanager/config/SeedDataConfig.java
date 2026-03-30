package com.freelance.authmanager.config;

import com.freelance.authmanager.model.AppUser;
import com.freelance.authmanager.model.Project;
import com.freelance.authmanager.model.ProjectStatus;
import com.freelance.authmanager.model.Role;
import com.freelance.authmanager.model.TaskItem;
import com.freelance.authmanager.model.TaskStatus;
import com.freelance.authmanager.repository.ProjectRepository;
import com.freelance.authmanager.repository.TaskRepository;
import com.freelance.authmanager.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.LocalDate;
import java.util.Collections;

@Configuration
public class SeedDataConfig {

    @Bean
    CommandLineRunner seedData(UserRepository userRepository,
                               ProjectRepository projectRepository,
                               TaskRepository taskRepository,
                               PasswordEncoder passwordEncoder) {
        return args -> {
            if (userRepository.count() > 0) {
                return;
            }

            AppUser admin = new AppUser();
            admin.setFullName("Admin User");
            admin.setEmail("admin@demo.com");
            admin.setPassword(passwordEncoder.encode("password"));
            admin.setRoles(Collections.singleton(Role.ROLE_ADMIN));
            admin = userRepository.save(admin);

            AppUser user = new AppUser();
            user.setFullName("Sarah Analyst");
            user.setEmail("user@demo.com");
            user.setPassword(passwordEncoder.encode("password"));
            user.setRoles(Collections.singleton(Role.ROLE_USER));
            user = userRepository.save(user);

            Project project = new Project();
            project.setName("Secure Client Portal");
            project.setDescription("Role-based portal for clients and internal teams.");
            project.setStatus(ProjectStatus.ACTIVE);
            project.setOwner(user);
            project = projectRepository.save(project);

            TaskItem task = new TaskItem();
            task.setTitle("Implement JWT flow");
            task.setDescription("Protect APIs and wire login state in the frontend.");
            task.setPriority("HIGH");
            task.setStatus(TaskStatus.IN_PROGRESS);
            task.setDueDate(LocalDate.now().plusDays(4));
            task.setProject(project);
            task.setAssignee(user);
            taskRepository.save(task);
        };
    }
}
