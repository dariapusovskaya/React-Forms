import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import './Modal.css'


interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    children: ReactNode;
    title?: string;
}

export const Modal = ({ isOpen, onClose, children, title }: ModalProps) => {
    const modalRef = useRef<HTMLDivElement>(null);
    const previousFocusRef = useRef<HTMLElement | null>(null);

    useEffect(() => {
        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape' && isOpen) {
                onClose();
            }
        };

        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
        }

        return () => {
            document.removeEventListener('keydown', handleEscape);
        };
    }, [isOpen, onClose]);

    useEffect(() => {
        if (isOpen) {
            previousFocusRef.current = document.activeElement as HTMLElement;

            const focusableElements = modalRef.current?.querySelectorAll(
                'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );

            if (focusableElements && focusableElements.length > 0) {
                (focusableElements[0] as HTMLElement).focus();
            } else {
                modalRef.current?.focus();
            }

        } else {
            previousFocusRef.current?.focus();
        }
    }, [isOpen]);

    const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
        if (event.target === event.currentTarget) {
            onClose();
        }
    }

    if (!isOpen) return null;

    return createPortal(
        <div className="modal-backdrop" onClick={handleBackdropClick}>
            <div 
            className="modal-content" 
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={title ? "modal-title" : undefined}
            tabIndex={-1}
            >
            <div className="modal-header">
                {title && <h2 id="modal-title">{title}</h2>}
                <button 
                className="modal-close-button" 
                onClick={onClose}
                aria-label="Close modal"
                >
                ✕
                </button>
            </div>
            <div className="modal-body">
                {children}
            </div>
            </div>
        </div>,
        document.body
    );
}