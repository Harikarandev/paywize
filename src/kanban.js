import React, { useState } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

export const Kanban = () => {
  const [cards, setCards] = useState([]);

  const onDragEnd = (result) => {
    if (!result.destination) return;
    if (result.source.droppableId === "left" && result.destination.droppableId === "right") {
      setCards([...cards, { id: `card-${cards.length + 1}`, title: "", content: "" }]);
    }
  };

  const updateCard = (id, field, value) => {
    setCards(cards.map(card => card.id === id ? { ...card, [field]: value } : card));
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div style={{ display: "flex", gap: "20px",height:'100vh',overflow:'auto', padding:'10px' }}>
        
        <Droppable droppableId="left">
          {(provided) => (
            <div ref={provided.innerRef} {...provided.droppableProps} style={{ width: "200px", padding: "10px", border: "1px solid #ccc", borderRadius:'10px' }}>
              <h3 style={{textAlign:'center', position:'sticky', top:0, backgroundColor:'white',zIndex:1000, backgroundColor:'blue',borderRadius:'5px',color:'white',width:'100%',padding:'5px'}}>To Do</h3>
              <Draggable draggableId="template" index={0}>
                {(provided) => (
                  <div ref={provided.innerRef} {...provided.draggableProps} {...provided.dragHandleProps} style={{ padding: "10px", marginBottom: "10px", border: "1px solid #aaa", background: "white",borderRadius:'5px', ...provided.draggableProps.style }}>
                  <input type="text" placeholder="Title" value={'template'} onChange={(e) => updateCard('template', "title", e.target.value)} style={{ width: "100%", marginBottom: "5px" }} />
                  <textarea placeholder="Content" value={'template'} onChange={(e) => updateCard('template', "content", e.target.value)} style={{ width: "100%" }} />
                </div>
                )}
              </Draggable>
              {provided.placeholder}
            </div>
          )}
        </Droppable>

        <Droppable droppableId="right">
          {(provided) => (
            <div ref={provided.innerRef} {...provided.droppableProps} style={{ flex: 1, minHeight: "300px", padding: "10px", border: "1px solid #ccc" }}>
              <h3 style={{textAlign:'center', position:'sticky', top:0, backgroundColor:'white',zIndex:1000, backgroundColor:'green',borderRadius:'5px',color:'white',width:'100%',padding:'5px'}}>In Progress</h3>
              {cards.map((card, index) => (
                <Draggable draggableId={card.id} index={index} key={card.id}>
                  {(provided) => (
                    <div ref={provided.innerRef} {...provided.draggableProps} {...provided.dragHandleProps} style={{ padding: "10px", marginBottom: "10px", border: "1px solid #aaa", background: "white",borderRadius:'5px',boxShadow:'0px 0px 0.1pc 0px black', ...provided.draggableProps.style }}>
                      <input type="text" placeholder="Title" value={card.title} onChange={(e) => updateCard(card.id, "title", e.target.value)} style={{ width: "100%", marginBottom: "5px" }} />
                      <textarea placeholder="Content" value={card.content} onChange={(e) => updateCard(card.id, "content", e.target.value)} style={{ width: "100%" }} />
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </div>
    </DragDropContext>
  );
};
