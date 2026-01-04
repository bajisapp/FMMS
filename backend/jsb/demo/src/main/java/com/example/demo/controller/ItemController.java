package com.example.demo.controller;

import com.example.demo.entity.Item;
import com.example.demo.service.ItemService;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.http.MediaType;
import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/items")
@CrossOrigin(origins = "http://localhost:5173")
public class ItemController {

    private final ItemService itemService;

    public ItemController(ItemService itemService) {
        this.itemService = itemService;
    }

    /* ================= GET ================= */

    @GetMapping
    public List<Item> getAllItems() {
        return itemService.getAllItems();
    }

    /* ================= CREATE ================= */

@PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
public Item addItem(
        @RequestParam String itemName,
        @RequestParam BigDecimal price,
        @RequestParam Long categoryId,
        @RequestParam(required = false) MultipartFile image
) {
    return itemService.addItem(itemName, price, categoryId, image);
}

    /* ================= UPDATE ================= */

    @PutMapping("/{id}")
    public Item updateItem(
            @PathVariable Long id,
            @RequestParam String itemName,
            @RequestParam BigDecimal price,
            @RequestParam Long categoryId,
            @RequestParam(required = false) MultipartFile image
    ) {
        return itemService.updateItem(id, itemName, price, categoryId, image);
    }

    /* ================= DELETE ================= */

    @DeleteMapping("/{id}")
    public void deleteItem(@PathVariable Long id) {
        itemService.deleteItem(id);
    }
}
