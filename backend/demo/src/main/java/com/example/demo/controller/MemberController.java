package com.example.demo.controller;

import com.example.demo.model.Member;
import com.example.demo.model.Memory;
import com.example.demo.service.MemberService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin
public class MemberController {

    private final MemberService service;

    public MemberController(MemberService service) {
        this.service = service;
    }

    @PutMapping("/members/{id}")
    public Member updateMember(@PathVariable int id, @RequestBody Member m) {
        return service.updateMember(id, m);
    }


    @GetMapping("/members")
    public List<Member> getMembers() {
        return service.getMembers();
    }

    @PostMapping("/members")
    public Member addMember(@RequestBody Member m) {
        return service.addMember(m);
    }

    @GetMapping("/members/{id}")
    public Member getOne(@PathVariable int id) {
        return service.getMember(id);
    }

    @PostMapping("/members/{id}/memories")
    public Memory addMem(@PathVariable int id, @RequestBody Memory mem) {
        return service.addMemory(id, mem);
    }
}
