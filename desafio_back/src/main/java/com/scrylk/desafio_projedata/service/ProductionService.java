package com.scrylk.desafio_projedata.service;

import com.scrylk.desafio_projedata.dto.ProductionSuggestionDTO;
import com.scrylk.desafio_projedata.entity.Product;
import com.scrylk.desafio_projedata.entity.ProductComposition;
import com.scrylk.desafio_projedata.entity.RawMaterial;
import com.scrylk.desafio_projedata.exception.BusinessException;
import com.scrylk.desafio_projedata.repository.ProductRepository;
import com.scrylk.desafio_projedata.repository.RawMaterialRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class ProductionService {

    private final ProductRepository productRepository;
    private final RawMaterialRepository rawMaterialRepository;

    public ProductionService(ProductRepository productRepository, RawMaterialRepository rawMaterialRepository) {
        this.productRepository = productRepository;
        this.rawMaterialRepository = rawMaterialRepository;
    }

    public List<ProductionSuggestionDTO> suggestMaximizedProduction() {
        List<Product> products = productRepository.findAll();

        if (products.isEmpty()) {
            return Collections.emptyList();
        }

        List<Product> sortedProducts = products.stream()
                .sorted(Comparator.comparing(Product::getPrice).reversed())
                .collect(Collectors.toList());

        Map<UUID, Double> virtualStock = rawMaterialRepository.findAll().stream()
                .collect(Collectors.toMap(RawMaterial::getId, RawMaterial::getStockQuantity));

        List<ProductionSuggestionDTO> suggestions = new ArrayList<>();

        for (Product product : sortedProducts) {
            int quantityToBuild = 0;

            while (canManufacture(product, virtualStock)) {
                deductIngredients(product, virtualStock);
                quantityToBuild++;
            }

            if (quantityToBuild > 0) {
                BigDecimal totalValue = product.getPrice().multiply(BigDecimal.valueOf(quantityToBuild));
                suggestions.add(new ProductionSuggestionDTO(
                        product.getName(),
                        product.getPrice(),
                        quantityToBuild,
                        totalValue
                ));
            }
        }

        return suggestions;
    }

    private boolean canManufacture(Product product, Map<UUID, Double> stock) {
        if (product.getCompositions() == null || product.getCompositions().isEmpty()) {
            return false;
        }

        for (ProductComposition comp : product.getCompositions()) {
            Double available = stock.getOrDefault(comp.getRawMaterial().getId(), 0.0);
            if (available < comp.getQuantityRequired()) {
                return false;
            }
        }
        return true;
    }

    private void deductIngredients(Product product, Map<UUID, Double> stock) {
        for (ProductComposition comp : product.getCompositions()) {
            UUID materialId = comp.getRawMaterial().getId();
            Double currentQty = stock.get(materialId);
            stock.put(materialId, currentQty - comp.getQuantityRequired());
        }
    }
}