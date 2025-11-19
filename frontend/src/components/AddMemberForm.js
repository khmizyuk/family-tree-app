import { useState } from "react";
import { addMember } from "../api/members";

export default function AddMemberForm({ onAdded }) {
  const [name, setName] = useState("");

  async function submit() {
    await addMember({ name });
    onAdded();
    setName("");
  }

  return (
    <div>
      <h3>Add New Member</h3>
      <input 
        placeholder="Name" 
        value={name} 
        onChange={(e) => setName(e.target.value)} 
      />
      <button onClick={submit}>Add</button>
    </div>
  );
}
