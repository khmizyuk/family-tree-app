package com.example.demo.service;

import com.example.demo.model.Member;
import com.example.demo.model.Memory;
import org.springframework.stereotype.Service;
import jakarta.annotation.PostConstruct;

import java.util.*;

@Service
public class MemberService {

    private final Map<Integer, Member> members = new HashMap<>();
    private int idCounter = 1;

    @PostConstruct
    public void initRootMember() {
        if (members.isEmpty()) {
            Member root = new Member();
            root.id = idCounter++;
            root.name = "You";   // You can pass real name later
            root.parentId = null;
            root.children = new ArrayList<>();
            root.memories = new ArrayList<>();
            members.put(root.id, root);
        }
    }

    public List<Member> getMembers() {
        return new ArrayList<>(members.values());
    }

    public Member updateMember(int id, Member updated) {
        members.put(id, updated);
        return updated;
    }

    public Member addMember(Member m) {
        m.id = idCounter++;

        // 🚨 IMPORTANT: initialize all required fields
        if (m.parentId == null) m.parentId = null;
        if (m.children == null) m.children = new ArrayList<>();
        if (m.memories == null) m.memories = new ArrayList<>();

        members.put(m.id, m);
        return m;
    }

    public Member getMember(int id) {
        return members.get(id);
    }

    public Memory addMemory(int id, Memory mem) {
        members.get(id).memories.add(mem);
        return mem;
    }
}
