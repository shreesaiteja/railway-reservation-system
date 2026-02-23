package com.example.railwaybackend.controller;

import com.example.railwaybackend.model.Booking;
import com.example.railwaybackend.model.Train;
import com.example.railwaybackend.repository.BookingRepository;
import com.example.railwaybackend.repository.TrainRepository;
import com.example.railwaybackend.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "http://localhost:5173")
public class BookingController {

    private final BookingRepository bookingRepository;
    private final TrainRepository trainRepository;
    private final UserRepository userRepository;

    public BookingController(BookingRepository bookingRepository,
                             TrainRepository trainRepository,
                             UserRepository userRepository) {
        this.bookingRepository = bookingRepository;
        this.trainRepository = trainRepository;
        this.userRepository = userRepository;
    }

    // ✅ Create Booking
    @PostMapping
    @Transactional
    public ResponseEntity<?> book(
            @RequestBody com.example.railwaybackend.controller.dto.BookingRequests.CreateBooking req,
            Authentication auth
    ) {

        Optional<Train> tOpt = trainRepository.findById(req.trainId);
        if (tOpt.isEmpty())
            return ResponseEntity.badRequest().body(Map.of("error", "train_not_found"));

        Train train = tOpt.get();

        if (train.getAvailableSeats() < req.seats)
            return ResponseEntity.badRequest().body(Map.of("error", "not_enough_seats"));

        // Reduce seats
        train.setAvailableSeats(train.getAvailableSeats() - req.seats);

        Booking booking = new Booking();
        booking.setTrainId(req.trainId);
        booking.setPassengerName(req.passengerName);
        booking.setSeats(req.seats);
        booking.setFare(req.fare);
        booking.setStatus("CONFIRMED");
        booking.setPaymentStatus("PENDING");

        if (auth != null && auth.getName() != null) {
            try {
                booking.setUserId(Long.valueOf(auth.getName()));
            } catch (NumberFormatException ignored) {}
        }

        if (req.paymentMethod != null)
            booking.setPaymentMethod(req.paymentMethod);

        Booking saved = bookingRepository.save(booking);

        return ResponseEntity.ok(saved);
    }

    // ✅ Get My Bookings
    @GetMapping("/me")
    public ResponseEntity<?> myBookings(Authentication auth) {

        if (auth == null || auth.getName() == null)
            return ResponseEntity.status(401).build();

        Long userId;

        try {
            userId = Long.valueOf(auth.getName());
        } catch (NumberFormatException e) {
            return ResponseEntity.status(401).build();
        }

        var bookings = bookingRepository.findByUserIdOrderByCreatedAtDesc(userId);
        var userOpt = userRepository.findById(userId);

        Object userObj = userOpt.map(u ->
                Map.of(
                        "id", u.getId(),
                        "name", u.getName(),
                        "email", u.getEmail()
                )
        ).orElse(null);

        var result = bookings.stream().map(b -> {

            Train train = trainRepository.findById(b.getTrainId()).orElse(null);

            Map<String, Object> m = new LinkedHashMap<>();
            m.put("id", b.getId());
            m.put("trainId", b.getTrainId());
            m.put("trainName", train != null ? train.getName() : null);
            m.put("passengerName", b.getPassengerName());
            m.put("seats", b.getSeats());
            m.put("fare", b.getFare());
            m.put("status", b.getStatus());
            m.put("paymentMethod", b.getPaymentMethod());
            m.put("paymentStatus", b.getPaymentStatus());
            m.put("transactionId", b.getTransactionId());
            m.put("createdAt", b.getCreatedAt());
            m.put("user", userObj);

            return m;
        }).toList();

        return ResponseEntity.ok(result);
    }

    // ✅ Pay Booking
    @PostMapping("/{id}/pay")
    @Transactional
    public ResponseEntity<?> pay(
            @PathVariable("id") Long id,
            @RequestBody Map<String, String> body
    ) {

        Optional<Booking> opt = bookingRepository.findById(id);
        if (opt.isEmpty())
            return ResponseEntity.notFound().build();

        Booking booking = opt.get();

        String method = body.getOrDefault(
                "method",
                booking.getPaymentMethod() == null ? "card" : booking.getPaymentMethod()
        );

        String txn = "MOCK-" + System.currentTimeMillis();

        booking.setPaymentMethod(method);
        booking.setTransactionId(txn);
        booking.setPaymentStatus("PAID");

        bookingRepository.save(booking);

        return ResponseEntity.ok(
                Map.of(
                        "ok", true,
                        "transactionId", txn,
                        "status", "PAID"
                )
        );
    }

    // ✅ Get Booking By ID
    @GetMapping("/{id}")
    public ResponseEntity<?> get(@PathVariable("id") Long id) {
        return bookingRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // ✅ Cancel Booking
    @PostMapping("/cancel/{id}")
    @Transactional
    public ResponseEntity<?> cancel(@PathVariable("id") Long id) {

        Optional<Booking> opt = bookingRepository.findById(id);
        if (opt.isEmpty())
            return ResponseEntity.notFound().build();

        Booking booking = opt.get();

        if ("CANCELLED".equals(booking.getStatus()))
            return ResponseEntity.badRequest().body("already_cancelled");

        booking.setStatus("CANCELLED");
        bookingRepository.save(booking);

        trainRepository.findById(booking.getTrainId()).ifPresent(train -> {
            train.setAvailableSeats(train.getAvailableSeats() + booking.getSeats());
        });

        return ResponseEntity.ok(Map.of("ok", true));
    }
}
