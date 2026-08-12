package com.pinar.telefon_rehberi.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

import lombok.Data;


@Data
public class RegisterRequestDTO {

    @NotBlank(message = "İsim boş olamaz")
    private String name;


    @NotBlank(message = "Soyisim boş olamaz")
    private String surname;


    @Email(message = "Geçerli bir email giriniz")
    @NotBlank(message = "Email boş olamaz")
    private String email;


    @NotBlank(message = "Şifre boş olamaz")
    private String password;


    @NotBlank(message = "Birim boş olamaz")
    private String birim;


    @NotBlank(message = "Telefon boş olamaz")
    private String telefon;

}