package com.pinar.telefon_rehberi.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.Data;

@Data
public class ProfileUpdateDTO {


    @NotBlank(message = "Ad boş olamaz")
    private String ad;


    @NotBlank(message = "Soyad boş olamaz")
    private String soyad;


    @NotBlank(message = "Birim boş olamaz")
    private String birim;


    @NotBlank(message = "Telefon boş olamaz")
    @Pattern(
        regexp = "^[0-9]{10,11}$",
        message = "Telefon numarası geçersiz"
    )
    private String telefon;

}