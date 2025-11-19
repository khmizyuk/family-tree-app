package com.example.demo.model;

import java.util.ArrayList;
import java.util.List;

public class Member {

    public int id;
    public String name;

    // memories linked to this person
    public List<Memory> memories = new ArrayList<>();

    // family tree structure
    public Integer parentId = null; // null means this is the root
    public List<Integer> children = new ArrayList<>();
}
