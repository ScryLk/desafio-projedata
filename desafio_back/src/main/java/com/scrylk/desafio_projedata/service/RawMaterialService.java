package com.scrylk.desafio_projedata.service;

import com.scrylk.desafio_projedata.entity.RawMaterial;
import com.scrylk.desafio_projedata.exception.ResourceNotFoundException;
import com.scrylk.desafio_projedata.repository.RawMaterialRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class RawMaterialService {

    private final RawMaterialRepository repository;

    public RawMaterialService(RawMaterialRepository repository) {
        this.repository = repository;
    }

    public List<RawMaterial> findAll() {
        return repository.findAll();
    }

    @Transactional
    public RawMaterial save(RawMaterial material) {
        return repository.save(material);
    }

    public RawMaterial findById(UUID id) {
        return repository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Raw Material not found with id: " + id));
    }
}