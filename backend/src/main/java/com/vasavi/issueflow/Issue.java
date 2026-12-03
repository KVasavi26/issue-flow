package com.vasavi.issueflow;
import jakarta.persistence.*;
@Entity public class Issue {
 public enum Status { TODO, IN_PROGRESS, DONE }
 public enum Priority { LOW, MEDIUM, HIGH }
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
 @Column(nullable=false,length=120) public String title;
 @Column(length=2000) public String description;
 @Enumerated(EnumType.STRING) public Status status;
 @Enumerated(EnumType.STRING) public Priority priority;
 protected Issue(){}
}
