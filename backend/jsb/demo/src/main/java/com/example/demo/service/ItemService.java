package com.example.demo.service;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import com.example.demo.entity.Item;
import com.example.demo.repository.ItemRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.math.BigDecimal;
import java.util.List;

@Service
public class ItemService {

    private final ItemRepository itemRepository;

    public ItemService(ItemRepository itemRepository) {
        this.itemRepository = itemRepository;
    }

    

    /* ================= GET ALL ================= */

    public List<Item> getAllItems() {
        return itemRepository.findAll();
    }

    /* ================= CREATE ================= */

public Item addItem(
        String itemName,
        BigDecimal price,
        Long categoryId,
        MultipartFile image
) {
    Item item = new Item();
    item.setItemName(itemName);
    item.setPrice(price);
    item.setCategoryId(categoryId); // ✅ IMPORTANT

    if (image != null && !image.isEmpty()) {
        item.setImage(saveImage(image));
    }

    return itemRepository.save(item);
}


    /* ================= UPDATE ================= */

    public Item updateItem(Long id,
                           String itemName,
                           BigDecimal price,
                           Long categoryId,
                           MultipartFile image) {

        Item item = itemRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Item not found"));

        item.setItemName(itemName);
        item.setPrice(price);
        item.setCategoryId(categoryId);

        if (image != null && !image.isEmpty()) {
            item.setImage(saveImage(image));
        }

        return itemRepository.save(item);
    }

    /* ================= DELETE ================= */

    public void deleteItem(Long id) {
        itemRepository.deleteById(id);
    }

    /* ================= IMAGE SAVE ================= */

    // ✅ saveImage should be HERE
    private String saveImage(MultipartFile file) {
        try {
            String uploadDir = "uploads/";
            File dir = new File(uploadDir);

            if (!dir.exists()) {
                dir.mkdirs();
            }

            String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
            Path filePath = Paths.get(uploadDir + fileName);

            Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

            return "/" + uploadDir + fileName;

        } catch (IOException e) {
            throw new RuntimeException("Image upload failed", e);
        }
    }
}
