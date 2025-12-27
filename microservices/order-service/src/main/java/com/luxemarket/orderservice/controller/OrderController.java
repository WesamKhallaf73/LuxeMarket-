package com.luxemarket.orderservice.controller;

import com.luxemarket.orderservice.client.InventoryClient;
import com.luxemarket.orderservice.dto.InventoryResponse;
import com.luxemarket.orderservice.dto.OrderRequest;
import com.luxemarket.orderservice.model.Order;
import com.luxemarket.orderservice.model.OrderLineItems;
import com.luxemarket.orderservice.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.UUID;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private InventoryClient inventoryClient;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public String placeOrder(@RequestBody OrderRequest orderRequest) {
        Order order = new Order();
        order.setOrderNumber(UUID.randomUUID().toString());

        List<OrderLineItems> orderLineItems = orderRequest.getOrderLineItemsDtoList()
                .stream()
                .map(dto -> {
                    OrderLineItems item = new OrderLineItems();
                    item.setPrice(dto.getPrice());
                    item.setQuantity(dto.getQuantity());
                    item.setSkuCode(dto.getSkuCode());
                    return item;
                })
                .collect(Collectors.toList());

        order.setOrderLineItemsList(orderLineItems);

        // Call Inventory Service, and place order if product is in stock
        List<String> skuCodes = order.getOrderLineItemsList().stream()
                .map(OrderLineItems::getSkuCode)
                .collect(Collectors.toList());

        List<InventoryResponse> inventoryResponses = inventoryClient.isInStock(skuCodes);

        boolean allProductsInStock = inventoryResponses.stream()
                .allMatch(InventoryResponse::isInStock);

        if (allProductsInStock) {
            orderRepository.save(order);
            return "Order Placed Successfully";
        } else {
            throw new IllegalArgumentException("Product is not in stock, please try again later");
        }
    }
}
