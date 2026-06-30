import { useState, useCallback, useEffect } from 'react';
import { Modal, FormLayout, Select, TextField } from '@shopify/polaris';
import type { Badge, BadgeIcon } from '../types';
import { ALLOWED_ICONS, ICON_LABELS, ICON_DEFAULTS } from '../types';
import { createBadge, updateBadge } from '../api';

interface BadgeModalProps {
  open: boolean;
  badge: Badge | null;
  onClose: () => void;
  onSaved: (badge: Badge) => void;
  onError: (message: string) => void;
}

export default function BadgeModal({ open, badge, onClose, onSaved, onError }: BadgeModalProps) {
  const [icon, setIcon] = useState<string>(badge?.icon || 'sparkle');
  const [title, setTitle] = useState(badge?.title || '');
  const [description, setDescription] = useState(badge?.description || '');
  const [titleError, setTitleError] = useState('');
  const [descError, setDescError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (open) {
      const defaultIcon: BadgeIcon = badge?.icon || 'sparkle';
      setIcon(defaultIcon);
      setTitle(badge?.title || ICON_DEFAULTS[defaultIcon].title);
      setDescription(badge?.description || ICON_DEFAULTS[defaultIcon].description);
      setTitleError('');
      setDescError('');
    }
  }, [open, badge]);

  const validate = useCallback((): boolean => {
    let valid = true;
    if (!title.trim()) {
      setTitleError('Tiêu đề không được để trống');
      valid = false;
    } else if (title.length > 100) {
      setTitleError('Tiêu đề tối đa 100 ký tự');
      valid = false;
    } else {
      setTitleError('');
    }

    if (description.length > 250) {
      setDescError('Mô tả tối đa 250 ký tự');
      valid = false;
    } else {
      setDescError('');
    }
    return valid;
  }, [title, description]);

  const handleSave = useCallback(async () => {
    if (!validate()) return;

    setSaving(true);
    try {
      let saved: Badge;
      if (badge) {
        saved = await updateBadge(badge.id, { icon, title: title.trim(), description: description.trim() });
      } else {
        saved = await createBadge({ icon, title: title.trim(), description: description.trim() });
      }
      onSaved(saved);
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Lưu không thành công');
    } finally {
      setSaving(false);
    }
  }, [badge, icon, title, description, validate, onSaved, onError]);

  const iconOptions = ALLOWED_ICONS.map((ic: BadgeIcon) => ({
    label: ICON_LABELS[ic],
    value: ic,
  }));

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={badge ? 'Sửa Badge' : 'Thêm Badge'}
      primaryAction={{
        content: 'Lưu',
        onAction: handleSave,
        loading: saving,
      }}
      secondaryActions={[{ content: 'Hủy', onAction: onClose }]}
    >
      <Modal.Section>
        <FormLayout>
          <Select label="Icon" options={iconOptions} value={icon} onChange={(val) => {
            setIcon(val);
            if (!badge) {
              const defaults = ICON_DEFAULTS[val as BadgeIcon];
              if (defaults) {
                setTitle(defaults.title);
                setDescription(defaults.description);
              }
            }
          }} />
          <TextField
            label="Tiêu đề"
            value={title}
            onChange={setTitle}
            error={titleError}
            maxLength={100}
            showCharacterCount
            autoComplete="off"
          />
          <TextField
            label="Mô tả"
            value={description}
            onChange={setDescription}
            error={descError}
            maxLength={250}
            showCharacterCount
            multiline={2}
            autoComplete="off"
          />
        </FormLayout>
      </Modal.Section>
    </Modal>
  );
}
