package com.pinar.telefon_rehberi.controller;


import com.pinar.telefon_rehberi.dto.RegisterRequestDTO;
import com.pinar.telefon_rehberi.dto.UserResponseDTO;
import com.pinar.telefon_rehberi.service.UserService;
import com.pinar.telefon_rehberi.dto.LoginRequestDTO;
import com.pinar.telefon_rehberi.dto.LoginResponseDTO;

import jakarta.validation.Valid;

import org.springframework.web.bind.annotation.*;



@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class RegisterController {



    private final UserService userService;



    public RegisterController(UserService userService){

        this.userService = userService;

    }




    @PostMapping("/register")
    public UserResponseDTO register(
         @Valid @RequestBody RegisterRequestDTO request
){

    return userService.register(request);

}


    @PostMapping("/login")
public LoginResponseDTO login(
        @Valid @RequestBody LoginRequestDTO request
){

    return userService.login(request);

}


}