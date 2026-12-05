package com.example.hospital.Service;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.example.hospital.DAO.PatientDAO;
import com.example.hospital.Entity.Patient;

@Service
public class PatientService {

    @Autowired
    private PatientDAO dao;

    public Patient save(Patient patient) {
        return dao.save(patient);
    }

    public List<Patient> getAll() {
        return dao.getAll();
    }

    public Patient getById(Long id) {
        return dao.getById(id);
    }

    public Patient update(Long id, Patient patient) {
        Patient old = dao.getById(id);
        if (old == null) {
            return null;
        }

        old.setPatientName(patient.getPatientName());
        old.setAge(patient.getAge());
        old.setGender(patient.getGender());
        old.setPhone(patient.getPhone());
        old.setDisease(patient.getDisease());
        old.setAdmissionDate(patient.getAdmissionDate());

        return dao.save(old);
    }

    public boolean delete(Long id) {
        Patient patient = dao.getById(id);
        if (patient == null) {
            return false;
        }
        dao.delete(id);
        return true;
    }
}
