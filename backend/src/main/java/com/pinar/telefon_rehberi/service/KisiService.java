package com.pinar.telefon_rehberi.service;


import com.pinar.telefon_rehberi.dto.KisiRequestDTO;
import com.pinar.telefon_rehberi.dto.KisiResponseDTO;
import com.pinar.telefon_rehberi.entity.Kisi;
import com.pinar.telefon_rehberi.repository.KisiRepository;
import com.pinar.telefon_rehberi.entity.User;
import com.pinar.telefon_rehberi.repository.UserRepository;

import org.springframework.transaction.annotation.Transactional;


import org.springframework.stereotype.Service;


import java.util.List;


@Service
public class KisiService {


    private final KisiRepository kisiRepository;
    private final UserRepository userRepository;



    public KisiService(
        KisiRepository kisiRepository,
        UserRepository userRepository
) {

    this.kisiRepository = kisiRepository;
    this.userRepository = userRepository;

}




    // Tüm kişileri getir
    public List<KisiResponseDTO> tumKisileriGetir() {


        return kisiRepository.findAll()

                .stream()

                .map(KisiResponseDTO::fromEntity)

                .toList();

    }






    // Yeni kişi ekle
public KisiResponseDTO kisiEkle(KisiRequestDTO request) {


    Kisi kisi = new Kisi();


    kisi.setAd(request.getAd());

    kisi.setSoyad(request.getSoyad());

    kisi.setBirim(request.getBirim());

    kisi.setTelefon(request.getTelefon());



    Kisi sonKisi = kisiRepository.findTopByOrderBySicilNoDesc();


    String yeniSicilNo;


    if(sonKisi == null){

        yeniSicilNo = "1001";

    }
    else {


        int sonSicil = Integer.parseInt(
                sonKisi.getSicilNo()
        );


        yeniSicilNo = String.valueOf(
                sonSicil + 1
        );

    }


    kisi.setSicilNo(yeniSicilNo);



    Kisi savedKisi = kisiRepository.save(kisi);



    return KisiResponseDTO.fromEntity(savedKisi);

}






    // Id ile kişi bul
    public KisiResponseDTO kisiBul(Long id) {


        Kisi kisi = kisiRepository.findById(id)

                .orElseThrow(() ->
                        new RuntimeException("Kişi bulunamadı")
                );


        return KisiResponseDTO.fromEntity(kisi);

    }







    // Güncelleme
    public KisiResponseDTO kisiGuncelle(
            Long id,
            KisiRequestDTO request
    ) {


        Kisi eskiKisi = kisiRepository.findById(id)

                .orElseThrow(() ->
                        new RuntimeException("Kişi bulunamadı")
                );



        eskiKisi.setAd(request.getAd());

        eskiKisi.setSoyad(request.getSoyad());

        eskiKisi.setBirim(request.getBirim());

        eskiKisi.setTelefon(request.getTelefon());



        Kisi updatedKisi = kisiRepository.save(eskiKisi);



        return KisiResponseDTO.fromEntity(updatedKisi);

    }






    // Silme
  @Transactional
public void kisiSil(Long id) {

    Kisi kisi = kisiRepository.findById(id)
            .orElseThrow(() ->
                    new RuntimeException("Kişi bulunamadı: " + id)
            );

    User user = kisi.getUser();

    if (user != null) {
        user.setKisi(null);
        kisi.setUser(null);
    }

    kisiRepository.saveAndFlush(kisi);

    kisiRepository.delete(kisi);
    kisiRepository.flush();

    if (user != null) {
        userRepository.delete(user);
    }
}







    // Arama
    public List<KisiResponseDTO> ara(
            String ad,
            String soyad,
            String birim,
            String sicilNo
    ) {


        List<Kisi> kisiler;



        if(ad != null && !ad.isEmpty()) {

            kisiler = kisiRepository.findByAdStartingWithIgnoreCase(ad);

        }

        else if(soyad != null && !soyad.isEmpty()) {

            kisiler = kisiRepository.findBySoyadStartingWithIgnoreCase(soyad);

        }

        else if(birim != null && !birim.isEmpty()) {

            kisiler = kisiRepository.findByBirimStartingWithIgnoreCase(birim);

        }

        else if(sicilNo != null && !sicilNo.isEmpty()) {

            kisiler = kisiRepository.findBySicilNoContaining(sicilNo);

        }

        else {

            kisiler = kisiRepository.findAll();

        }



        return kisiler.stream()

                .map(KisiResponseDTO::fromEntity)

                .toList();

    }

}