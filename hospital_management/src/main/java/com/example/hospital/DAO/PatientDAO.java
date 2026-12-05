package com.example.hospital.DAO;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import com.example.hospital.Entity.Patient;
import com.example.hospital.Repository.PatientRepository;

@Repository
public class PatientDAO {

    @Autowired
    private PatientRepository repo;

    public Patient save(Patient patient) {
        return repo.save(patient);
    }

    public List<Patient> getAll() {
        return repo.findAll();
    }

    public Patient getById(Long id) {
        return repo.findById(id).orElse(null);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }
}
