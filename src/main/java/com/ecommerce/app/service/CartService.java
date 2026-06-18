package com.ecommerce.app.service;

import com.ecommerce.app.model.CartItem;
import com.ecommerce.app.model.Product;
import com.ecommerce.app.repository.CartRepository;
import com.ecommerce.app.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CartService {

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private ProductRepository productRepository;

    public CartItem addToCart(CartItem item) {

        if (item.getProductId() == null) {
            throw new RuntimeException("Product ID is null");
        }

        Product product = productRepository.findById(item.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + item.getProductId()));

        item.setProductName(product.getName());
        item.setPrice(product.getPrice());

        if (item.getQuantity() == 0) {
            item.setQuantity(1);
        }

        return cartRepository.save(item);
    }

    public List<CartItem> getCartByUsername(String username) {
        return cartRepository.findByUsername(username);
    }

    public void removeItem(Long id) {
        cartRepository.deleteById(id);
    }

    public void clearCart(String username) {
        List<CartItem> items = cartRepository.findByUsername(username);
        cartRepository.deleteAll(items);
    }
}