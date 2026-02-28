package com.scrylk.desafio_projedata.dto;

import java.math.BigDecimal;


public class ProductionSuggestionDTO {
    private String productName;
    private Integer quantityToBuild;
    private BigDecimal unitPrice;
    private BigDecimal totalValue;

    public ProductionSuggestionDTO(String productName, BigDecimal unitPrice, Integer quantityToBuild, BigDecimal totalValue) {
        this.productName = productName;
        this.unitPrice = unitPrice;
        this.quantityToBuild = quantityToBuild;
        this.totalValue = totalValue;
    }

    public String getProductName() {
        return productName;
    }

    public void setProductName(String productName) {
        this.productName = productName;
    }

    public Integer getQuantityToBuild() {
        return quantityToBuild;
    }

    public void setQuantityToBuild(Integer quantityToBuild) {
        this.quantityToBuild = quantityToBuild;
    }

    public BigDecimal getUnitPrice() {
        return unitPrice;
    }

    public void setUnitPrice(BigDecimal unitPrice) {
        this.unitPrice = unitPrice;
    }

    public BigDecimal getTotalValue() {
        return totalValue;
    }

    public void setTotalValue(BigDecimal totalValue) {
        this.totalValue = totalValue;
    }
}