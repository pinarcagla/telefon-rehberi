package com.pinar.telefon_rehberi.repository;

import com.pinar.telefon_rehberi.entity.Kisi;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface KisiRepository extends JpaRepository<Kisi, Long> {

    List<Kisi> findByAdStartingWithIgnoreCase(String ad);

    List<Kisi> findBySoyadStartingWithIgnoreCase(String soyad);

    List<Kisi> findByBirimStartingWithIgnoreCase(String birim);

    List<Kisi> findBySicilNoContaining(String sicilNo);

    Optional<Kisi> findBySicilNo(String sicilNo);
    
    Optional<Kisi> findByUserId(Long userId);

    boolean existsBySicilNo(String sicilNo);

    Kisi findTopByOrderBySicilNoDesc();
}