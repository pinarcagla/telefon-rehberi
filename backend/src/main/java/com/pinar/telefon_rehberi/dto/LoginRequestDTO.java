package com.pinar.telefon_rehberi.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

import lombok.Data;


@Data
public class LoginRequestDTO {


    @Email(message = "Geçerli bir email giriniz")
    @NotBlank(message = "Email boş olamaz")
    private String email;


    @NotBlank(message = "Şifre boş olamaz")
    private String password;

}