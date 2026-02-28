package com.scrylk.desafio_projedata.repository;

import com.scrylk.desafio_projedata.entity.ProductComposition;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface ProductComposionRepository extends JpaRepository<ProductComposition, UUID> {
}
