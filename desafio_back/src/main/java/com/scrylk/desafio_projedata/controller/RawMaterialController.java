package com.scrylk.desafio_projedata.controller;

import com.scrylk.desafio_projedata.entity.RawMaterial;
import com.scrylk.desafio_projedata.service.RawMaterialService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/raw-materials")
@CrossOrigin(origins = "*")
public class RawMaterialController {

    private final RawMaterialService service;

    public RawMaterialController(RawMaterialService service) {
        this.service = service;
    }

    @GetMapping
    public List<RawMaterial> getAll() {
        return service.findAll();
    }

    @PostMapping
    public ResponseEntity<RawMaterial> create(@RequestBody RawMaterial material) {
        return new ResponseEntity<>(service.save(material), HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    public ResponseEntity<RawMaterial> getById(@PathVariable UUID id) {
        return ResponseEntity.ok(service.findById(id));
    }
}