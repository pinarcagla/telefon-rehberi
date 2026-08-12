package com.pinar.telefon_rehberi.dto;

import com.pinar.telefon_rehberi.entity.Kisi;
import lombok.Data;

@Data
public class ProfileResponseDTO {

    private String ad;
    private String soyad;
    private String email;
    private String sicilNo;
    private String birim;
    private String telefon;


    public static ProfileResponseDTO fromEntity(Kisi kisi){

        ProfileResponseDTO dto = new ProfileResponseDTO();

        dto.setAd(kisi.getAd());
        dto.setSoyad(kisi.getSoyad());
        dto.setEmail(kisi.getUser().getEmail());
        dto.setSicilNo(kisi.getSicilNo());
        dto.setBirim(kisi.getBirim());
        dto.setTelefon(kisi.getTelefon());

        return dto;
    }

}