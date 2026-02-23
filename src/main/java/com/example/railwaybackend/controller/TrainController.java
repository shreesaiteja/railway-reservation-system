package com.example.railwaybackend.controller;

import com.example.railwaybackend.model.Train;
import com.example.railwaybackend.repository.TrainRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/trains")
@CrossOrigin(origins = "http://localhost:5173") // allow React frontend
public class TrainController {

    private final TrainRepository trainRepository;

    public TrainController(TrainRepository trainRepository) {
        this.trainRepository = trainRepository;
    }

    // 🔎 Search trains by from & to
    @GetMapping("/search")
    public List<Train> search(
            @RequestParam("from") String from,
            @RequestParam("to") String to
    ) {
        return trainRepository
                .findByFromStationIgnoreCaseAndToStationIgnoreCase(from, to);
    }

    // 📋 Get all trains
    @GetMapping
    public List<Train> all() {
        return trainRepository.findAll();
    }
}
