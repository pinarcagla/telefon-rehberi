package com.pinar.telefon_rehberi.dto;

import com.pinar.telefon_rehberi.entity.Kisi;

import lombok.Builder;
import lombok.Data;


@Data
@Builder
public class KisiResponseDTO {


    private Long id;

    private String sicilNo;

    private String ad;

    private String soyad;

    private String birim;

    private String telefon;



    public static KisiResponseDTO fromEntity(Kisi kisi){

        return KisiResponseDTO.builder()

                .id(kisi.getId())

                .sicilNo(kisi.getSicilNo())

                .ad(kisi.getAd())

                .soyad(kisi.getSoyad())

                .birim(kisi.getBirim())

                .telefon(kisi.getTelefon())

                .build();

    }

}