package com.pinar.telefon_rehberi.controller;

import com.pinar.telefon_rehberi.dto.ProfileResponseDTO;
import com.pinar.telefon_rehberi.service.JwtService;
import com.pinar.telefon_rehberi.service.UserService;
import com.pinar.telefon_rehberi.dto.ProfileUpdateDTO;
import jakarta.validation.Valid;

import jakarta.servlet.http.HttpServletRequest;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/profile")
@CrossOrigin(origins = "*")
public class ProfileController {

    private final UserService userService;
    private final JwtService jwtService;

    public ProfileController(
            UserService userService,
            JwtService jwtService
    ){
        this.userService = userService;
        this.jwtService = jwtService;
    }

    @GetMapping
    public ProfileResponseDTO profile(HttpServletRequest request){

        String authHeader = request.getHeader("Authorization");

        String token = authHeader.substring(7);

        String email = jwtService.emailGetir(token);

        return userService.getProfile(email);

    }


    @PutMapping
    public ProfileResponseDTO updateProfile(
        HttpServletRequest request,
        @Valid @RequestBody ProfileUpdateDTO dto
){

    String authHeader = request.getHeader("Authorization");

    String token = authHeader.substring(7);

    String email = jwtService.emailGetir(token);


    return userService.updateProfile(email, dto);

}

    

}