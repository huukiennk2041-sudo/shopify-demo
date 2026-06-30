import { useState, useCallback } from 'react';
import { Button, InlineStack, BlockStack, Text, Modal, TextContainer } from '@shopify/polaris';
import { DndContext, closestCenter, type DragEndEvent } from '@dnd-kit/core';
import { SortableContext, useSortable, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Badge } from '../types';
import { ICON_LABELS, type BadgeIcon } from '../types';

interface BadgeListProps {
  badges: Badge[];
  onReorder: (badges: Badge[]) => void;
  onEdit: (badge: Badge) => void;
  onDelete: (badge: Badge) => void;
}

function SortableBadgeItem({
  badge,
  onEdit,
  onDelete,
}: {
  badge: Badge;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: badge.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    padding: '12px',
    border: '1px solid #e1e3e5',
    borderRadius: '8px',
    backgroundColor: '#fff',
    marginBottom: '8px',
  };

  return (
    <div ref={setNodeRef} style={style}>
      <InlineStack align="space-between" blockAlign="center">
        <InlineStack gap="300" blockAlign="center">
          <span {...attributes} {...listeners} style={{ cursor: 'grab', userSelect: 'none' }}>
            ⠿
          </span>
          <Text as="span" fontWeight="semibold">
            [{ICON_LABELS[badge.icon as BadgeIcon] || badge.icon}]
          </Text>
          <Text as="span">{badge.title}</Text>
        </InlineStack>
        <InlineStack gap="200">
          <Button size="slim" onClick={onEdit}>Sửa</Button>
          <Button size="slim" tone="critical" onClick={onDelete}>Xóa</Button>
        </InlineStack>
      </InlineStack>
    </div>
  );
}

export default function BadgeList({ badges, onReorder, onEdit, onDelete }: BadgeListProps) {
  const [deleteTarget, setDeleteTarget] = useState<Badge | null>(null);

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;
      if (!over || active.id === over.id) return;

      const oldIndex = badges.findIndex((b) => b.id === active.id);
      const newIndex = badges.findIndex((b) => b.id === over.id);
      const newBadges = arrayMove(badges, oldIndex, newIndex);
      onReorder(newBadges);
    },
    [badges, onReorder],
  );

  const confirmDelete = useCallback(() => {
    if (deleteTarget) {
      onDelete(deleteTarget);
      setDeleteTarget(null);
    }
  }, [deleteTarget, onDelete]);

  return (
    <>
      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={badges.map((b) => b.id)} strategy={verticalListSortingStrategy}>
          <BlockStack gap="0">
            {badges.map((badge) => (
              <SortableBadgeItem
                key={badge.id}
                badge={badge}
                onEdit={() => onEdit(badge)}
                onDelete={() => setDeleteTarget(badge)}
              />
            ))}
          </BlockStack>
        </SortableContext>
      </DndContext>

      <Modal
        open={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        title="Xác nhận xóa"
        primaryAction={{ content: 'Xóa', onAction: confirmDelete, destructive: true }}
        secondaryActions={[{ content: 'Hủy', onAction: () => setDeleteTarget(null) }]}
      >
        <Modal.Section>
          <TextContainer>
            <p>Bạn có chắc muốn xóa badge &quot;{deleteTarget?.title}&quot;?</p>
          </TextContainer>
        </Modal.Section>
      </Modal>
    </>
  );
}
