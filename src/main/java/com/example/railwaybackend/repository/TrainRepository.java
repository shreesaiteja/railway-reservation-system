package com.example.railwaybackend.repository;

import com.example.railwaybackend.model.Train;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TrainRepository extends JpaRepository<Train, String> {

    List<Train> findByFromStationIgnoreCaseAndToStationIgnoreCase(
            String fromStation,
            String toStation
    );
}
