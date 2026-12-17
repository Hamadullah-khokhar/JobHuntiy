import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { useState } from 'react';
import KanbanCard from './KanbanCard';
import KanbanColumn from './KanbanColumn';

const KANBAN_STATUSES = [
  'Wishlist',
  'Applied',
  'Interview',
  'Offer',
  'Rejected',
  'Withdrawn',
];

export default function KanbanBoard({ applications = [], onStatusChange }) {
  const [activeId, setActiveId] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    }),
    useSensor(KeyboardSensor)
  );

  const activeApplication = activeId
    ? applications.find((app) => app.id === activeId)
    : null;

  const handleDragStart = (event) => {
    setActiveId(event.active.id);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;

    const targetStatus = over.id;
    const draggedApp = applications.find((app) => app.id === active.id);

    if (!draggedApp || draggedApp.status === targetStatus) {
      return;
    }

    if (KANBAN_STATUSES.includes(targetStatus)) {
      onStatusChange(draggedApp.id, targetStatus);
    }
  };

  const handleDragCancel = () => {
    setActiveId(null);
  };

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <div className="flex gap-4 overflow-x-auto pb-4">
        {KANBAN_STATUSES.map((status) => (
          <KanbanColumn
            key={status}
            status={status}
            applications={applications.filter((app) => app.status === status)}
            onStatusChange={onStatusChange}
          />
        ))}
      </div>

      <DragOverlay>
        {activeApplication ? (
          <KanbanCard application={activeApplication} isOverlay />
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
