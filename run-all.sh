#!/bin/bash

# Create logs directory
mkdir -p logs

echo "Starting LuxeMarket Microservices..."

# Function to start a service
start_service() {
    service_name=$1
    echo "Starting $service_name..."
    cd microservices/$service_name
    mvn clean spring-boot:run -Dspring-boot.run.jvmArguments="-Dserver.port=$2" > ../../logs/$service_name.log 2>&1 &
    cd ../..
}

# 1. Start Discovery Server first
start_service "discovery-server" 8761
echo "Waiting 15s for Discovery Server to initialize..."
sleep 15

# 2. Start Services
start_service "inventory-service" 8083
start_service "product-service" 8081
start_service "order-service" 8082

echo "Waiting 10s for services to register..."
sleep 10

# 3. Start Gateway last
start_service "api-gateway" 8080

echo "------------------------------------------------"
echo "✅ All services started in background!"
echo "------------------------------------------------"
echo "Discovery Server : http://localhost:8761"
echo "API Gateway      : http://localhost:8080"
echo "Product Service  : http://localhost:8081"
echo "Order Service    : http://localhost:8082"
echo "Inventory Service: http://localhost:8083"
echo "------------------------------------------------"
echo "Logs are being written to ./logs/"
echo "Run './stop-all.sh' to stop everything."
