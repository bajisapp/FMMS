package com.example.demo.service;

import com.example.demo.entity.Category;
import com.example.demo.repository.CategoryRepository;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class CategoryService {

    private final CategoryRepository categoryRepository;

    public CategoryService(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    /* ================= ADD CATEGORY ================= */
    public Category addCategory(Category category) {

        if (category.getStatus() == null || category.getStatus().isEmpty()) {
            category.setStatus("ACTIVE");
        }

        Authentication auth = SecurityContextHolder
                .getContext()
                .getAuthentication();

        if (auth != null && auth.isAuthenticated()
                && !"anonymousUser".equals(auth.getName())) {
            category.setCreatedBy(auth.getName()); // ✅ logged-in user email
        } else {
            category.setCreatedBy("SYSTEM");       // ✅ fallback
        }

        category.setCreatedDate(LocalDateTime.now());

        return categoryRepository.save(category);
    }

    /* ================= GET ALL ================= */
    public List<Category> getAllCategories() {
        return categoryRepository.findAll();
    }

    /* ================= GET BY ID ================= */
    public Category getById(Long id) {
        return categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Category not found"));
    }

    /* ================= DELETE ================= */
    public void deleteCategory(Long id) {

        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Category not found"));

        if (category.getImage() != null) {
            Path path = Paths.get(category.getImage().replace("/uploads/", "uploads/"));
            try {
                Files.deleteIfExists(path);
            } catch (IOException e) {
                e.printStackTrace();
            }
        }

        categoryRepository.deleteById(id);
    }

    /* ================= UPDATE WITHOUT IMAGE ================= */
    public Category updateCategory(Long id, Category category) {

        Category existing = categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Category not found"));

        existing.setName(category.getName());
        existing.setDescription(category.getDescription());
        existing.setStatus(category.getStatus());

        // ❌ DO NOT CHANGE createdBy / createdDate

        return categoryRepository.save(existing);
    }

    /* ================= UPDATE WITH IMAGE ================= */
    public Category updateCategoryWithImage(
            Long id,
            String name,
            String description,
            String status,
            MultipartFile image
    ) throws IOException {

        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Category not found"));

        category.setName(name);
        category.setDescription(description);
        category.setStatus(status);

        if (image != null && !image.isEmpty()) {
            Files.createDirectories(Paths.get("uploads"));
            String fileName = System.currentTimeMillis() + "_" + image.getOriginalFilename();
            Path path = Paths.get("uploads", fileName);
            Files.write(path, image.getBytes());
            category.setImage("/uploads/" + fileName);
        }

        // ❌ DO NOT SET createdBy / createdDate here

        return categoryRepository.save(category);
    }

    /* ================= ADD WITH IMAGE ================= */
    public Category addCategoryWithImage(
            String name,
            String description,
            String status,
            MultipartFile image
    ) throws IOException {

        Category category = new Category();
        category.setName(name);
        category.setDescription(description);
        category.setStatus(status);

        Authentication auth = SecurityContextHolder
                .getContext()
                .getAuthentication();

        if (auth != null && auth.isAuthenticated()
                && !"anonymousUser".equals(auth.getName())) {
            category.setCreatedBy(auth.getName());
        } else {
            category.setCreatedBy("SYSTEM");
        }

        category.setCreatedDate(LocalDateTime.now());

        if (image != null && !image.isEmpty()) {
            Files.createDirectories(Paths.get("uploads"));
            String fileName = System.currentTimeMillis() + "_" + image.getOriginalFilename();
            Path path = Paths.get("uploads", fileName);
            Files.write(path, image.getBytes());
            category.setImage("/uploads/" + fileName);
        }

        return categoryRepository.save(category);
    }
}
