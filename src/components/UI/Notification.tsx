'use client';
import React, { useState, useEffect } from 'react';
import { IoCheckmarkCircle, IoAlertCircle, IoWarning, IoInformationCircle, IoClose } from 'react-icons/io5';

interface NotificationProps {
  type?: 'success' | 'error' | 'warning' | 'info';
  title?: string;
  message: string;
  autoClose?: boolean;
  duration?: number;
  onClose?: () => void;
}

export default function Notification({
  type = 'info',
  title,
  message,
  autoClose = true,
  duration = 5000,
  onClose,
}: NotificationProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (!autoClose) return;

    const timer = setTimeout(() => {
      setIsVisible(false);
      onClose?.();
    }, duration);

    return () => clearTimeout(timer);
  }, [autoClose, duration, onClose]);

  if (!isVisible) return null;

  const typeStyles = {
    success: 'bg-green-50 border-green-200 text-green-800',
    error: 'bg-red-50 border-red-200 text-red-800',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    info: 'bg-blue-50 border-blue-200 text-blue-800',
  };

  const iconStyles = {
    success: <IoCheckmarkCircle className="text-green-600" size={24} />,
    error: <IoAlertCircle className="text-red-600" size={24} />,
    warning: <IoWarning className="text-yellow-600" size={24} />,
    info: <IoInformationCircle className="text-blue-600" size={24} />,
  };

  return (
    <div className={`border rounded-lg p-4 flex items-start gap-4 ${typeStyles[type]}`}>
      <div className="flex-shrink-0">{iconStyles[type]}</div>
      <div className="flex-1">
        {title && <h3 className="font-semibold mb-1">{title}</h3>}
        <p className="text-sm">{message}</p>
      </div>
      <button
        onClick={() => {
          setIsVisible(false);
          onClose?.();
        }}
        className="flex-shrink-0 opacity-70 hover:opacity-100 transition-opacity"
      >
        <IoClose size={20} />
      </button>
    </div>
  );
}
