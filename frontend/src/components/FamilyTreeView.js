import Tree from "react-d3-tree";
import "./FamilyTreeView.css";

export default function FamilyTreeView({ members, onSelect, selectedNodeId }) {

  function buildTree() {
    if (members.length === 0) return null;

    const map = {};
    members.forEach(m => {
      map[m.id] = { ...m, children: [] };
    });

    let root = null;

    members.forEach(m => {
      if (m.parentId === null) {
        root = map[m.id];
      } else {
        map[m.parentId].children.push(map[m.id]);
      }
    });

    return root;
  }

  const treeData = buildTree();
  if (!treeData) return <p>No members yet.</p>;

  // ★ THIS IS THE FIX ★
  const renderNode = ({ nodeDatum }) => (
    <foreignObject width="140" height="60" x="-70" y="-30">
      <div 
        className={
          "custom-node" + (selectedNodeId === nodeDatum.id ? " selected" : "")
        }
        onClick={() => onSelect(nodeDatum)}
        xmlns="http://www.w3.org/1999/xhtml"
      >
        {nodeDatum.name}
      </div>
    </foreignObject>
  );

  return (
    <div className="tree-wrapper">
      <Tree
        data={treeData}
        orientation="vertical"
        translate={{ x: 400, y: 80 }}
        renderCustomNodeElement={renderNode}
        zoomable={true}
        collapsible={false}
        separation={{ siblings: 1.4, nonSiblings: 2 }}
      />
    </div>
  );
}
