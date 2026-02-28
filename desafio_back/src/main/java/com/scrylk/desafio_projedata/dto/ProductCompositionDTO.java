package com.scrylk.desafio_projedata.dto;


import java.util.UUID;

public class ProductCompositionDTO {
    private UUID rawMaterialId;
    private String rawMaterialName;
    private Double quantityRequired;

    public UUID getRawMaterialId() {
        return rawMaterialId;
    }

    public void setRawMaterialId(UUID rawMaterialId) {
        this.rawMaterialId = rawMaterialId;
    }

    public String getRawMaterialName() {
        return rawMaterialName;
    }

    public void setRawMaterialName(String rawMaterialName) {
        this.rawMaterialName = rawMaterialName;
    }

    public Double getQuantityRequired() {
        return quantityRequired;
    }

    public void setQuantityRequired(Double quantityRequired) {
        this.quantityRequired = quantityRequired;
    }
}