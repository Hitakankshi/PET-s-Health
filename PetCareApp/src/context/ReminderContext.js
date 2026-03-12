import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getItem, setItem } from '../services/storage';
import { STORAGE_KEYS } from '../utils/constants';
import { generateId } from '../utils/helpers';
import { scheduleNotification, cancelNotification } from '../services/notifications';

const ReminderContext = createContext();

export const useReminders = () => {
  const context = useContext(ReminderContext);
  if (!context) throw new Error('useReminders must be used within ReminderProvider');
  return context;
};

export const ReminderProvider = ({ children }) => {
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadReminders();
  }, []);

  const loadReminders = async () => {
    const stored = await getItem(STORAGE_KEYS.REMINDERS, []);
    setReminders(stored);
    setLoading(false);
  };

  const saveReminders = async (updated) => {
    setReminders(updated);
    await setItem(STORAGE_KEYS.REMINDERS, updated);
  };

  const upcomingReminders = reminders
    .filter((r) => !r.isCompleted && new Date(r.dateTime) > new Date())
    .sort((a, b) => new Date(a.dateTime) - new Date(b.dateTime));

  const completedReminders = reminders.filter((r) => r.isCompleted);

  const addReminder = useCallback(async (data) => {
    let notificationId = null;
    try {
      notificationId = await scheduleNotification(
        data.title,
        data.description || `Reminder for your pet`,
        new Date(data.dateTime)
      );
    } catch (e) {
      console.warn('Failed to schedule notification:', e);
    }

    const newReminder = {
      id: generateId(),
      petId: data.petId,
      type: data.type || 'other',
      title: data.title,
      description: data.description || '',
      dateTime: data.dateTime,
      recurring: data.recurring || 'none',
      isCompleted: false,
      notificationId,
      createdAt: new Date().toISOString(),
    };

    const updated = [...reminders, newReminder];
    await saveReminders(updated);
    return newReminder;
  }, [reminders]);

  const updateReminder = useCallback(async (id, updates) => {
    const existing = reminders.find((r) => r.id === id);
    if (existing?.notificationId && updates.dateTime) {
      await cancelNotification(existing.notificationId);
      try {
        updates.notificationId = await scheduleNotification(
          updates.title || existing.title,
          updates.description || existing.description || 'Reminder for your pet',
          new Date(updates.dateTime)
        );
      } catch (e) {
        console.warn('Failed to reschedule notification:', e);
      }
    }

    const updated = reminders.map((r) => (r.id === id ? { ...r, ...updates } : r));
    await saveReminders(updated);
  }, [reminders]);

  const deleteReminder = useCallback(async (id) => {
    const existing = reminders.find((r) => r.id === id);
    if (existing?.notificationId) {
      await cancelNotification(existing.notificationId);
    }
    const updated = reminders.filter((r) => r.id !== id);
    await saveReminders(updated);
  }, [reminders]);

  const completeReminder = useCallback(async (id) => {
    const existing = reminders.find((r) => r.id === id);
    if (!existing) return;

    if (existing.notificationId) {
      await cancelNotification(existing.notificationId);
    }

    let updated = reminders.map((r) =>
      r.id === id ? { ...r, isCompleted: true, notificationId: null } : r
    );

    if (existing.recurring !== 'none') {
      const nextDate = new Date(existing.dateTime);
      switch (existing.recurring) {
        case 'daily': nextDate.setDate(nextDate.getDate() + 1); break;
        case 'weekly': nextDate.setDate(nextDate.getDate() + 7); break;
        case 'monthly': nextDate.setMonth(nextDate.getMonth() + 1); break;
      }

      let notificationId = null;
      try {
        notificationId = await scheduleNotification(
          existing.title,
          existing.description || 'Reminder for your pet',
          nextDate
        );
      } catch (e) {
        console.warn('Failed to schedule next notification:', e);
      }

      const nextReminder = {
        id: generateId(),
        petId: existing.petId,
        type: existing.type,
        title: existing.title,
        description: existing.description,
        dateTime: nextDate.toISOString(),
        recurring: existing.recurring,
        isCompleted: false,
        notificationId,
        createdAt: new Date().toISOString(),
      };
      updated.push(nextReminder);
    }

    await saveReminders(updated);
  }, [reminders]);

  const getRemindersForPet = useCallback(
    (petId) => reminders.filter((r) => r.petId === petId),
    [reminders]
  );

  return (
    <ReminderContext.Provider
      value={{
        reminders,
        upcomingReminders,
        completedReminders,
        loading,
        addReminder,
        updateReminder,
        deleteReminder,
        completeReminder,
        getRemindersForPet,
      }}
    >
      {children}
    </ReminderContext.Provider>
  );
};
