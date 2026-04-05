import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import "./styles/AvatarModal.css";

interface AvatarModalProps {
  isOpen: boolean;
  onClose: () => void;
  sourceRect: DOMRect | null;
}

const AvatarModal = ({ isOpen, onClose, sourceRect }: AvatarModalProps) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const avatarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && sourceRect && avatarRef.current) {
      // Calculate start position relative to RD text
      const startX = sourceRect.left + sourceRect.width / 2 - window.innerWidth / 2;
      const startY = sourceRect.top + sourceRect.height / 2 - window.innerHeight / 2;

      // Opening animation
      gsap.fromTo(
        avatarRef.current,
        {
          x: startX,
          y: startY,
          scale: 0.1,
          opacity: 0,
        },
        {
          x: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
        }
      );
    }
  }, [isOpen, sourceRect]);

  const handleClose = () => {
    if (sourceRect && avatarRef.current) {
      const endX = sourceRect.left + sourceRect.width / 2 - window.innerWidth / 2;
      const endY = sourceRect.top + sourceRect.height / 2 - window.innerHeight / 2;

      // Closing animation shrinking back to RD
      gsap.to(avatarRef.current, {
        x: endX,
        y: endY,
        scale: 0.1,
        opacity: 0,
        duration: 0.5,
        ease: "power2.in",
        onComplete: onClose,
      });
    } else {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      ref={overlayRef}
      className={`avatar-modal-overlay ${isOpen ? "open" : ""}`}
      onClick={handleClose}
    >
      <div
        ref={avatarRef}
        className="avatar-container"
        onClick={(e) => e.stopPropagation()}
      >
        <img 
          src="https://lh3.googleusercontent.com/d/14wNm-HEe8S_c9g2KTVJo0GBiO3AGxKKG" 
          alt="Rachit Desai Avatar" 
          onError={(e) => {
            (e.target as HTMLImageElement).src = "/images/avatar.jpg";
          }}
        />
      </div>
    </div>
  );
};

export default AvatarModal;
