package com.scrylk.desafio_projedata.service;

import com.scrylk.desafio_projedata.dto.ProductionSuggestionDTO;
import com.scrylk.desafio_projedata.entity.Product;
import com.scrylk.desafio_projedata.entity.ProductComposition;
import com.scrylk.desafio_projedata.entity.RawMaterial;
import com.scrylk.desafio_projedata.exception.BusinessException;
import com.scrylk.desafio_projedata.repository.ProductRepository;
import com.scrylk.desafio_projedata.repository.RawMaterialRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.math.BigDecimal;
import java.util.Collections;
import java.util.List;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.when;

class ProductionServiceTest {

    private ProductionService productionService;

    @Mock
    private ProductRepository productRepository;

    @Mock
    private RawMaterialRepository rawMaterialRepository;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        productionService = new ProductionService(productRepository, rawMaterialRepository);
    }

    @Test
    @DisplayName("Should prioritize higher price products to maximize profit")
    void shouldMaximizeProfit() {
        RawMaterial material = new RawMaterial();
        material.setId(UUID.randomUUID());
        material.setName("Component X");
        material.setStockQuantity(10.0);

        Product cheapProduct = new Product();
        cheapProduct.setName("Cheap Item");
        cheapProduct.setPrice(new BigDecimal("10.00"));

        ProductComposition comp1 = new ProductComposition();
        comp1.setRawMaterial(material);
        comp1.setQuantityRequired(2.0);
        cheapProduct.setCompositions(List.of(comp1));

        Product expensiveProduct = new Product();
        expensiveProduct.setName("Expensive Item");
        expensiveProduct.setPrice(new BigDecimal("100.00"));

        ProductComposition comp2 = new ProductComposition();
        comp2.setRawMaterial(material);
        comp2.setQuantityRequired(8.0);
        expensiveProduct.setCompositions(List.of(comp2));

        when(rawMaterialRepository.findAll()).thenReturn(List.of(material));
        when(productRepository.findAll()).thenReturn(List.of(cheapProduct, expensiveProduct));

        List<ProductionSuggestionDTO> result = productionService.suggestMaximizedProduction();

        assertFalse(result.isEmpty());
        assertEquals("Expensive Item", result.get(0).getProductName());
        assertEquals(1, result.get(0).getQuantityToBuild());

        assertEquals("Cheap Item", result.get(1).getProductName());
        assertEquals(1, result.get(1).getQuantityToBuild());
    }

    @Test
    @DisplayName("Should throw BusinessException when no products are registered")
    void shouldThrowExceptionWhenNoProducts() {
        when(productRepository.findAll()).thenReturn(Collections.emptyList());

        assertThrows(BusinessException.class, () -> {
            productionService.suggestMaximizedProduction();
        });
    }
}