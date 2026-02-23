package com.example.railwaybackend.model;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
public class Booking {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String trainId;
    private String passengerName;
    private int seats;
    private double fare;
    private String status; // CONFIRMED / CANCELLED
    private Long userId;
    private String paymentMethod;    // e.g. stripe, paypal, razorpay, cash
    private String paymentStatus;    // PENDING / PAID / FAILED
    private String transactionId;
    private Instant createdAt = Instant.now();

    public Booking() {}

    public Booking(String trainId, String passengerName, int seats, double fare, String status, Long userId, String paymentMethod, String paymentStatus, String transactionId) {
        this.trainId = trainId;
        this.passengerName = passengerName;
        this.seats = seats;
        this.fare = fare;
        this.status = status;
        this.userId = userId;
        this.paymentMethod = paymentMethod;
        this.paymentStatus = paymentStatus;
        this.transactionId = transactionId;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTrainId() { return trainId; }
    public void setTrainId(String trainId) { this.trainId = trainId; }
    public String getPassengerName() { return passengerName; }
    public void setPassengerName(String passengerName) { this.passengerName = passengerName; }
    public int getSeats() { return seats; }
    public void setSeats(int seats) { this.seats = seats; }
    public double getFare() { return fare; }
    public void setFare(double fare) { this.fare = fare; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public String getPaymentMethod() { return paymentMethod; }
    public void setPaymentMethod(String paymentMethod) { this.paymentMethod = paymentMethod; }
    public String getPaymentStatus() { return paymentStatus; }
    public void setPaymentStatus(String paymentStatus) { this.paymentStatus = paymentStatus; }
    public String getTransactionId() { return transactionId; }
    public void setTransactionId(String transactionId) { this.transactionId = transactionId; }

    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
}