package com.scrylk.desafio_projedata.service;

import com.scrylk.desafio_projedata.entity.RawMaterial;
import com.scrylk.desafio_projedata.exception.ResourceNotFoundException;
import com.scrylk.desafio_projedata.repository.RawMaterialRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

class RawMaterialServiceTest {

    @Mock
    private RawMaterialRepository repository;

    @InjectMocks
    private RawMaterialService service;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    @DisplayName("Should save a raw material successfully")
    void shouldSaveRawMaterial() {
        RawMaterial material = new RawMaterial();
        material.setName("Steel");
        material.setStockQuantity(100.0);

        when(repository.save(any(RawMaterial.class))).thenReturn(material);

        RawMaterial savedMaterial = service.save(material);

        assertNotNull(savedMaterial);
        assertEquals("Steel", savedMaterial.getName());
        verify(repository, times(1)).save(material);
    }

    @Test
    @DisplayName("Should find a raw material by ID")
    void shouldFindById() {
        UUID id = UUID.randomUUID();
        RawMaterial material = new RawMaterial();
        material.setId(id);
        material.setName("Aluminum");

        when(repository.findById(id)).thenReturn(Optional.of(material));

        RawMaterial foundMaterial = service.findById(id);

        assertNotNull(foundMaterial);
        assertEquals(id, foundMaterial.getId());
        assertEquals("Aluminum", foundMaterial.getName());
    }

    @Test
    @DisplayName("Should throw ResourceNotFoundException when ID does not exist")
    void shouldThrowExceptionWhenNotFound() {
        UUID id = UUID.randomUUID();
        when(repository.findById(id)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> {
            service.findById(id);
        });
    }
}