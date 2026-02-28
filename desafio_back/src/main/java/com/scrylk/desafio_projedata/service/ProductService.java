package com.scrylk.desafio_projedata.service;

import com.scrylk.desafio_projedata.dto.ProductCompositionDTO;
import com.scrylk.desafio_projedata.dto.ProductDTO;
import com.scrylk.desafio_projedata.entity.Product;
import com.scrylk.desafio_projedata.entity.ProductComposition;
import com.scrylk.desafio_projedata.entity.RawMaterial;
import com.scrylk.desafio_projedata.exception.BusinessException;
import com.scrylk.desafio_projedata.exception.ResourceNotFoundException;
import com.scrylk.desafio_projedata.repository.ProductRepository;
import com.scrylk.desafio_projedata.repository.RawMaterialRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class ProductService {

    private final ProductRepository productRepository;
    private final RawMaterialRepository rawMaterialRepository;

    public ProductService(ProductRepository productRepository, RawMaterialRepository rawMaterialRepository) {
        this.productRepository = productRepository;
        this.rawMaterialRepository = rawMaterialRepository;
    }

    @Transactional
    public Product save(ProductDTO dto) {
        if (dto.getCompositions() == null || dto.getCompositions().isEmpty()) {
            throw new BusinessException("A product must have at least one composition item");
        }

        Product product = new Product();
        product.setCode(dto.getCode());
        product.setName(dto.getName());
        product.setPrice(dto.getPrice());

        List<ProductComposition> compositions = new ArrayList<>();

        for (var compDto : dto.getCompositions()) {
            RawMaterial material = rawMaterialRepository.findById(compDto.getRawMaterialId())
                    .orElseThrow(() -> new ResourceNotFoundException("Raw material not found with ID: " + compDto.getRawMaterialId()));

            ProductComposition composition = new ProductComposition();
            composition.setProduct(product);
            composition.setRawMaterial(material);
            composition.setQuantityRequired(compDto.getQuantityRequired());

            compositions.add(composition);
        }

        product.setCompositions(compositions);
        return productRepository.save(product);
    }

    @Transactional
    public ProductDTO saveAndReturnDTO(ProductDTO dto) {
        return toDTO(save(dto));
    }

    @Transactional(readOnly = true)
    public List<ProductDTO> findAllAsDTO() {
        return productRepository.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public ProductDTO findByIdAsDTO(UUID id) {
        return toDTO(findById(id));
    }

    public List<Product> findAll() {
        return productRepository.findAll();
    }

    public Product findById(UUID id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with ID: " + id));
    }

    @Transactional
    public void delete(UUID id) {
        if (!productRepository.existsById(id)) {
            throw new ResourceNotFoundException("Cannot delete. Product not found with ID: " + id);
        }
        productRepository.deleteById(id);
    }

    private ProductDTO toDTO(Product product) {
        ProductDTO dto = new ProductDTO();
        dto.setId(product.getId());
        dto.setCode(product.getCode());
        dto.setName(product.getName());
        dto.setPrice(product.getPrice());

        if (product.getCompositions() != null) {
            List<ProductCompositionDTO> compDTOs = product.getCompositions().stream()
                    .map(comp -> {
                        ProductCompositionDTO compDTO = new ProductCompositionDTO();
                        compDTO.setRawMaterialId(comp.getRawMaterial().getId());
                        compDTO.setRawMaterialName(comp.getRawMaterial().getName());
                        compDTO.setQuantityRequired(comp.getQuantityRequired());
                        return compDTO;
                    })
                    .collect(Collectors.toList());
            dto.setCompositions(compDTOs);
        }

        return dto;
    }
}
