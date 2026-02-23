package com.example.railwaybackend.service;

import com.example.railwaybackend.model.Train;
import com.example.railwaybackend.model.User;
import com.example.railwaybackend.repository.TrainRepository;
import com.example.railwaybackend.repository.UserRepository;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataLoader implements ApplicationRunner {

    private final TrainRepository trainRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DataLoader(TrainRepository trainRepository, UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.trainRepository = trainRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(ApplicationArguments args) {
        if (trainRepository.count() == 0) {
            trainRepository.save(new Train("T001","Morning Express","City A","City B",200,199.00));
            trainRepository.save(new Train("T002","Coastal Express","City C","City D",150,299.00));
            trainRepository.save(new Train("T003","Intercity Fast","City A","City D",180,349.00));
            trainRepository.save(new Train("T004","Night Mail","City E","City F",120,149.00));
            trainRepository.save(new Train("T005","Regional Rapid","City G","City H",220,129.00));
            trainRepository.save(new Train("T006","Capital Link","City I","City J",200,399.00));
            trainRepository.save(new Train("T007","Lakeshore","City K","City L",160,219.00));
            trainRepository.save(new Train("T008","Hill Rider","City M","City N",140,259.00));
            trainRepository.save(new Train("T009","Metro Connector","City O","City P",300,99.00));
            trainRepository.save(new Train("T010","Sunrise Special","City Q","City R",180,179.00));
            trainRepository.save(new Train("T011","Cityliner","City S","City T",200,139.00));
            trainRepository.save(new Train("T012","Dakshin Mail","City U","City V",100,499.00));
            trainRepository.save(new Train("T013","Uttar Express","City W","City X",130,449.00));
            trainRepository.save(new Train("T014","Peninsula Express","City Y","City Z",160,379.00));
            trainRepository.save(new Train("T015","Riverfront","City A","City C",170,159.00));
            trainRepository.save(new Train("T016","Desert Flyer","City D","City E",90,299.00));
            trainRepository.save(new Train("T017","Valley Local","City F","City G",210,119.00));
            trainRepository.save(new Train("T018","Express Coastal","City H","City I",150,229.00));
            trainRepository.save(new Train("T019","Western Star","City J","City K",140,269.00));
            trainRepository.save(new Train("T020","Eastern Arrow","City L","City M",130,239.00));
            trainRepository.save(new Train("T021","Capital Local","City N","City O",180,129.00));
            trainRepository.save(new Train("T022","Harbor Link","City P","City Q",160,189.00));
            trainRepository.save(new Train("T023","Forest Express","City R","City S",120,279.00));
            trainRepository.save(new Train("T024","Sunset Limited","City T","City U",110,359.00));
            trainRepository.save(new Train("T025","Night Rider","City V","City W",95,199.00));
        }

        if (userRepository.count() == 0) {
            User u = new User("Demo User","demo@rail.com", passwordEncoder.encode("password"));
            userRepository.save(u);
        }
    }
}