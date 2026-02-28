package com.scrylk.desafio_projedata.controller;

import com.scrylk.desafio_projedata.dto.ProductionSuggestionDTO;
import com.scrylk.desafio_projedata.service.ProductionService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/production")
@CrossOrigin(origins = "*")
public class ProductionController {

    private final ProductionService service;

    public ProductionController(ProductionService service) {
        this.service = service;
    }

    @GetMapping("/suggestion")
    public List<ProductionSuggestionDTO> getProductionSuggestion() {
        return service.suggestMaximizedProduction();
    }
}