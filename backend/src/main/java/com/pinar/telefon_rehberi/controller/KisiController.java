package com.pinar.telefon_rehberi.controller;

import com.pinar.telefon_rehberi.dto.KisiRequestDTO;
import com.pinar.telefon_rehberi.dto.KisiResponseDTO;
import com.pinar.telefon_rehberi.service.KisiService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/kisiler")
@CrossOrigin(origins = "*")
public class KisiController {

    private final KisiService kisiService;

    public KisiController(KisiService kisiService) {
        this.kisiService = kisiService;
    }


    // Tüm kişileri getir
    @GetMapping
    public List<KisiResponseDTO> tumKisileriGetir() {

        return kisiService.tumKisileriGetir();
    }



    
    // Yeni kişi ekle
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public KisiResponseDTO kisiEkle(
            @Valid @RequestBody KisiRequestDTO request
    ) {

        return kisiService.kisiEkle(request);
    }


    // Tek kişi getir
    @GetMapping("/{id}")
    public KisiResponseDTO kisiGetir(
            @PathVariable Long id
    ) {

        return kisiService.kisiBul(id);
    }


    // Güncelle
    @PutMapping("/{id}")
    public KisiResponseDTO kisiGuncelle(
            @PathVariable Long id,
            @Valid @RequestBody KisiRequestDTO request
    ) {

        return kisiService.kisiGuncelle(id, request);
    }


    // Sil
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void kisiSil(
            @PathVariable Long id
    ) {

        kisiService.kisiSil(id);
    }


    // Arama
    @GetMapping("/search")
    public List<KisiResponseDTO> ara(
            @RequestParam(required = false) String ad,
            @RequestParam(required = false) String soyad,
            @RequestParam(required = false) String birim,
            @RequestParam(required = false) String sicilNo
    ) {

        return kisiService.ara(ad, soyad, birim, sicilNo);
    }
}