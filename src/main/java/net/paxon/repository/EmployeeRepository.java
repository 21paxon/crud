package net.paxon.repository;

import net.paxon.model.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Long> {
    // JpaRepository already provides CRUD methods — no need to add anything here for basic operations
}
