import { useState, useEffect, useCallback } from 'react';
import {
  Page,
  Layout,
  Card,
  TextField,
  Button,
  Banner,
  Spinner,
  Toast,
  BlockStack,
  EmptyState,
  Text,
} from '@shopify/polaris';
import type { Badge } from '../types';
import { fetchBadges, fetchSettings, reorderBadges, updateSettings, deleteBadge } from '../api';
import BadgeModal from '../components/BadgeModal';
import BadgeList from '../components/BadgeList';
import BadgePreview from '../components/BadgePreview';

const MAX_BADGES = 6;

export default function BadgePage() {
  const [badges, setBadges] = useState<Badge[]>([]);
  const [sectionTitle, setSectionTitle] = useState('');
  const [sectionTitleError, setSectionTitleError] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBadge, setEditingBadge] = useState<Badge | null>(null);
  const [toastMessage, setToastMessage] = useState('');
  const [toastError, setToastError] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [badgeData, settingData] = await Promise.all([fetchBadges(), fetchSettings()]);
      setBadges(badgeData);
      setSectionTitle(settingData.sectionTitle);
    } catch {
      setToastMessage('Không thể tải dữ liệu');
      setToastError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSave = useCallback(async () => {
    if (sectionTitle.length > 100) {
      setSectionTitleError('Tiêu đề section tối đa 100 ký tự');
      return;
    }
    setSectionTitleError('');
    setSaving(true);
    try {
      const orderedIds = badges.map((b) => b.id);
      await Promise.all([reorderBadges(orderedIds), updateSettings(sectionTitle)]);
      setToastMessage('Lưu thành công');
      setToastError(false);
    } catch {
      setToastMessage('Lưu thất bại');
      setToastError(true);
    } finally {
      setSaving(false);
    }
  }, [badges, sectionTitle]);

  const openAddModal = useCallback(() => {
    setEditingBadge(null);
    setModalOpen(true);
  }, []);

  const openEditModal = useCallback((badge: Badge) => {
    setEditingBadge(badge);
    setModalOpen(true);
  }, []);

  const handleModalSaved = useCallback(
    (saved: Badge) => {
      setModalOpen(false);
      if (editingBadge) {
        setBadges((prev) => prev.map((b) => (b.id === saved.id ? saved : b)));
      } else {
        setBadges((prev) => [...prev, saved]);
      }
    },
    [editingBadge],
  );

  const handleDelete = useCallback(async (badge: Badge) => {
    try {
      await deleteBadge(badge.id);
      setBadges((prev) => prev.filter((b) => b.id !== badge.id));
    } catch {
      setToastMessage('Xóa thất bại');
      setToastError(true);
    }
  }, []);

  if (loading) {
    return (
      <Page title="Trust Badge Manager">
        <div style={{ display: 'flex', justifyContent: 'center', padding: '60px' }}>
          <Spinner size="large" />
        </div>
      </Page>
    );
  }

  return (
    <Page title="Trust Badge Manager">
      <Layout>
        <Layout.Section>
          <Card>
            <BlockStack gap="400">
              <TextField
                label="Tiêu đề section"
                value={sectionTitle}
                onChange={(val) => {
                  setSectionTitle(val);
                  if (val.length <= 100) setSectionTitleError('');
                }}
                error={sectionTitleError}
                maxLength={100}
                showCharacterCount
                autoComplete="off"
              />
            </BlockStack>
          </Card>
        </Layout.Section>

        <Layout.Section>
          <Card>
            <BlockStack gap="400">
              {badges.length === 0 ? (
                <EmptyState
                  heading="Chưa có badge nào"
                  image=""
                >
                  <p>Tạo badge đầu tiên để bắt đầu.</p>
                </EmptyState>
              ) : (
                <BadgeList
                  badges={badges}
                  onReorder={setBadges}
                  onEdit={openEditModal}
                  onDelete={handleDelete}
                />
              )}

              {badges.length >= MAX_BADGES ? (
                <Banner tone="warning">
                  Đã đạt giới hạn tối đa {MAX_BADGES} badges.
                </Banner>
              ) : (
                <Button onClick={openAddModal}>+ Thêm Badge</Button>
              )}
            </BlockStack>
          </Card>
        </Layout.Section>

        <Layout.Section variant="oneThird">
          <Card>
            <BlockStack gap="200">
              <Text as="h2" variant="headingSm">Preview</Text>
              <BadgePreview badges={badges} sectionTitle={sectionTitle} />
            </BlockStack>
          </Card>
        </Layout.Section>

        <Layout.Section>
          <Button variant="primary" onClick={handleSave} loading={saving}>
            Lưu
          </Button>
        </Layout.Section>
      </Layout>

      <BadgeModal
        open={modalOpen}
        badge={editingBadge}
        onClose={() => setModalOpen(false)}
        onSaved={handleModalSaved}
        onError={(msg) => {
          setToastMessage(msg);
          setToastError(true);
        }}
      />

      {toastMessage && (
        <Toast
          content={toastMessage}
          error={toastError}
          onDismiss={() => setToastMessage('')}
        />
      )}
    </Page>
  );
}
