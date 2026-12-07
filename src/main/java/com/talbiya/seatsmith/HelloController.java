package com.talbiya.seatsmith;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.ArrayList;
import java.util.List;

@RestController
public class HelloController {
    @GetMapping("")
    public String greet(HttpServletRequest request){
        return "Hello, I am Talbiya" + request.getSession().getId();
    }

    private List<Student> students=new ArrayList<>(List.of (new Student(1,"talbiya",90),new Student(2,"Manushi",80)));

    @GetMapping("/students")
    public List<Student> getStudent(){
        return students;
    }

    @PostMapping("/students")
    public Student addStudent(@RequestBody Student student){
        students.add(student);
        return student;
    }

    @GetMapping("/csrf-token")
    public CsrfToken getCsrfToken(HttpServletRequest request){
        return  (CsrfToken)request.getAttribute("_csrf");
    }


}
