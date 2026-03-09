package com.billing.controller;

import com.billing.entity.Invoice;
import com.billing.entity.Product;
import com.billing.service.BillingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class BillingController {
    @Autowired
    private BillingService billingService;

    @GetMapping("/products")
    public List<Product> getProducts() {
        return billingService.getAllProducts();
    }

    @PostMapping("/products")
    public Product addProduct(@RequestBody Product product) {
        return billingService.saveProduct(product);
    }

    @GetMapping("/invoices")
    public List<Invoice> getInvoices() {
        return billingService.getAllInvoices();
    }

    @PostMapping("/invoices")
    public Invoice createInvoice(@RequestBody Invoice invoice) {
        return billingService.createInvoice(invoice);
    }
}
