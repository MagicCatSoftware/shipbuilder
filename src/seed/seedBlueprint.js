export function makeSeedBlueprint() {
  // “No-code” blueprint: pages + nodes + flows + queries
  return {
    meta: { name: "Demo Project", version: 1 },
    pages: [
      { id: "page_home", path: "/", rootNodeId: "node_root" }
    ],
    nodes: {
      node_root: {
        id: "node_root",
        tag: "div",
        name: "Root",
        props: {},
        styles: { padding: "16px", display: "flex", gap: "12px" },
        children: ["node_left", "node_right"]
      },
      node_left: {
        id: "node_left",
        tag: "div",
        name: "LeftColumn",
        props: {},
        styles: {
          width: "55%",
          padding: "14px",
          border: "1px solid rgba(255,255,255,0.12)",
          borderRadius: "14px",
          background: "rgba(255,255,255,0.03)"
        },
        children: ["node_title", "node_para", "node_btn"]
      },
      node_title: {
        id: "node_title",
        tag: "h1",
        name: "Title",
        props: { text: "ShipBuilder (No-Code UI)" },
        styles: { margin: "0 0 8px 0", fontSize: "28px" },
        children: []
      },
      node_para: {
        id: "node_para",
        tag: "p",
        name: "Paragraph",
        props: {
          text: "Drag blocks from the Palette. Select nodes to edit props/styles. Add flows to run actions without writing code."
        },
        styles: { margin: "0 0 12px 0", color: "rgba(231,238,252,0.86)" },
        children: []
      },
      node_btn: {
        id: "node_btn",
        tag: "button",
        name: "Button",
        props: { text: "Add a card on the right" },
        styles: {
          padding: "10px 12px",
          borderRadius: "12px",
          border: "1px solid rgba(103,183,255,0.35)",
          background: "rgba(103,183,255,0.12)",
          color: "rgba(231,238,252,1)",
          cursor: "pointer"
        },
        children: []
      },
      node_right: {
        id: "node_right",
        tag: "div",
        name: "RightColumn",
        props: {},
        styles: {
          width: "45%",
          padding: "14px",
          border: "1px solid rgba(255,255,255,0.12)",
          borderRadius: "14px",
          background: "rgba(255,255,255,0.02)"
        },
        children: ["node_listTitle", "node_listWrap"]
      },
      node_listTitle: {
        id: "node_listTitle",
        tag: "h3",
        name: "ListTitle",
        props: { text: "Cards (data-driven)" },
        styles: { margin: "0 0 10px 0" },
        children: []
      },
      node_listWrap: {
        id: "node_listWrap",
        tag: "div",
        name: "CardList",
        props: { repeat: true, repeatSource: "data.cards" },
        styles: { display: "grid", gap: "10px" },
        children: ["node_card"]
      },
      node_card: {
        id: "node_card",
        tag: "div",
        name: "Card",
        props: { text: "Card: {{item.title}}" },
        styles: {
          padding: "12px",
          borderRadius: "12px",
          border: "1px solid rgba(255,255,255,0.12)",
          background: "rgba(255,255,255,0.03)"
        },
        children: ["node_cardSub"]
      },
      node_cardSub: {
        id: "node_cardSub",
        tag: "div",
        name: "CardSub",
        props: { text: "{{item.subtitle}}" },
        styles: { marginTop: "6px", color: "rgba(231,238,252,0.78)", fontSize: "13px" },
        children: []
      }
    },
    flows: [
      {
        id: "flow_add_card",
        nodeId: "node_btn",
        trigger: { type: "click" },
        steps: [
          {
            type: "data.append",
            args: { path: "cards", value: { title: "New Card", subtitle: "Created by no-code flow" } }
          }
        ]
      }
    ],
    data: {
      // this is “runtime data state” (in real app it comes from API/data attachments)
      cards: [
        { title: "First Card", subtitle: "Hello from data runtime" },
        { title: "Second Card", subtitle: "Bindings + repeaters work" }
      ]
    }
  };
}
