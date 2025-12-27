#!/bin/bash

echo "Stopping all LuxeMarket Microservices..."
pkill -f "spring-boot:run"
pkill -f "discovery-server"
pkill -f "api-gateway"
pkill -f "product-service"
pkill -f "order-service"
pkill -f "inventory-service"

echo "✅ All services stopped."
