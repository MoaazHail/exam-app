'use client';

import { useState } from 'react';
import { Button } from '@/shared/ui/button';
import Modal from '@/shared/components/modal';
import ConfirmModal from '@/shared/components/confirm-modal';
import Calendar from '@/shared/components/calendar';

export default function BookMeeting() {
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const closeAll = () => {
    setSelectedDate(null);
    setCalendarOpen(false);
  };

  return (
    <div>
      <Button variant="outline" onClick={() => setCalendarOpen(true)}>
        Booking meeting
      </Button>

      <Modal
        open={calendarOpen}
        onOpenChange={(open) => (open ? setCalendarOpen(true) : closeAll())}
        title="Book a meeting"
        description="Pick a date for your meeting."
      >
        <Calendar selected={selectedDate} onSelect={setSelectedDate} />
      </Modal>

      <ConfirmModal
        open={!!selectedDate}
        onOpenChange={(open) => !open && setSelectedDate(null)}
        variant="info"
        title="Are you sure?"
        description={`Book a meeting on ${selectedDate?.toLocaleDateString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })}?`}
        cancelLabel="No"
        confirmLabel="Yes"
        onConfirm={closeAll}
      />
    </div>
  );
}
