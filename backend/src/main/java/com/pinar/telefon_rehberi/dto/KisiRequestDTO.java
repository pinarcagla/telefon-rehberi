package com.pinar.telefon_rehberi.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class KisiRequestDTO {

    private String sicilNo;


    @NotBlank(message = "Ad boş olamaz")
    @Size(max = 50)
    private String ad;


    @NotBlank(message = "Soyad boş olamaz")
    @Size(max = 50)
    private String soyad;


    @NotBlank(message = "Birim boş olamaz")
    @Size(max = 100)
    private String birim;


    @NotBlank(message = "Telefon boş olamaz")
    @Pattern(
        regexp = "^[0-9]{10,11}$",
        message = "Telefon numarası geçersiz"
    )
    private String telefon;
}