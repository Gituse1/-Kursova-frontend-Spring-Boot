package com.example.Extract_program_cursova.Repository;

import com.example.Extract_program_cursova.entity.Statement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StatementRepository extends JpaRepository<Statement, Long> {
    List<Statement> findByCardId(Long cardId);
    List<Statement> findByCardIdOrderByGeneratedAtDesc(Long cardId);
}
