package com.luxemarket.inventoryservice.dto;

public class InventoryResponse {
    private String skuCode;
    private boolean isInStock;

    public InventoryResponse() {
    }

    public InventoryResponse(String skuCode, boolean isInStock) {
        this.skuCode = skuCode;
        this.isInStock = isInStock;
    }

    public static Helper builder() {
        return new Helper();
    }

    public static class Helper {
        private String skuCode;
        private boolean isInStock;

        public Helper skuCode(String skuCode) {
            this.skuCode = skuCode;
            return this;
        }

        public Helper isInStock(boolean isInStock) {
            this.isInStock = isInStock;
            return this;
        }

        public InventoryResponse build() {
            return new InventoryResponse(skuCode, isInStock);
        }
    }

    public String getSkuCode() {
        return skuCode;
    }

    public void setSkuCode(String skuCode) {
        this.skuCode = skuCode;
    }

    public boolean isInStock() {
        return isInStock;
    }

    public void setInStock(boolean isInStock) {
        this.isInStock = isInStock;
    }
}
