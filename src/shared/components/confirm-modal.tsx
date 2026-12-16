'use client';

import { ReactNode } from 'react';
import { Loader2 } from 'lucide-react';
import { Button } from '@/shared/ui/button';
import Modal, { ModalVariant } from './modal';

type ConfirmModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: ReactNode;
  variant?: Exclude<ModalVariant, 'default'>;
  confirmLabel: string;
  cancelLabel?: string;
  onConfirm: () => void;
  /** Shows a spinner on the confirm button and blocks closing */
  isPending?: boolean;
  children?: ReactNode;
};

// The confirm button takes the variant's color
const CONFIRM_BUTTON_CLASS: Record<Exclude<ModalVariant, 'default'>, string> = {
  info: 'bg-blue-600 hover:bg-blue-700 text-white',
  warning: 'bg-yellow-500 hover:bg-yellow-600 text-gray-900',
  error: 'bg-red-600 hover:bg-red-700 text-white',
};

/** A yes/cancel decision, e.g. "Delete account?" */
export default function ConfirmModal({
  open,
  onOpenChange,
  title,
  description,
  variant = 'warning',
  confirmLabel,
  cancelLabel = 'Cancel',
  onConfirm,
  isPending = false,
  children,
}: ConfirmModalProps) {
  return (
    <Modal
      open={open}
      // Keep it open while the action runs
      onOpenChange={(value) => !isPending && onOpenChange(value)}
      title={title}
      description={description}
      variant={variant}
      footer={
        <>
          <Button
            variant="outline"
            className="w-full sm:flex-1 h-11 rounded-none"
            disabled={isPending}
            onClick={() => onOpenChange(false)}
          >
            {cancelLabel}
          </Button>
          <Button
            className={`w-full sm:flex-1 h-11 rounded-none ${CONFIRM_BUTTON_CLASS[variant]}`}
            disabled={isPending}
            onClick={onConfirm}
          >
            {isPending && <Loader2 className="size-4 animate-spin" />}
            {confirmLabel}
          </Button>
        </>
      }
    >
      {children}
    </Modal>
  );
}
