package com.example.railwaybackend.model;

import jakarta.persistence.*;

@Entity
public class Train {
    @Id
    private String id; // e.g. T100

    private String name;
    private String fromStation;
    private String toStation;
    private int availableSeats;
    private double fare;

    public Train() {}

    public Train(String id, String name, String fromStation, String toStation, int availableSeats, double fare) {
        this.id = id;
        this.name = name;
        this.fromStation = fromStation;
        this.toStation = toStation;
        this.availableSeats = availableSeats;
        this.fare = fare;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getFromStation() { return fromStation; }
    public void setFromStation(String fromStation) { this.fromStation = fromStation; }
    public String getToStation() { return toStation; }
    public void setToStation(String toStation) { this.toStation = toStation; }
    public int getAvailableSeats() { return availableSeats; }
    public void setAvailableSeats(int availableSeats) { this.availableSeats = availableSeats; }
    public double getFare() { return fare; }
    public void setFare(double fare) { this.fare = fare; }
}