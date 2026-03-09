package com.billing.service;

import com.billing.entity.Invoice;
import com.billing.entity.InvoiceItem;
import com.billing.entity.Product;
import com.billing.repository.InvoiceRepository;
import com.billing.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class BillingService {
    @Autowired
    private ProductRepository productRepository;
    @Autowired
    private InvoiceRepository invoiceRepository;

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    public Product saveProduct(Product product) {
        return productRepository.save(product);
    }

    public List<Invoice> getAllInvoices() {
        return invoiceRepository.findAll();
    }

    public Invoice createInvoice(Invoice invoice) {
        invoice.setDate(LocalDateTime.now());
        double total = 0;
        for (InvoiceItem item : invoice.getItems()) {
            Product product = productRepository.findById(item.getProduct().getId()).orElseThrow();
            item.setProduct(product);
            item.setSubtotal(product.getPrice() * item.getQuantity());
            item.setInvoice(invoice);
            total += item.getSubtotal();
        }
        invoice.setTotalAmount(total);
        return invoiceRepository.save(invoice);
    }
}
