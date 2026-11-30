import { createContext, useContext, useState } from 'react';
import { storageService } from '../services/storageService';
import { useAuth } from './AuthContext';

const DocumentContext = createContext(null);

export function DocumentProvider({ children }) {
  const { currentUser, showToast } = useAuth();
  const [documents, setDocuments] = useState(() => storageService.getDocuments());
  const [notifications, setNotifications] = useState(() => storageService.getNotifications());

  const addNotification = (userId, title, message, type = 'info') => {
    const newNotif = {
      id: `ntf-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      userId,
      title,
      message,
      type,
      timestamp: new Date().toISOString(),
      read: false,
    };
    setNotifications((prev) => {
      const updated = [newNotif, ...prev];
      storageService.saveNotifications(updated);
      return updated;
    });
  };

  const uploadDocument = (docInput) => {
    if (!currentUser) return null;

    const docId = `VX-2026-${Math.floor(1100 + Math.random() * 8800)}`;
    const nowIso = new Date().toISOString();

    const newDoc = {
      id: docId,
      title: docInput.title.trim(),
      category: docInput.category,
      description: docInput.description.trim(),
      fileName: docInput.fileName,
      fileType: docInput.fileType,
      fileSize: docInput.fileSize,
      previewUrl: docInput.previewUrl || '',
      uploadDate: docInput.uploadDate || nowIso.slice(0, 10),
      verificationDate: '',
      status: 'Pending',
      adminRemarks: 'Awaiting initial review by Verification Officer.',
      rejectionReason: '',
      ownerId: currentUser.id,
      ownerName: currentUser.name,
      ownerEmail: currentUser.email,
      ownerRole: currentUser.role,
      ownerInstitutionId: currentUser.institutionId,
      history: [
        {
          status: 'Pending',
          timestamp: nowIso,
          actor: currentUser.name,
          remark: 'Document uploaded and queued for institutional verification.',
        },
      ],
    };

    const updatedDocs = [newDoc, ...documents];
    setDocuments(updatedDocs);
    storageService.saveDocuments(updatedDocs);

    addNotification(
      currentUser.id,
      'Document Submitted',
      `"${newDoc.title}" (${newDoc.id}) has been submitted for verification.`,
      'info'
    );
    addNotification(
      'usr-adm-1',
      'New Document Submission',
      `${currentUser.name} submitted "${newDoc.title}" (${newDoc.id}) for review.`,
      'info'
    );

    showToast(`Document ${newDoc.id} uploaded successfully.`, 'success');
    return newDoc;
  };

  const updateDocumentStatus = (docId, newStatus, remarks, rejectionReason = '') => {
    if (!currentUser || currentUser.role !== 'admin') {
      showToast('Only administrators can update verification status.', 'error');
      return false;
    }

    const nowIso = new Date().toISOString();
    let targetOwnerId = null;
    let targetTitle = '';

    const updatedDocs = documents.map((doc) => {
      if (doc.id !== docId) return doc;
      targetOwnerId = doc.ownerId;
      targetTitle = doc.title;

      const isFinal = newStatus === 'Approved' || newStatus === 'Rejected';
      const entryRemark =
        newStatus === 'Rejected' ? rejectionReason || remarks : remarks || `Marked as ${newStatus}`;

      return {
        ...doc,
        status: newStatus,
        verificationDate: isFinal ? nowIso.slice(0, 10) : doc.verificationDate,
        adminRemarks: remarks || doc.adminRemarks,
        rejectionReason: newStatus === 'Rejected' ? rejectionReason : '',
        history: [
          ...doc.history,
          {
            status: newStatus,
            timestamp: nowIso,
            actor: currentUser.name,
            remark: entryRemark,
          },
        ],
      };
    });

    setDocuments(updatedDocs);
    storageService.saveDocuments(updatedDocs);

    if (targetOwnerId) {
      const notifType =
        newStatus === 'Approved' ? 'success' : newStatus === 'Rejected' ? 'error' : 'info';
      const msg =
        newStatus === 'Rejected'
          ? `Your document "${targetTitle}" (${docId}) was rejected: ${rejectionReason}`
          : `Your document "${targetTitle}" (${docId}) status changed to ${newStatus}.`;
      addNotification(targetOwnerId, `Document ${newStatus}`, msg, notifType);
    }

    showToast(`Document ${docId} marked as ${newStatus}.`, 'success');
    return true;
  };

  const markNotificationRead = (notifId) => {
    const updated = notifications.map((n) => (n.id === notifId ? { ...n, read: true } : n));
    setNotifications(updated);
    storageService.saveNotifications(updated);
  };

  const markAllNotificationsRead = () => {
    if (!currentUser) return;
    const updated = notifications.map((n) =>
      n.userId === currentUser.id ? { ...n, read: true } : n
    );
    setNotifications(updated);
    storageService.saveNotifications(updated);
  };

  const userDocuments = currentUser
    ? currentUser.role === 'admin'
      ? documents
      : documents.filter((d) => d.ownerId === currentUser.id)
    : [];

  const userNotifications = currentUser
    ? notifications.filter((n) => n.userId === currentUser.id)
    : [];

  return (
    <DocumentContext.Provider
      value={{
        documents,
        userDocuments,
        notifications: userNotifications,
        allNotifications: notifications,
        uploadDocument,
        updateDocumentStatus,
        markNotificationRead,
        markAllNotificationsRead,
      }}
    >
      {children}
    </DocumentContext.Provider>
  );
}

export function useDocuments() {
  const ctx = useContext(DocumentContext);
  if (!ctx) throw new Error('useDocuments must be used inside DocumentProvider');
  return ctx;
}
