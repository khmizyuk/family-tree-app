import { useEffect, useState } from "react";
import { getMembers, addMember, updateMember } from "../api/members";
import FamilyTreeView from "../components/FamilyTreeView";
import "./Home.css";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [members, setMembers] = useState([]);
  const [selected, setSelected] = useState(null);
  const navigate = useNavigate();

  async function load() {
    const data = await getMembers();
    setMembers(data);
    // if nothing selected yet, select root
    if (!selected && data.length > 0) {
      const root = data.find(m => m.parentId === null) || data[0];
      setSelected(root);
    }
  }

  useEffect(() => {
    load();
  }, []);

  // ensure every member has parentId + children
  const safeMembers = members.map(m => ({
    ...m,
    parentId: m.parentId ?? null,
    children: m.children ?? [],
  }));

  // ---- ADD CHILD ----
  async function handleAddChild() {
    if (!selected) return;
    const name = prompt("Child's name:");
    if (!name) return;

    // 1. create child linked to selected node
    const child = await addMember({
      name,
      parentId: selected.id,
    });

    // 2. update parent children list
    const updatedParent = {
      ...selected,
      children: [...(selected.children ?? []), child.id],
    };

    await updateMember(selected.id, updatedParent);
    await load();
    setSelected(updatedParent); // keep same node selected
  }

  // ---- ADD PARENT ----
  async function handleAddParent() {
    if (!selected) return;
    const name = prompt("Parent's name:");
    if (!name) return;

    // 1. create parent
    const parent = await addMember({
      name,
      parentId: null, // new top-level parent
    });

    // 2. update parent.children to include current selected node
    const updatedParent = {
      ...parent,
      children: [selected.id],
    };

    // 3. update child to point to new parent
    const updatedChild = {
      ...selected,
      parentId: updatedParent.id,
    };

    await updateMember(updatedParent.id, updatedParent);
    await updateMember(updatedChild.id, updatedChild);

    await load();
    setSelected(updatedChild); // keep focus on original node
  }

  function handleViewProfile() {
    if (!selected) return;
    navigate(`/member/${selected.id}`);
  }


  return (
    <div className="home-root">
      <h1 className="home-title">Family Story Tree</h1>

      <div className="home-content">
        <div className="tree-panel">
          <FamilyTreeView
            members={safeMembers}
            onSelect={(node) => setSelected(node)}
          />
        </div>

        <div className="side-panel">
          <h2 className="side-title">Selected Member</h2>
          {selected ? (
            <>
              <p className="selected-name">{selected.name}</p>
              <div className="button-row">
                <button onClick={handleAddParent}>Add Parent</button>
                <button onClick={handleAddChild}>Add Child</button>
                <button onClick={handleViewProfile}>View Profile</button>
              </div>
            </>
          ) : (
            <p>No member selected.</p>
          )}
        </div>
      </div>
    </div>
  );
}
